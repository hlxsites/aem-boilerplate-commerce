/** ******************************************************************
 * ADOBE CONFIDENTIAL
 * __________________
 *
 *  Copyright 2026 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 ****************************************************************** */

import {
  createCatalogServiceResponseFixture,
  createCatalogViewContextResponseFixture,
  createCatalogViewFailureFixture,
  createInvalidCatalogTokenFixture,
} from '../fixtures/catalogViewContext.js';
import { inputSearchString } from '../actions/index.js';

const CATALOG_VIEW_QUERY = 'GET_CATALOG_VIEW_CONTEXT';
const COMPANY_HEADER = 'x-adobe-company';
const CATALOG_VIEW_HEADER = 'ac-view-id';
const CATALOG_VIEW_ACCESS_TOKEN_HEADER = 'ac-catalog-view-access-token';
const CATALOG_VIEW_RESPONSE_DELAY = 3000;

function findHeaderKey(headers, expectedKey) {
  return Object.keys(headers).find((key) => key.toLowerCase() === expectedKey);
}

function getHeaderValue(headers, expectedKey) {
  const key = findHeaderKey(headers, expectedKey);
  return key ? headers[key] : undefined;
}

function getPathConfig(cachedConfig, path) {
  const rootPath = Object.keys(cachedConfig.public)
    .filter((key) => key !== 'default')
    .sort((first, second) => second.split('/').length - first.split('/').length)
    .find((key) => path === key || path.startsWith(key));
  const defaultConfig = cachedConfig.public.default;
  const pathConfig = rootPath ? cachedConfig.public[rootPath] : {};
  return {
    ...defaultConfig,
    ...pathConfig,
    headers: {
      all: {
        ...defaultConfig?.headers?.all,
        ...pathConfig?.headers?.all,
      },
      cs: {
        ...defaultConfig?.headers?.cs,
        ...pathConfig?.headers?.cs,
      },
    },
  };
}

export function getGraphQlQuery(req) {
  if (typeof req.body === 'string' && req.body.length > 0) {
    return req.body;
  }
  if (req.body?.query) {
    return req.body.query;
  }
  return new URL(req.url).searchParams.get('query') || '';
}

function isCatalogServiceRequest(req, phase) {
  if (!req.url.startsWith(phase.catalogEndpoint)) {
    return false;
  }
  if (phase.catalogEndpoint !== phase.coreEndpoint) {
    return true;
  }
  // Core mirrors Catalog headers; only the Catalog client adds the cache-buster.
  return new URL(req.url).searchParams.has('cb');
}

/**
 * Installs a deterministic probe for the authenticated catalog-view race.
 *
 * Core returns a synthetic company context and Catalog Service is fully stubbed,
 * so the EDS ordering contract runs in CI without an ACO projection or endpoint.
 *
 * @returns {{
 *   expectProtectedCatalogRequest: (context: {
 *     companyId: string,
 *     catalogViewId: string,
 *     accessToken: string
 *   }, path: string) => void,
 *   expectGuestCatalogRequest: (path: string) => void,
 *   expectTokenRenewal: (context: Object, path: string, resumedTime?: number, event?: string) => void,
 *   expectFailureRecovery: (current: Object, recovered: Object, path: string, expiry: number) => void,
 *   expectLateResponseIgnored: (current: Object, next: Object, path: string, expiry: number) => void,
 *   expectLogout: (path: string) => void
 * }}
 */
export default function installCatalogViewRaceProbe() {
  let phaseNumber = 0;
  let activePhase = null;
  let cachedConfig;
  const syntheticPhaseByView = new Map();
  const syntheticPhaseByCompany = new Map();

  cy.window().should((win) => {
    const config = JSON.parse(win.sessionStorage.getItem('config') || '{}');
    expect(config?.public?.default, 'cached storefront config').to.be.an('object');
    cachedConfig = config;
  });

  cy.then(() => {
    cy.intercept({ method: '+(GET|POST)', url: '**/*graphql*' }, (req) => {
      const query = getGraphQlQuery(req);
      const requestCompanyId = String(getHeaderValue(req.headers, COMPANY_HEADER));
      const contextPhase = syntheticPhaseByCompany.get(requestCompanyId) || activePhase;
      if (contextPhase?.armed && query.includes(CATALOG_VIEW_QUERY)) {
        const phase = contextPhase;
        phase.contextCount += 1;
        if (phase.expectedContext) req.alias = phase.contextAlias;
        if (!phase.contextRequest) {
          phase.contextRequest = {
            companyId: requestCompanyId,
            startedAt: Date.now(),
          };
        }

        if (phase.expectedContext) {
          req.reply({
            delay: phase.delay,
            statusCode: 200,
            body: phase.failure
              ? createCatalogViewFailureFixture()
              : createCatalogViewContextResponseFixture(phase.expectedContext),
          });
        } else {
          req.continue();
        }
        return;
      }

      const requestViewId = getHeaderValue(req.headers, CATALOG_VIEW_HEADER);
      const phase = syntheticPhaseByView.get(requestViewId)
        || (activePhase?.armed ? activePhase : null);
      if (!phase
        || !isCatalogServiceRequest(req, phase)) {
        req.continue();
        return;
      }

      if (phase.probeOnly && !/Catalog(?:Recovery|Mutation)Probe/.test(query)) {
        req.reply({
          statusCode: 200,
          body: createCatalogServiceResponseFixture(query, phase.productPath),
        });
        return;
      }
      const requestToken = getHeaderValue(req.headers, CATALOG_VIEW_ACCESS_TOKEN_HEADER);
      if (phase.armed && phase.rejectToken && requestToken === phase.rejectToken) {
        phase.rejectedRequests.push({ url: req.url, body: req.body, method: req.method });
        req.reply({ statusCode: 403, body: createInvalidCatalogTokenFixture() });
        return;
      }
      if (phase.armed && phase.rejectToken) {
        phase.repeatedRequests.push({ url: req.url, body: req.body, method: req.method });
      }
      if (activePhase?.armed) activePhase.catalogCount += 1;
      if (activePhase?.armed && activePhase.captureCatalog && !activePhase.catalogRequest) {
        activePhase.catalogRequest = {
          companyId: getHeaderValue(req.headers, COMPANY_HEADER),
          viewId: requestViewId,
          accessToken: getHeaderValue(
            req.headers,
            CATALOG_VIEW_ACCESS_TOKEN_HEADER,
          ),
          startedAt: Date.now(),
        };
        req.alias = activePhase.catalogAlias;
      }

      req.reply({
        statusCode: 200,
        body: createCatalogServiceResponseFixture(query, phase.productPath),
      });
    });
  });

  const createPhase = (expectedContext, path) => {
    phaseNumber += 1;
    return {
      expectedContext,
      contextAlias: `catalogViewContext${phaseNumber}`,
      catalogAlias: `catalogServiceRequest${phaseNumber}`,
      armed: false,
      captureCatalog: true,
      delay: CATALOG_VIEW_RESPONSE_DELAY,
      failure: false,
      rejectToken: null,
      probeOnly: false,
      rejectedRequests: [],
      repeatedRequests: [],
      contextCount: 0,
      catalogCount: 0,
      contextRequest: null,
      catalogRequest: null,
      coreEndpoint: null,
      catalogEndpoint: null,
      publicCatalogViewId: null,
      productPath: path,
    };
  };

  const configurePhase = (phase) => {
    cy.then(() => {
      const pathConfig = getPathConfig(cachedConfig, phase.productPath);
      phase.coreEndpoint = pathConfig['commerce-core-endpoint'];
      phase.catalogEndpoint = pathConfig['commerce-endpoint'];
      phase.publicCatalogViewId = getHeaderValue(
        pathConfig.headers.cs,
        CATALOG_VIEW_HEADER,
      );
      expect(phase.catalogEndpoint, 'Catalog Service endpoint from config')
        .to.be.a('string').and.not.be.empty;
      expect(phase.coreEndpoint, 'Core GraphQL endpoint from config')
        .to.be.a('string').and.not.be.empty;
      if (phase.expectedContext) {
        syntheticPhaseByView.set(phase.expectedContext.catalogViewId, phase);
        syntheticPhaseByCompany.set(String(phase.expectedContext.companyId), phase);
      }
      activePhase = phase;
    });
  };

  const visitPhase = (phase) => {
    cy.visit(phase.productPath, {
      onBeforeLoad() {
        phase.armed = true;
      },
    });
  };

  const assertProtectedRequest = (phase, expectedContext) => {
    expect(phase.contextRequest, 'catalog view context request').to.not.equal(null);
    expect(phase.catalogRequest, 'Catalog Service request').to.not.equal(null);
    expect(phase.catalogRequest.viewId, 'catalog view on Catalog request')
      .to.equal(expectedContext.catalogViewId);
    expect(phase.catalogRequest.accessToken, 'token on Catalog request')
      .to.equal(expectedContext.accessToken);
  };

  const assertGuestRequest = (phase) => {
    expect(phase.contextRequest, 'guest catalog context lookup').to.equal(null);
    expect(phase.catalogRequest, 'guest Catalog request').not.to.equal(null);
    expect(phase.catalogRequest.companyId, 'guest company header').to.equal(undefined);
    expect(phase.catalogRequest.viewId, 'guest public view').to.equal(phase.publicCatalogViewId);
    expect(phase.catalogRequest.accessToken, 'guest catalog token').to.equal(undefined);
  };

  const installRequestProbe = () => {
    cy.readFile('src/fixtures/catalogRequestProbe.js', 'utf8').then((body) => {
      cy.intercept('GET', '**/__catalog-request-probe.js', {
        body,
        headers: { 'content-type': 'application/javascript' },
      });
    });
    cy.window().then((win) => {
      if (win.catalogRequestProbe) return;
      const script = win.document.createElement('script');
      script.type = 'module';
      script.src = '/__catalog-request-probe.js';
      script.nonce = win.document.querySelector('script[nonce]')?.nonce || '';
      win.document.body.append(script);
    });
    cy.window().should((win) => {
      expect(win.catalogRequestProbe, 'native Catalog API probe').to.be.an('object');
      expect(win.catalogRequestProbe.mode, 'actual SDK runtime variant')
        .to.equal(Cypress.env('recoveryMode') || 'boilerplate');
    });
  };

  return {
    expectInvalidTokenRecovery(currentContext, nextContext, path, method = 'GET') {
      const phase = createPhase(nextContext, path);
      phase.rejectToken = currentContext.accessToken;
      phase.probeOnly = true;
      phase.delay = 0;
      configurePhase(phase);
      installRequestProbe();
      cy.then(() => { phase.armed = true; });
      cy.window().then((win) => win.catalogRequestProbe.request(undefined, method));
      cy.then(() => {
        assertProtectedRequest(phase, nextContext);
        expect(phase.contextCount, 'single forced refresh').to.equal(1);
        expect(phase.rejectedRequests, 'first rejected Catalog request').to.have.length(1);
        const first = phase.rejectedRequests[0];
        expect(first.method, 'original HTTP method').to.equal(method);
        const variables = method === 'GET'
          ? JSON.parse(new URL(first.url).searchParams.get('variables'))
          : (typeof first.body === 'string' ? JSON.parse(first.body) : first.body).variables;
        expect(variables.skus, 'captured original input').to.deep.equal(['probe']);
        expect(phase.repeatedRequests, 'one retry').to.deep.equal(phase.rejectedRequests);
        phase.armed = false;
      });
    },

    expectInvalidMutation(currentContext, nextContext, path) {
      const phase = createPhase(nextContext, path);
      phase.rejectToken = currentContext.accessToken;
      phase.probeOnly = true;
      phase.delay = 0;
      configurePhase(phase);
      installRequestProbe();
      cy.then(() => { phase.armed = true; });
      cy.window().then((win) => win.catalogRequestProbe.request(
        'mutation CatalogMutationProbe { change }', 'POST',
      )).then((response) => {
        expect(response.errors).to.deep.equal(createInvalidCatalogTokenFixture().errors);
        expect(phase.contextCount, 'one refresh without mutation replay').to.equal(1);
        expect(phase.rejectedRequests).to.have.length(1);
        expect(phase.repeatedRequests).to.have.length(0);
        phase.armed = false;
      });
    },

    expectInvalidTokenFailure(currentContext, path) {
      const phase = createPhase(currentContext, path);
      phase.rejectToken = currentContext.accessToken;
      phase.probeOnly = true;
      phase.failure = true;
      phase.delay = 0;
      configurePhase(phase);
      installRequestProbe();
      cy.then(() => { phase.armed = true; });
      const rejectRequest = (win) => win.catalogRequestProbe.request().then(
        () => { throw new Error('Expected unrecoverable Catalog request to fail'); },
        (error) => { expect(error.message).to.include('could not be restored'); },
      );
      cy.window().then(rejectRequest);
      cy.window().then(rejectRequest);
      cy.then(() => {
        expect(phase.contextCount, 'failed refresh is not repeated').to.equal(1);
        expect(phase.rejectedRequests).to.have.length(2);
        expect(phase.repeatedRequests).to.have.length(0);
        phase.armed = false;
      });
    },

    expectLogout(path) {
      const phase = createPhase(null, path);
      configurePhase(phase);
      cy.intercept({ method: 'POST', url: '**/*graphql*' }, (req) => {
        if (getGraphQlQuery(req).includes('revokeCustomerToken')) {
          req.alias = 'catalogBuyerLogout';
          req.continue();
        }
      });
      cy.get('.nav-dropdown-button').click();
      cy.get('.authenticated-user-menu > li > button').click();
      cy.wait('@catalogBuyerLogout').then(({ response }) => {
        expect(response.body?.data?.revokeCustomerToken?.result, 'real buyer session revoked')
          .to.equal(true);
      });
      cy.window().should((win) => {
        const hasUserToken = win.document.cookie.split(';')
          .some((cookie) => cookie.trim().startsWith('auth_dropin_user_token='));
        expect(hasUserToken, 'client-side logout completed').to.equal(false);
        expect(win.sessionStorage.getItem('DROPIN__COMPANYSWITCHER__COMPANY__CONTEXT'))
          .to.equal(null);
      });
      cy.getCookie('auth_dropin_user_token', { log: false }).should('not.exist');
      visitPhase(phase);
      cy.wait(`@${phase.catalogAlias}`);
      cy.then(() => {
        assertGuestRequest(phase);
        phase.armed = false;
      });
    },

    expectFailureRecovery(currentContext, recoveredContext, path, expiresAt) {
      const phase = createPhase(currentContext, path);
      phase.failure = true;
      phase.delay = 0;
      let clock;
      const typeSearch = (value) => {
        cy.get('#search-panel').then(($panel) => {
          if ($panel.css('display') === 'none') {
            cy.get('.nav-search-button').click();
          }
        });
        cy.get('#search').should('be.visible').clear().type(value);
      };
      configurePhase(phase);
      cy.then(() => { phase.armed = true; });
      cy.clock(Date.now(), ['Date']).then((value) => {
        clock = value;
        clock.setSystemTime(expiresAt * 1000 - 1);
      });
      cy.window().then((win) => win.dispatchEvent(new Event('focus')));
      cy.wait(`@${phase.contextAlias}`);
      inputSearchString('failure');
      cy.wait(`@${phase.catalogAlias}`);
      cy.then(() => {
        assertProtectedRequest(phase, currentContext);
        phase.catalogCount = 0;
        clock.setSystemTime(expiresAt * 1000 + 1);
      });
      const expectedMessage = 'The current catalog view context is unavailable. The request was not sent.';
      let rejected = false;
      const recordRejection = (error) => {
        if (error.message.includes(expectedMessage)) {
          rejected = true;
          return false;
        }
        return undefined;
      };
      cy.then(() => Cypress.on('uncaught:exception', recordRejection));
      typeSearch('expired');
      cy.wrap(null).should(() => {
        expect(
          rejected || phase.catalogCount === 0,
          'expired protected request is blocked from reaching Catalog Service',
        ).to.equal(true);
      });
      cy.then(() => {
        Cypress.off('uncaught:exception', recordRejection);
        expect(phase.catalogCount, 'expired context never reaches Catalog Service').to.equal(0);
        expect(phase.contextCount, 'failed lookups remain bounded').to.be.at.most(3);
        phase.failure = false;
        phase.expectedContext = recoveredContext;
        phase.contextAlias += 'Recovery';
        phase.catalogAlias += 'Recovery';
        phase.captureCatalog = false;
        phase.catalogRequest = null;
        phase.contextRequest = null;
        syntheticPhaseByView.set(recoveredContext.catalogViewId, phase);
      });
      cy.wait(`@${phase.contextAlias}Recovery`, { requestTimeout: 40000 });
      cy.then(() => {
        phase.captureCatalog = true;
        phase.catalogRequest = null;
        phase.catalogAlias += 'AfterRecovery';
      });
      typeSearch('recovered');
      cy.then(() => {
        if (phase.catalogRequest) {
          assertProtectedRequest(phase, recoveredContext);
        }
        phase.armed = false;
        clock.restore();
      });
      cy.get('.nav-search-button').click();
    },

    expectLateResponseIgnored(currentContext, nextContext, path, expiresAt) {
      const obsolete = createPhase(currentContext, path);
      obsolete.delay = 5000;
      obsolete.captureCatalog = false;
      configurePhase(obsolete);
      cy.then(() => { obsolete.armed = true; });
      cy.clock(Date.now(), ['Date']).then((clock) => {
        clock.setSystemTime(expiresAt * 1000 + 1);
      });
      cy.window().then((win) => win.dispatchEvent(new Event('focus')));
      cy.wrap(null).should(() => {
        expect(obsolete.contextRequest, 'old-company lookup is in flight').not.to.equal(null);
      });
      const selected = createPhase(nextContext, path);
      configurePhase(selected);
      cy.get('.dropin-picker__select').first().then(($select) => {
        selected.contextRequest = null;
        selected.catalogRequest = null;
        selected.armed = true;
        cy.wrap($select).select(nextContext.companyId);
      });
      cy.wait(`@${selected.contextAlias}`);
      cy.wait(`@${selected.catalogAlias}`);
      cy.wait(`@${obsolete.contextAlias}`).then((request) => {
        expect(Boolean(request.error || request.response), 'old request completed or was cancelled')
          .to.equal(true);
      });
      cy.then(() => {
        selected.catalogRequest = null;
        selected.catalogAlias += 'AfterOldResponse';
      });
      inputSearchString('after-switch');
      cy.wait(`@${selected.catalogAlias}AfterOldResponse`);
      cy.then(() => {
        assertProtectedRequest(selected, nextContext);
        selected.armed = false;
      });
      cy.get('.nav-search-button').click();
    },

    expectTokenRenewal(expectedContext, path, resumedTime, resumeEvent = 'focus') {
      const phase = createPhase(expectedContext, path);
      phase.captureCatalog = false;
      let clock;
      configurePhase(phase);
      cy.then(() => { phase.armed = true; });
      if (resumedTime !== undefined) {
        cy.clock(Date.now(), ['Date']).then((value) => {
          clock = value;
          clock.setSystemTime(resumedTime);
        });
        cy.window().then((win) => {
          const target = resumeEvent === 'focus' ? win : win.document;
          target.dispatchEvent(new win.Event(resumeEvent));
        });
      }
      cy.wait(`@${phase.contextAlias}`);
      cy.then(() => { phase.captureCatalog = true; });
      inputSearchString('renewal');
      cy.wait(`@${phase.catalogAlias}`);
      cy.then(() => {
        assertProtectedRequest(phase, expectedContext);
        phase.armed = false;
        clock?.restore();
      });
      cy.get('.nav-search-button').click();
    },

    expectProtectedCatalogRequest(expectedContext, path) {
      const phase = createPhase(expectedContext, path);
      configurePhase(phase);
      visitPhase(phase);
      cy.wait(`@${phase.contextAlias}`);
      cy.wait(`@${phase.catalogAlias}`);
      cy.then(() => {
        assertProtectedRequest(phase, expectedContext);
        expect(
          phase.catalogRequest.startedAt - phase.contextRequest.startedAt,
          'first Catalog Service request waited for the delayed catalog context',
        ).to.be.at.least(CATALOG_VIEW_RESPONSE_DELAY);
        phase.armed = false;
      });
    },

    expectGuestCatalogRequest(path) {
      const phase = createPhase(null, path);
      configurePhase(phase);
      visitPhase(phase);
      cy.wait(`@${phase.catalogAlias}`);
      cy.then(() => {
        assertGuestRequest(phase);
        phase.armed = false;
      });
    },
  };
}
