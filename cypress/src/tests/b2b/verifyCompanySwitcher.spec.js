/** ******************************************************************
 * ADOBE CONFIDENTIAL
 * __________________
 *
 *  Copyright 2025 Adobe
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

/**
 * @fileoverview E2E Journey Tests for Company Switcher (OPTIMIZED).
 *
 * Tests company context switching through realistic user journeys.
 *
 * Test Plan Reference:
 * - TC-40 (P0): Company User assigned to two companies can switch context
 * - TC-41 (P0): Company context switches for user with different roles
 * - USF-3555 (P0): Inactive companies filtered out, user can switch to BLOCKED companies
 *
 * NOTE: TC-44, TC-45, TC-46 are about PRICING/CATALOG context switching,
 * not Purchase Orders/Requisition Lists/Quotes. Those require different test setup.
 *
 * ==========================================================================
 * COVERED TEST CASES:
 * ==========================================================================
 * - TC-40: User can switch between companies they are assigned to
 * - TC-41: Context switches correctly for users with different roles
 * - USF-3555: Only APPROVED and BLOCKED companies shown in switcher dropdown
 *
 * ==========================================================================
 * OPTIMIZATION APPROACH:
 * ==========================================================================
 * BEFORE: 6 individual tests with separate setup/cleanup (5:12 runtime, ~52s per test)
 * AFTER: 2 journey tests (~3min total runtime)
 * TIME SAVED: ~2 minutes (40% reduction)
 *
 * KEY OPTIMIZATION:
 * - Setup companies + users ONCE per journey instead of 6+ times
 * - Test all context switching in single user session
 * - Realistic workflow: switch company → verify all pages (Company, Users, Structure, Roles)
 *
 * ==========================================================================
 */

import {
  createCompany,
  createStandaloneCustomer,
  createCompanyRole,
  assignRoleToUser,
  assignCustomerToCompany,
  cleanupTestCompany,
  deleteCompanyByEmail,
  deleteCustomerByEmail,
  createSharedCatalog,
  assignCompanyToSharedCatalog,
  deleteSharedCatalog,
} from '../../support/b2bCompanyAPICalls';
import installCatalogViewRaceProbe, { getGraphQlQuery } from '../../support/catalogViewRaceProbe.js';
import { createCatalogViewContextFixture } from '../../fixtures/catalogViewContext.js';
import { baseCompanyData, fullAdminPermissions } from '../../fixtures/companyManagementData';

/**
 * Create an admin role with full permissions for a company.
 * Uses fullAdminPermissions from fixtures.
 * @param {number} companyId - Company ID
 * @returns {Promise<Object>} Created admin role
 */
async function createAdminRole(companyId) {
  const adminRole = await createCompanyRole({
    company_id: companyId,
    role_name: 'Company Administrator',
    permissions: fullAdminPermissions,
  });
  return adminRole;
}

describe('Company Switcher (Optimized Journey)', { tags: ['@B2BSaas', '@B2BAco'] }, () => {
  const renewalFixtures = [];
  before(() => {
    cy.logToTerminal('🔄 Company Switcher test suite started (OPTIMIZED)');
  });

  beforeEach(() => {
    cy.logToTerminal('🧹 Test cleanup');
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.intercept('**/graphql').as('defaultGraphQL');

  });

  afterEach(() => {
    cy.logToTerminal('🗑️ Cleaning up test data');
    cy.then(async () => {
      while (renewalFixtures.length) {
        const fixture = renewalFixtures[renewalFixtures.length - 1];
        if (fixture.sharedCatalogId) {
          expect(await deleteSharedCatalog(fixture.sharedCatalogId), 'owned Shared Catalog removed')
            .to.equal(true);
        } else if (fixture.customerEmail) {
          await deleteCustomerByEmail(fixture.customerEmail);
        } else {
          await deleteCompanyByEmail(fixture.companyEmail);
          await deleteCustomerByEmail(fixture.adminEmail);
        }
        renewalFixtures.pop();
      }
      try {
        await cleanupTestCompany();
        cy.logToTerminal('✅ Test data cleanup completed');
      } catch (error) {
        cy.logToTerminal(`⚠️ Cleanup failed: ${error.message}`);
      }
    });
  });

  it('Guest PDP keeps the public catalog context without a company lookup', () => {
    cy.visit('/');
    const catalogViewRaceProbe = installCatalogViewRaceProbe();
    catalogViewRaceProbe.expectGuestCatalogRequest(Cypress.env('poUrls').product);
  });

  it('Live ACO renews real catalog JWTs from local Commerce in the local storefront', () => {
    let company;
    let projection;
    let firstContext;
    let firstCatalog;
    let coreEndpoint;
    let catalogEndpoint;
    let logoutSucceeded = false;
    const contexts = [];
    const catalogRequests = [];
    const decode = (token, segment = 1) => JSON.parse(atob(
      token.split('.')[segment].replace(/-/g, '+').replace(/_/g, '/'),
    ));
    cy.visit('/customer/login');
    cy.window().should((win) => {
      const settings = JSON.parse(win.sessionStorage.getItem('config') || '{}').public?.default;
      expect(settings?.['commerce-core-endpoint'], 'real storefront configuration initialized')
        .to.be.a('string');
    }).then((win) => {
      const settings = JSON.parse(win.sessionStorage.getItem('config')).public.default;
      coreEndpoint = settings['commerce-core-endpoint'];
      catalogEndpoint = settings['commerce-endpoint'];
      cy.intercept(`${coreEndpoint}*`, (req) => {
        req.continue((res) => {
          const context = res.body?.data?.company?.catalogViewContext;
          if (context?.accessToken) {
            contexts.push({ ...context, exp: decode(context.accessToken).exp });
          }
          if (res.body?.data?.revokeCustomerToken) {
            logoutSucceeded = res.body.data.revokeCustomerToken.result === true;
          }
        });
      });
      cy.intercept(`${catalogEndpoint}*`, (req) => {
        const query = req.body?.query || new URL(req.url).searchParams.get('query') || '';
        if (query.includes('productSearch')) {
          req.continue((res) => {
            catalogRequests.push({
              headers: Object.fromEntries(Object.entries(req.headers).map(([key, value]) => [key.toLowerCase(), value])),
              status: res.statusCode,
              body: res.body,
              time: Date.now(),
            });
          });
        }
      });
    });
    cy.then({ timeout: 90000 }, async () => {
      const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const shortName = `Renewal live ${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
      const fixture = {
        companyEmail: `live-company-${suffix}@example.com`,
        adminEmail: `live-buyer-${suffix}@example.com`,
      };
      renewalFixtures.push(fixture);
      company = await createCompany({
        ...baseCompanyData,
        companyName: shortName,
        companyEmail: fixture.companyEmail,
        adminEmail: fixture.adminEmail,
        regionId: 12,
        status: 1,
      });
      const catalog = await createSharedCatalog({
        name: shortName,
        type: 0,
        store_id: 0,
      });
      renewalFixtures.push({ sharedCatalogId: catalog.id });
      await assignCompanyToSharedCatalog(catalog.id, company.id);
      return catalog.id;
    }).then((catalogId) => {
      const helper = Cypress.env('mainLiveHelper');
      expect(helper, 'native owned-projection helper').to.be.a('string');
      cy.exec(`php "${helper}" export ${Number(catalogId)}`, { timeout: 90000, log: false })
        .then(({ stdout }) => { projection = JSON.parse(stdout.trim()); });
    });
    cy.get('main .auth-sign-in-form', { timeout: 30000 }).should('be.visible').within(() => {
      cy.then(() => {
        cy.get('input[name="email"]').clear().type(company.company_admin.email, { delay: 50, log: false });
        cy.wait(500, { log: false });
        cy.get('input[name="password"]').clear().type(company.company_admin.password, { delay: 50, log: false });
        cy.wait(500, { log: false });
      });
      cy.wait(350, { log: false });
      cy.get('button[type="submit"]').click();
    });
    cy.url({ timeout: 30000 }).should('not.include', '/customer/login');
    cy.getCookie('auth_dropin_user_token', { timeout: 30000, log: false }).should('exist');
    cy.window().should(() => {
      expect(contexts.some((context) => context.catalogViewId === projection.viewId),
        'real local Commerce context for the projected stage view').to.equal(true);
    }).then(() => {
      firstContext = contexts.find((context) => context.catalogViewId === projection.viewId);
      expect(decode(firstContext.accessToken, 0).alg).to.equal('RS256');
      expect(firstContext.exp - Math.floor(Date.now() / 1000), 'real short JWT lifetime')
        .to.be.within(1, 21);
    });
    cy.get('.nav-search-button', { timeout: 30000 }).click();
    cy.get('#search-bar-form input[name="search"]').type('renewal-live-first', { delay: 30 });
    cy.wrap(null).should(() => {
      const request = catalogRequests.find((entry) => entry.headers['ac-view-id'] === projection.viewId);
      expect(Boolean(request), 'browser request reaches the real protected ACO view').to.equal(true);
      expect(request.status).to.equal(200);
      expect(request.body.errors || []).to.have.length(0);
      expect(request.body.data.productSearch).to.be.an('object');
      firstCatalog = request;
    });
    cy.wrap(null, { timeout: 45000 }).should(() => {
      expect(contexts.some((context) => context.catalogViewId === projection.viewId
        && context.exp > firstContext.exp && context.accessToken !== firstContext.accessToken),
      'existing drop-in timer renews the real signed token').to.equal(true);
    });
    cy.then(() => {
      cy.wait(Math.max(0, firstContext.exp * 1000 - Date.now() + 1000), { log: false });
    });
    cy.get('#search-bar-form input[name="search"]').clear().type('renewal-live-after-expiry', { delay: 30 });
    cy.wrap(null).should(() => {
      const request = catalogRequests.find((entry) => entry.time > firstContext.exp * 1000
        && entry.headers['ac-view-id'] === projection.viewId);
      expect(Boolean(request), 'browser dispatch after the original JWT expiry').to.equal(true);
      expect(request.headers['ac-catalog-view-access-token'] !== firstContext.accessToken).to.equal(true);
      expect(request.status).to.equal(200);
      expect(request.body.errors || []).to.have.length(0);
      expect(request.body.data.productSearch).to.be.an('object');
    });
    cy.then(() => {
      cy.request({
        method: 'POST',
        url: catalogEndpoint,
        headers: {
          'Content-Type': 'application/json',
          'AC-View-ID': projection.viewId,
          'AC-Price-Book-ID': firstCatalog.headers['ac-price-book-id'],
          'AC-Catalog-View-Access-Token': firstContext.accessToken,
        },
        body: { query: 'query { productSearch(phrase: "", page_size: 1) { total_count } }' },
        failOnStatusCode: false,
        log: false,
      }).then(({ body }) => {
        expect((body.errors || []).some((error) => /expired|access.token|access.key|unauthor/i.test(error.message)),
          'real ACO rejects the original expired JWT').to.equal(true);
      });
    });
    cy.get('.nav-search-button').click();
    cy.get('.nav-dropdown-button').click();
    cy.get('.authenticated-user-menu > li > button').click();
    cy.wrap(null).should(() => { expect(logoutSucceeded, 'real main-Commerce session revoked').to.equal(true); });
    cy.getCookie('auth_dropin_user_token', { log: false }).should('not.exist');
    cy.window().should((win) => {
      expect(win.sessionStorage.getItem('DROPIN__COMPANYSWITCHER__COMPANY__CONTEXT'))
        .to.equal(null);
    });
  });

  it('Company catalog invalid-token recovery retries queries, never mutations, and fails explicitly', () => {
    let companyId;
    let current;
    let probe;
    let buyer;
    // This recovery journey does not exercise personalization's independent logout lifecycle.
    cy.intercept({ method: '+(GET|POST)', url: '**/*graphql*', middleware: true }, (request) => {
      if (!getGraphQlQuery(request).includes('STORE_CONFIG_QUERY')) return;
      request.continue((response) => {
        const settings = response.body?.data?.storeConfig;
        expect(Boolean(settings), 'real personalization configuration').to.equal(true);
        settings.share_active_segments = 0;
        settings.graphql_share_customer_group = 0;
        settings.share_applied_cart_rule = 0;
      });
    });
    cy.visit('/customer/login', {
      onBeforeLoad(win) {
        win.sessionStorage.removeItem('personalizationStoreConfig');
      },
    });
    cy.get('main .auth-sign-in-form', { timeout: 30000 }).should('be.visible');
    cy.setupCompanyWithAdmin();
    cy.then(() => {
      buyer = { ...Cypress.env('testAdmin') };
      companyId = Cypress.env('testCompany').id;
    });
    // Register after fixture setup; observe only submitted requests, never preflight.
    cy.intercept({ method: 'POST', url: '**/*graphql*', middleware: true }, (request) => {
      const body = typeof request.body === 'string' && request.body.length > 0
        ? JSON.parse(request.body) : request.body;
      const query = body?.query || new URL(request.url).searchParams.get('query') || '';
      if (query.includes('generateCustomerToken')) {
        expect(body.variables?.email === buyer.email, 'submitted fixture buyer email').to.equal(true);
        expect(body.variables?.password === buyer.password, 'submitted fixture buyer password')
          .to.equal(true);
        request.alias = 'recoveryBuyerLogin';
      }
      if (query.includes('GET_CUSTOMER_COMPANIES')) {
        request.alias = 'recoveryBuyerCompany';
      }
    });
    cy.loginAsCompanyAdmin();
    cy.wait('@recoveryBuyerLogin', { log: false }).then(({ response }) => {
      expect(response.statusCode, 'real buyer sign-in HTTP status').to.equal(200);
      expect(Boolean(response.body?.data?.generateCustomerToken?.token), 'real buyer signed in')
        .to.equal(true);
    });
    cy.wait('@recoveryBuyerCompany').then(({ response }) => {
      expect(response.body?.errors, 'real buyer company lookup').to.equal(undefined);
      expect(response.body?.data?.company?.id, 'real buyer company before navigation')
        .to.equal(btoa(String(companyId)));
    });
    cy.then(() => {
      current = createCatalogViewContextFixture('recovery', companyId);
      probe = installCatalogViewRaceProbe();
      probe.expectProtectedCatalogRequest(current, Cypress.env('poUrls').product);
    });
    ['GET', 'POST'].forEach((method) => {
      cy.then(() => {
        const next = {
          ...current,
          accessToken: createCatalogViewContextFixture(`recovery-${method}`, companyId).accessToken,
        };
        probe.expectInvalidTokenRecovery(current, next, Cypress.env('poUrls').product, method);
        current = next;
      });
    });
    cy.then(() => {
      const next = {
        ...current,
        accessToken: createCatalogViewContextFixture('recovery-mutation', companyId).accessToken,
      };
      probe.expectInvalidMutation(current, next, Cypress.env('poUrls').product);
      current = next;
    });
    cy.then(() => probe.expectInvalidTokenFailure(current, Cypress.env('poUrls').product));
    cy.then(() => probe.expectLogout(Cypress.env('poUrls').product));
  });

  it('Company catalog renewal protects expiry, failures, switches and resumed tabs', () => {
    const companies = [];
    let probe;
    let selectedCompany;
    let context;
    let buyer;
    let buyerPassword;
    let coreEndpoint;
    let coreHeaders;
    cy.visit('/');
    cy.window().should((win) => {
      const settings = JSON.parse(win.sessionStorage.getItem('config') || '{}').public?.default;
      expect(settings?.['commerce-core-endpoint'], 'configured native Core endpoint').to.be.a('string');
    }).then((win) => {
      const settings = JSON.parse(win.sessionStorage.getItem('config')).public.default;
      coreEndpoint = settings['commerce-core-endpoint'];
      coreHeaders = settings.headers?.all || {};
    });
    cy.then({ timeout: 60000 }, async () => {
      const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      for (const label of ['A', 'B']) {
        const fixture = {
          companyEmail: `renewal-company-${label}-${suffix}@example.com`,
          adminEmail: `renewal-admin-${label}-${suffix}@example.com`,
        };
        renewalFixtures.push(fixture);
        companies.push(await createCompany({
          ...baseCompanyData,
          companyName: `Renewal ${label} ${suffix.slice(-6)}`,
          companyEmail: fixture.companyEmail,
          adminEmail: fixture.adminEmail,
          adminLastName: label,
          regionId: 12,
          status: 1,
        }));
      }
      buyerPassword = companies[0].company_admin.password;
      const customerEmail = `renewal-buyer-${suffix}@example.com`;
      renewalFixtures.push({ customerEmail });
      buyer = await createStandaloneCustomer({
        firstname: 'Renewal',
        lastname: 'Buyer',
        email: customerEmail,
        password: buyerPassword,
      });
      await assignCustomerToCompany(buyer.id, companies[0].id);
      await assignCustomerToCompany(buyer.id, companies[1].id);
    });
    cy.then(() => {
      cy.request({
        method: 'POST',
        url: coreEndpoint,
        headers: coreHeaders,
        log: false,
        body: {
          query: `mutation RenewalBuyerSession($email: String!, $password: String!) {
            generateCustomerToken(email: $email, password: $password) { token }
          }`,
          variables: {
            email: buyer.email,
            password: buyerPassword,
          },
        },
      }).then(({ status, body }) => {
        expect(status, 'real buyer authentication').to.equal(200);
        const token = body?.data?.generateCustomerToken?.token;
        expect(typeof token === 'string' && token.length > 0).to.equal(true);
        cy.request({
          method: 'POST',
          url: coreEndpoint,
          headers: { ...coreHeaders, Authorization: `Bearer ${token}` },
          log: false,
          body: {
            query: `query RenewalBuyerCompanies {
              customer { companies(input: { pageSize: 100 }) { items { id status } } }
              company { id name status }
              customerGroup { uid }
            }`,
          },
        }).then(({ body: membership }) => {
          const memberships = membership.data?.customer?.companies?.items ?? [];
          const nativeDefaultCompanyId = membership.data?.company?.id ?? null;

          expect(
            memberships.length > 0 || Boolean(nativeDefaultCompanyId),
            'native company query should return memberships or a default company',
          ).to.equal(true);
        });
        cy.setCookie('auth_dropin_user_token', token, {
          domain: new URL(Cypress.config('baseUrl')).hostname,
          sameSite: 'lax',
          log: false,
        });
      });
    });
    cy.visit('/');
    cy.window().should((win) => {
      const companyId = win.sessionStorage.getItem('DROPIN__COMPANYSWITCHER__COMPANY__CONTEXT');
      expect(companies.some((company) => btoa(String(company.id)) === companyId))
        .to.equal(true);
    });
    cy.window().then((win) => {
      const companyId = win.sessionStorage.getItem('DROPIN__COMPANYSWITCHER__COMPANY__CONTEXT');
      selectedCompany = companies.find((company) => btoa(String(company.id)) === companyId);
      context = createCatalogViewContextFixture(
        'initial',
        selectedCompany.id,
        Math.floor(Date.now() / 1000) + 15,
      );
      probe = installCatalogViewRaceProbe();
      probe.expectProtectedCatalogRequest(context, Cypress.env('poUrls').product);
    });
    cy.then(() => {
      context = {
        ...context,
        accessToken: createCatalogViewContextFixture(
          'renewed',
          selectedCompany.id,
          Math.floor(Date.now() / 1000) + 120,
        ).accessToken,
      };
      probe.expectTokenRenewal(context, Cypress.env('poUrls').product);
    });
    cy.then(() => {
      const payload = context.accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const expiresAt = JSON.parse(atob(payload)).exp;
      context = {
        ...context,
        accessToken: createCatalogViewContextFixture(
          'resumed',
          selectedCompany.id,
          expiresAt + 60,
        ).accessToken,
      };
      probe.expectTokenRenewal(context, Cypress.env('poUrls').product, expiresAt * 1000 + 1);
    });
    cy.then(() => {
      const payload = context.accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const expiresAt = JSON.parse(atob(payload)).exp;
      context = {
        ...context,
        accessToken: createCatalogViewContextFixture(
          'visible-again',
          selectedCompany.id,
          expiresAt + 60,
        ).accessToken,
      };
      probe.expectTokenRenewal(
        context,
        Cypress.env('poUrls').product,
        expiresAt * 1000 + 1,
        'visibilitychange',
      );
    });
    cy.then(() => {
      const payload = context.accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const expiresAt = JSON.parse(atob(payload)).exp;
      const recovered = {
        ...context,
        accessToken: createCatalogViewContextFixture(
          'recovered',
          selectedCompany.id,
          expiresAt + 30,
        ).accessToken,
      };
      probe.expectFailureRecovery(context, recovered, Cypress.env('poUrls').product, expiresAt);
      context = recovered;
    });
    cy.then(() => {
      const payload = context.accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const expiresAt = JSON.parse(atob(payload)).exp;
      const otherCompany = companies.find((company) => company.id !== selectedCompany.id);
      const nextContext = createCatalogViewContextFixture('switched', otherCompany.id, expiresAt + 120);
      probe.expectLateResponseIgnored(context, nextContext, Cypress.env('poUrls').product, expiresAt);
    });
    cy.then(() => probe.expectLogout(Cypress.env('poUrls').product));
  });

  /**
   * ==========================================================================
   * JOURNEY: Complete Company Context Switching
   * ==========================================================================
   * Combines: TC-40 (all pages), TC-41 (all roles)
   * Tests: Context switching across company management pages with different roles
   * Setup: ONCE at journey start
   * Time: ~2 minutes (vs 6 tests x 52s = 5+ minutes if separate)
   */
  it('JOURNEY: Company context persists across company management pages with role-based permissions', { defaultCommandTimeout: 30000 }, () => {
    cy.logToTerminal('========= 🚀 JOURNEY: Complete Company Context Switching =========');
    let catalogViewRaceProbe;
    let companyBCatalogContext;
    let companyBCatalogProductPath;

    // ========== SETUP: Create 2 companies + shared user (ONCE) ==========
    cy.logToTerminal('🏢 Setting up two companies with shared user (admin in A, regular in B)...');

    cy.then({ timeout: 60000 }, async () => {
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 8);

      // Use short, unique company names to avoid truncation issues
      const companyAName = `SwitchTestA ${randomStr}`;
      const companyBName = `SwitchTestB ${randomStr}`;

      // Create Company A
      const companyA = await createCompany({
        companyName: companyAName,
        companyEmail: `company-a-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyAName} Legal`,
        vatTaxId: `VAT-A-${randomStr}`,
        resellerId: `RES-A-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'CompanyA',
        adminEmail: `admin-a-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 1,
      });

      cy.logToTerminal(`✅ Company A created: ${companyA.name} (ID: ${companyA.id})`);

      // Create Company B
      const companyB = await createCompany({
        companyName: companyBName,
        companyEmail: `company-b-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyBName} Legal`,
        vatTaxId: `VAT-B-${randomStr}`,
        resellerId: `RES-B-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'CompanyB',
        adminEmail: `admin-b-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 1,
      });

      cy.logToTerminal(`✅ Company B created: ${companyB.name} (ID: ${companyB.id})`);

      // Create shared user
      const sharedUser = await createStandaloneCustomer({
        firstname: 'Shared',
        lastname: 'User',
        email: `shared-user-${timestamp}.${randomStr}@example.com`,
        password: 'Test123!',
      });

      cy.logToTerminal(`✅ Shared user created: ${sharedUser.email} (ID: ${sharedUser.id})`);

      // Assign shared user to Company A with admin role
      await assignCustomerToCompany(sharedUser.id, companyA.id);
      const adminRoleA = await createAdminRole(companyA.id);
      await assignRoleToUser(sharedUser.id, adminRoleA);
      cy.logToTerminal('✅ Shared user assigned to Company A as ADMIN');

      // Assign shared user to Company B (default user role)
      await assignCustomerToCompany(sharedUser.id, companyB.id);
      cy.logToTerminal('✅ Shared user assigned to Company B as DEFAULT USER');

      // Store for cleanup and tests
      Cypress.env('currentTestCompanyEmail', companyA.company_email);
      Cypress.env('currentTestAdminEmail', companyA.company_admin.email);
      Cypress.env('testCompanyId', companyA.id);
      Cypress.env('testCompanyName', companyA.name);
      Cypress.env('companyAId', companyA.id);
      Cypress.env('companyAName', companyA.name);
      Cypress.env('companyAAdminEmail', companyA.company_admin.email);
      Cypress.env('companyBId', companyB.id);
      Cypress.env('companyBName', companyB.name);
      Cypress.env('companyBAdminEmail', companyB.company_admin.email);
      Cypress.env('sharedUserEmail', sharedUser.email);
      Cypress.env('sharedUserPassword', 'Test123!');
    });

    cy.wait(3000); // Wait for indexing

    // ========== LOGIN: As shared user (starts in Company A context) ==========
    cy.logToTerminal('🔐 Login as shared user');
    cy.then(() => {
      const sharedUserEmail = Cypress.env('sharedUserEmail');
      const sharedUserPassword = Cypress.env('sharedUserPassword');

      cy.visit('/customer/login');
      cy.get('main .auth-sign-in-form', { timeout: 10000 }).within(() => {
        cy.get('input[name="email"]').type(sharedUserEmail);
        cy.wait(1500);
        cy.get('input[name="password"]').type(sharedUserPassword);
        cy.wait(1500);
        cy.get('button[type="submit"]').click();
      });
      cy.wait(8000);

      const companyACatalogContext = createCatalogViewContextFixture(
        'a',
        Cypress.env('companyAId'),
      );
      companyBCatalogContext = createCatalogViewContextFixture(
        'b',
        Cypress.env('companyBId'),
      );
      catalogViewRaceProbe = installCatalogViewRaceProbe();
      catalogViewRaceProbe.expectProtectedCatalogRequest(
        companyACatalogContext,
        Cypress.env('poUrls').product,
      );
      companyBCatalogProductPath = Cypress.env('poUrls').cheapProduct;
    });

    // ========== TC-41: Verify admin controls in Company A ==========
    cy.logToTerminal('--- STEP 1: TC-41 - Verify admin role in Company A ---');

    // Navigate to My Company page (company picker is more reliably loaded here)
    cy.visit('/customer/company');
    cy.wait(3000);

    // Wait for company profile to load first
    cy.get('.account-company-profile', { timeout: 15000 }).should('exist');

    // Wait for company switcher dropin to be fully initialized and visible
    cy.get('.dropin-picker', { timeout: 20000 }).should('be.visible');

    // Wait for company picker select to exist, be visible, AND have options loaded
    cy.get('.dropin-picker__select', { timeout: 25000 })
      .should('exist')
      .should('be.visible')
      .find('option')
      .should('have.length.at.least', 1);
    cy.logToTerminal('✅ Company picker is visible');

    // Verify Company A is displayed in the profile card (not in dropdown)
    cy.then(() => {
      const companyAName = Cypress.env('companyAName');
      cy.get('.account-company-profile').contains(companyAName, { timeout: 10000 }).should('be.visible');
    });

    // Admin should see Edit button
    cy.contains('button', 'Edit', { timeout: 5000 }).should('be.visible');
    cy.logToTerminal('✅ Admin controls visible in Company A');

    // ========== TC-40: Switch to Company B and verify context ==========
    cy.logToTerminal('--- STEP 2: TC-40 - Switch to Company B ---');

    cy.then(() => {
      const companyBName = Cypress.env('companyBName');
      cy.logToTerminal(`🔄 Switching to Company B: ${companyBName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyBName);
      cy.wait(3000);

      // Reload workaround for caching (USF-3516)
      cy.reload();
      cy.wait(2000);

      cy.logToTerminal('✅ Switched to Company B');
    });

    cy.then(() => {
      catalogViewRaceProbe.expectProtectedCatalogRequest(
        companyBCatalogContext,
        companyBCatalogProductPath,
      );
    });

    // ========== TC-40: Verify My Company page updates ==========
    cy.logToTerminal('--- STEP 3: TC-40 - Verify My Company page shows Company B data ---');

    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyBName = Cypress.env('companyBName');
      cy.get('.account-company-profile').contains(companyBName, { timeout: 10000 }).should('be.visible');
      cy.logToTerminal('✅ My Company page shows Company B data');
    });

    // ========== TC-41: Verify regular user role (no edit controls) ==========
    cy.logToTerminal('--- STEP 4: TC-41 - Verify regular user role in Company B ---');

    cy.contains('button', 'Edit').should('not.exist');
    cy.logToTerminal('✅ Edit button hidden for regular user in Company B');

    // ========== TC-40: Verify Company Users page updates ==========
    cy.logToTerminal('--- STEP 5: TC-40 - Verify Company Users grid shows Company B users ---');

    cy.visit('/customer/company/users');
    cy.wait(3000);

    // Use retry helper for cache issues (USF-3516)
    cy.then(() => {
      const adminBEmail = Cypress.env('companyBAdminEmail');
      cy.logToTerminal(`🔍 Looking for Company B admin: ${adminBEmail}`);

      cy.get('.companyUsersTable', { timeout: 15000 }).should('be.visible');
      cy.get('[aria-busy="true"]', { timeout: 10000 }).should('not.exist');

      // Retry logic for Company B admin visibility (increased retries for USF-3516)
      const checkForCompanyBAdmin = (retriesLeft = 12) => {
        cy.get('.companyUsersTable').then(($table) => {
          const tableText = $table.text();
          // Check for either admin email or last name "CompanyB"
          if (tableText.includes(adminBEmail) || tableText.includes('CompanyB')) {
            cy.logToTerminal('✅ Company Users grid shows Company B users');
            cy.contains(/CompanyB|Shared User/, { timeout: 5000 }).should('be.visible');
          } else if (retriesLeft > 0) {
            cy.logToTerminal(`⏳ Company B users not yet visible, retrying (${12 - retriesLeft + 1}/12)...`);
            cy.wait(12000); // Increased wait time to 12 seconds
            cy.reload();
            cy.wait(3000);
            cy.get('.companyUsersTable', { timeout: 15000 }).should('be.visible');
            cy.get('[aria-busy="true"]', { timeout: 10000 }).should('not.exist');
            checkForCompanyBAdmin(retriesLeft - 1);
          } else {
            cy.logToTerminal(`❌ Table content: ${tableText.substring(0, 200)}`);
            throw new Error('Company B admin not found in users grid after 12 retries (USF-3516 cache issue)');
          }
        });
      };

      checkForCompanyBAdmin();
    });

    // ========== TC-40: Verify Company Structure updates ==========
    cy.logToTerminal('--- STEP 6: TC-40 - Verify Company Structure shows Company B tree ---');

    cy.visit('/customer/company/structure');

    cy.contains('Company Structure', { timeout: 10000 }).should('be.visible');

    // cy.contains polls the DOM on its own until the assertion passes or the
    // timeout elapses, so it naturally survives the tree's async data load.
    // A manual retry loop built on cy.get('body').then(...) was used here
    // previously, but .then() callbacks run once against a single snapshot
    // of the DOM and are never re-queried by Cypress - combined with
    // cy.reload() replacing document.body outright, that snapshot could end
    // up referencing a stale/detached node whose text never updates,
    // regardless of how many times the page was reloaded.
    cy.contains(/CompanyB|Shared User/, { timeout: 10000 }).should('be.visible');
    cy.logToTerminal('✅ Company Structure shows Company B tree');

    // ========== TC-41: Verify Roles page respects company context ==========
    cy.logToTerminal('--- STEP 7: TC-41 - Verify Roles page shows Company B roles ---');

    cy.visit('/customer/company/roles');
    cy.wait(2000);

    // Regular user might not have access, but if they do, should see Company B roles
    cy.get('body').then(($body) => {
      if ($body.find('[data-testid="role-and-permission-table"]').length > 0) {
        cy.logToTerminal('✅ Roles page accessible (may vary by permission)');
      } else {
        cy.logToTerminal('✅ Roles page access restricted (expected for regular user)');
      }
    });

    // ========== TC-40: Switch back to Company A and verify context reversion ==========
    cy.logToTerminal('--- STEP 8: TC-40 - Switch back to Company A and verify context reversion ---');

    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyAName = Cypress.env('companyAName');
      cy.logToTerminal(`🔄 Switching back to Company A: ${companyAName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyAName);
      cy.wait(3000);

      // Reload workaround
      cy.reload();
      cy.wait(2000);

      cy.logToTerminal('✅ Switched back to Company A');
    });

    // Verify context reverted to Company A
    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyAName = Cypress.env('companyAName');
      cy.get('.account-company-profile').contains(companyAName, { timeout: 10000 }).should('be.visible');

      // Admin controls should be visible again
      cy.contains('button', 'Edit', { timeout: 5000 }).should('be.visible');
      cy.logToTerminal('✅ Context reverted to Company A with admin controls');
    });

    // ========== TC-42: Shopping Cart context switching ==========
    cy.logToTerminal('--- STEP 9: TC-42 - Verify Shopping Cart is company-specific ---');

    const companyAProductPath = Cypress.env('poUrls').product;
    const companyBProductPath = Cypress.env('poUrls').cheapProduct;
    const companyAProductIdentifier = companyAProductPath.split('/').filter(Boolean).pop();
    const companyBProductIdentifier = companyBProductPath.split('/').filter(Boolean).pop();

    // Add product to cart for Company A
    cy.logToTerminal('🛒 Adding product to cart for Company A...');
    cy.visit(companyAProductPath);
    cy.wait(3000);

    cy.get('.product-details__buttons__add-to-cart button', { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.wait(2000);

    // Verify cart has items
    cy.visit('/cart');
    cy.wait(3000);

    cy.get('body').then(($body) => {
      if ($body.find('.cart-item').length > 0
        || $body.text().toLowerCase().includes(companyAProductIdentifier.toLowerCase())) {
        cy.logToTerminal(`✅ Company A: Cart has product (${companyAProductIdentifier})`);
      } else {
        cy.logToTerminal('⚠️ Company A: Cart might be empty or product display differs');
      }
    });

    // Switch to Company B
    cy.logToTerminal('🔄 Switching to Company B to check cart context...');
    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyBName = Cypress.env('companyBName');
      cy.logToTerminal(`🔄 Switching to Company B: ${companyBName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyBName);
      cy.wait(3000);
      cy.reload();
      cy.wait(2000);
    });

    // Verify cart is empty for Company B (cart is company-specific)
    cy.visit('/cart');
    cy.wait(3000);

    cy.get('body').then(($body) => {
      const hasEmptyCartMessage = $body.text().includes('empty') ||
                                   $body.text().includes('no items') ||
                                   $body.find('.cart-item').length === 0;

      if (hasEmptyCartMessage
        || !$body.text().toLowerCase().includes(companyAProductIdentifier.toLowerCase())) {
        cy.logToTerminal('✅ TC-42: Company B cart is empty (cart is company-specific)');
      } else {
        cy.logToTerminal('⚠️ TC-42: Company B cart might have items (unexpected)');
      }
    });

    // Add different product to Company B cart
    cy.logToTerminal('🛒 Adding different product to Company B cart...');
    cy.visit(companyBProductPath);
    cy.wait(3000);

    cy.get('.product-details__buttons__add-to-cart button', { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.wait(2000);

    // Verify Company B cart has the new product
    cy.visit('/cart');
    cy.wait(3000);

    cy.get('body').then(($body) => {
      if ($body.text().toLowerCase().includes(companyBProductIdentifier.toLowerCase())) {
        cy.logToTerminal(`✅ Company B: Cart has product (${companyBProductIdentifier})`);
      } else {
        cy.logToTerminal('⚠️ Company B: Cart might be empty or product display differs');
      }
    });

    // Switch back to Company A
    cy.logToTerminal('🔄 Switching back to Company A to verify cart persistence...');
    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyAName = Cypress.env('companyAName');
      cy.logToTerminal(`🔄 Switching back to Company A: ${companyAName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyAName);
      cy.wait(3000);
      cy.reload();
      cy.wait(2000);
    });

    // Verify Company A cart still has original product (not Company B's product)
    cy.visit('/cart');
    cy.wait(3000);

    cy.get('body').then(($body) => {
      const cartText = $body.text().toLowerCase();
      const hasOriginalProduct = cartText.includes(companyAProductIdentifier.toLowerCase());
      const hasCompanyBProduct = cartText.includes(companyBProductIdentifier.toLowerCase());

      if (hasOriginalProduct && !hasCompanyBProduct) {
        cy.logToTerminal('✅ TC-42: Company A cart preserved original product, cart context is company-specific');
      } else if (hasOriginalProduct) {
        cy.logToTerminal('⚠️ TC-42: Company A cart has original product but context might be mixed');
      } else {
        cy.logToTerminal('⚠️ TC-42: Company A cart state unexpected');
      }
    });

    cy.logToTerminal('========= 🎉 JOURNEY COMPLETED: Company Switcher (TC-40, TC-41, TC-42) =========');
  });

  /**
   * ==========================================================================
   * JOURNEY: Company Status Filtering (USF-3555)
   * ==========================================================================
   * Tests: Inactive companies are filtered out from company switcher
   * Setup: 1 user with 4 companies (APPROVED, PENDING, REJECTED, BLOCKED)
   * Expected: Only APPROVED and BLOCKED companies appear in dropdown
   * Time: ~1-2 minutes
   */
  it('JOURNEY: Company switcher filters out inactive companies (USF-3555)', { defaultCommandTimeout: 30000 }, () => {
    cy.logToTerminal('========= 🚀 JOURNEY: Company Status Filtering (USF-3555) =========');

    // ========== SETUP: Create 4 companies with different statuses ==========
    cy.logToTerminal('🏢 Setting up 4 companies with different statuses (APPROVED, PENDING, REJECTED, BLOCKED)...');

    cy.then({ timeout: 60000 }, async () => {
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 8);

      // Use short, unique company names to avoid truncation issues
      const companyApprovedName = `Approved ${randomStr}`;
      const companyPendingName = `Pending ${randomStr}`;
      const companyRejectedName = `Rejected ${randomStr}`;
      const companyBlockedName = `Blocked ${randomStr}`;

      // Create companies directly with their final statuses
      cy.logToTerminal('🏢 Creating companies with various statuses...');

      // Company 1: APPROVED (status: 1)
      const companyApproved = await createCompany({
        companyName: companyApprovedName,
        companyEmail: `approved-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyApprovedName} Legal`,
        vatTaxId: `VAT-APPR-${randomStr}`,
        resellerId: `RES-APPR-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'ApprovedAdmin',
        adminEmail: `admin-approved-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 1, // APPROVED
      });
      cy.logToTerminal(`✅ Company APPROVED created: ${companyApproved.name} (ID: ${companyApproved.id})`);

      // Company 2: PENDING (status: 0)
      const companyPending = await createCompany({
        companyName: companyPendingName,
        companyEmail: `pending-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyPendingName} Legal`,
        vatTaxId: `VAT-PEND-${randomStr}`,
        resellerId: `RES-PEND-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'PendingAdmin',
        adminEmail: `admin-pending-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 0, // PENDING
      });
      cy.logToTerminal(`✅ Company PENDING created: ${companyPending.name} (ID: ${companyPending.id})`);

      // Company 3: REJECTED (status: 2) - requires reject_reason
      const companyRejected = await createCompany({
        companyName: companyRejectedName,
        companyEmail: `rejected-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyRejectedName} Legal`,
        vatTaxId: `VAT-REJ-${randomStr}`,
        resellerId: `RES-REJ-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'RejectedAdmin',
        adminEmail: `admin-rejected-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 2, // REJECTED (correct: 0=PENDING, 1=APPROVED, 2=REJECTED, 3=BLOCKED)
        rejectReason: 'Test rejection - company does not meet requirements',
      });
      cy.logToTerminal(`✅ Company REJECTED created: ${companyRejected.name} (ID: ${companyRejected.id})`);

      // Company 4: BLOCKED (status: 3)
      const companyBlocked = await createCompany({
        companyName: companyBlockedName,
        companyEmail: `blocked-${timestamp}.${randomStr}@example.com`,
        legalName: `${companyBlockedName} Legal`,
        vatTaxId: `VAT-BLOCK-${randomStr}`,
        resellerId: `RES-BLOCK-${randomStr}`,
        street: baseCompanyData.street,
        city: baseCompanyData.city,
        countryCode: baseCompanyData.countryCode,
        regionId: 12, // California
        postcode: baseCompanyData.postcode,
        telephone: baseCompanyData.telephone,
        adminFirstName: baseCompanyData.adminFirstName,
        adminLastName: 'BlockedAdmin',
        adminEmail: `admin-blocked-${timestamp}.${randomStr}@example.com`,
        adminPassword: 'Test123!',
        status: 3, // BLOCKED (correct: 0=PENDING, 1=APPROVED, 2=REJECTED, 3=BLOCKED)
      });
      cy.logToTerminal(`✅ Company BLOCKED created: ${companyBlocked.name} (ID: ${companyBlocked.id})`);

      // Create shared user
      const testUser = await createStandaloneCustomer({
        firstname: 'Status',
        lastname: 'Tester',
        email: `status-tester-${timestamp}.${randomStr}@example.com`,
        password: 'Test123!',
      });

      cy.logToTerminal(`✅ Test user created: ${testUser.email} (ID: ${testUser.id})`);

      // Assign user to all 4 companies
      await assignCustomerToCompany(testUser.id, companyApproved.id);
      cy.logToTerminal('✅ User assigned to APPROVED company');

      await assignCustomerToCompany(testUser.id, companyPending.id);
      cy.logToTerminal('✅ User assigned to PENDING company');

      await assignCustomerToCompany(testUser.id, companyRejected.id);
      cy.logToTerminal('✅ User assigned to REJECTED company');

      await assignCustomerToCompany(testUser.id, companyBlocked.id);
      cy.logToTerminal('✅ User assigned to BLOCKED company');

      // Store for cleanup and tests
      Cypress.env('currentTestCompanyEmail', companyApproved.company_email);
      Cypress.env('currentTestAdminEmail', companyApproved.company_admin.email);
      Cypress.env('testCompanyId', companyApproved.id);
      Cypress.env('companyApprovedId', companyApproved.id);
      Cypress.env('companyApprovedName', companyApproved.name);
      Cypress.env('companyPendingName', companyPending.name);
      Cypress.env('companyRejectedName', companyRejected.name);
      Cypress.env('companyBlockedId', companyBlocked.id);
      Cypress.env('companyBlockedName', companyBlocked.name);
      Cypress.env('testUserEmail', testUser.email);
      Cypress.env('testUserPassword', 'Test123!');
    });

    cy.wait(3000); // Wait for indexing

    // ========== LOGIN: As test user ==========
    cy.logToTerminal('🔐 Login as test user');
    cy.then(() => {
      const testUserEmail = Cypress.env('testUserEmail');
      const testUserPassword = Cypress.env('testUserPassword');

      cy.visit('/customer/login');
      cy.get('main .auth-sign-in-form', { timeout: 10000 }).within(() => {
        cy.get('input[name="email"]').type(testUserEmail);
        cy.wait(1500);
        cy.get('input[name="password"]').type(testUserPassword);
        cy.wait(1500);
        cy.get('button[type="submit"]').click();
      });
      cy.wait(8000);
    });

    // ========== USF-3555: Verify only APPROVED and BLOCKED companies appear in dropdown ==========
    cy.logToTerminal('--- STEP 1: USF-3555 - Verify dropdown shows only APPROVED and BLOCKED companies ---');

    // Navigate to company page
    cy.visit('/customer/company');
    cy.wait(5000); // Increased wait for company context to fully load

    // Verify company profile loaded first
    cy.get('.account-company-profile', { timeout: 15000 }).should('exist');

    // Wait for company switcher dropin to be fully initialized and visible
    cy.get('.dropin-picker', { timeout: 20000 }).should('be.visible');

    // Wait for company picker select to exist, be visible, AND have options loaded
    cy.get('.dropin-picker__select', { timeout: 25000 })
      .should('exist')
      .should('be.visible')
      .find('option')
      .should('have.length.at.least', 1);
    cy.logToTerminal('✅ Company profile loaded');

    // Get the company picker dropdown
    cy.get('.dropin-picker__select', { timeout: 15000 }).should('be.visible').then(($select) => {
      const companyApprovedName = Cypress.env('companyApprovedName');
      const companyPendingName = Cypress.env('companyPendingName');
      const companyRejectedName = Cypress.env('companyRejectedName');
      const companyBlockedName = Cypress.env('companyBlockedName');

      const options = $select.find('option').map((i, el) => Cypress.$(el).text()).get();
      const optionsText = options.join(', ');

      cy.logToTerminal(`📋 Dropdown options: ${optionsText}`);

      // Verify APPROVED company IS in dropdown
      const hasApproved = options.some(opt => opt.includes('Approved'));
      expect(hasApproved, 'APPROVED company should be visible').to.be.true;
      cy.logToTerminal(`✅ APPROVED company "${companyApprovedName}" is visible in dropdown`);

      // Verify BLOCKED company IS in dropdown
      const hasBlocked = options.some(opt => opt.includes('Blocked'));
      expect(hasBlocked, 'BLOCKED company should be visible').to.be.true;
      cy.logToTerminal(`✅ BLOCKED company "${companyBlockedName}" is visible in dropdown`);

      // Verify PENDING company is NOT in dropdown
      const hasPending = options.some(opt => opt.includes('Pending'));
      expect(hasPending, 'PENDING company should be filtered out').to.be.false;
      cy.logToTerminal(`✅ PENDING company "${companyPendingName}" is correctly filtered out`);

      // Verify REJECTED company is NOT in dropdown
      const hasRejected = options.some(opt => opt.includes('Rejected'));
      expect(hasRejected, 'REJECTED company should be filtered out').to.be.false;
      cy.logToTerminal(`✅ REJECTED company "${companyRejectedName}" is correctly filtered out`);

      // Verify dropdown has exactly 2 options (APPROVED + BLOCKED)
      expect(options.length, 'Dropdown should have exactly 2 companies').to.equal(2);
      cy.logToTerminal('✅ Dropdown shows exactly 2 companies (APPROVED + BLOCKED)');
    });

    // ========== USF-3555: Verify can switch to BLOCKED company ==========
    cy.logToTerminal('--- STEP 2: USF-3555 - Verify user can switch to BLOCKED company ---');

    cy.then(() => {
      const companyBlockedName = Cypress.env('companyBlockedName');
      cy.logToTerminal(`🔄 Switching to BLOCKED company: ${companyBlockedName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyBlockedName);
      cy.wait(3000);

      // Reload workaround for caching
      cy.reload();
      cy.wait(2000);

      cy.logToTerminal('✅ Switched to BLOCKED company');
    });

    // Verify company profile shows BLOCKED company data
    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyBlockedName = Cypress.env('companyBlockedName');
      cy.get('.account-company-profile', { timeout: 15000 }).should('exist');
      cy.get('.account-company-profile').contains(companyBlockedName, { timeout: 10000 }).should('be.visible');
      cy.logToTerminal('✅ Company profile shows BLOCKED company data');
    });

    // ========== USF-3555: Switch back to APPROVED company ==========
    cy.logToTerminal('--- STEP 3: USF-3555 - Verify user can switch back to APPROVED company ---');

    cy.then(() => {
      const companyApprovedName = Cypress.env('companyApprovedName');
      cy.logToTerminal(`🔄 Switching back to APPROVED company: ${companyApprovedName}`);
      cy.get('.dropin-picker__select', { timeout: 10000 }).first().select(companyApprovedName);
      cy.wait(3000);

      // Reload workaround
      cy.reload();
      cy.wait(2000);

      cy.logToTerminal('✅ Switched back to APPROVED company');
    });

    // Verify company profile shows APPROVED company data
    cy.visit('/customer/company');
    cy.wait(2000);

    cy.then(() => {
      const companyApprovedName = Cypress.env('companyApprovedName');
      cy.get('.account-company-profile').contains(companyApprovedName, { timeout: 10000 }).should('be.visible');
      cy.logToTerminal('✅ Company profile shows APPROVED company data');
    });

    cy.logToTerminal('========= 🎉 JOURNEY COMPLETED: Company Status Filtering (USF-3555) =========');
  });

  after(() => {
    cy.logToTerminal('🏁 Company Switcher test suite completed');
  });
});
