import * as fields from '../fields/index';
import * as selectors from '../fields';

export const setGuestEmail = (customerEmail) => {
  cy.get(fields.shippingFormGuestEmail).clear().type(customerEmail);
};

export const setGuestShippingAddress = (customerAddress, isSelectableState) => {
  cy.get(fields.shippingFormFirstName).clear().type(customerAddress.firstName);
  cy.get(fields.shippingFormLastName).clear().type(customerAddress.lastName);
  cy.get(fields.shippingFormStreet).clear().type(customerAddress.street);
  cy.get(fields.shippingFormStreet1).clear().type(customerAddress.street1);
  if (isSelectableState) {
    cy.get(fields.shippingFormState).select(customerAddress.region);
  } else {
    cy.get(fields.shippingFormInputState).type(customerAddress.region);
  }
  cy.get(fields.shippingFormCity).clear().type(customerAddress.city);
  cy.get(fields.shippingFormPostCode).clear().type(customerAddress.postCode);
  cy.get(fields.shippingFormTelephone).clear().type(customerAddress.telephone);
};

export const setGuestBillingAddress = (customerAddress, isSelectableState) => {
  cy.get(fields.billingFormFirstName)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.firstName, { force: true });
  cy.get(fields.billingFormLastName)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.lastName, { force: true });
  cy.get(fields.billingFormStreet)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.street, { force: true });
  cy.get(fields.billingFormStreet1)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.street1, { force: true });
  if (isSelectableState) {
    cy.get(fields.billingFormState)
      .should('not.be.disabled')
      .select(customerAddress.region, { force: true });
  } else {
    cy.get(fields.billingFormInputState)
      .should('not.be.disabled')
      .type(customerAddress.region, { force: true });
  }
  cy.get(fields.billingFormCity)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.city, { force: true });
  cy.get(fields.billingFormPostCode)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.postCode, { force: true });
  cy.get(fields.billingFormTelephone)
    .should('not.be.disabled')
    .clear()
    .type(customerAddress.telephone, { force: true });
};

export const uncheckBillToShippingAddress = () => {
  cy.get(fields.billToShippingAddress).uncheck({ force: true });
};

export const placeOrder = () => {
  // Wait for the button to be both visible and enabled — it stays disabled
  // until payment details have finished validating/tokenizing, so this is the
  // deterministic anchor that replaces fixed waits before placing the order.
  cy.get(fields.placeOrderButton).should("be.visible").and("not.be.disabled");
  cy.get(fields.placeOrderButton).click();
};

export const createAccount = () => {
  cy.contains('Create account').click();
};

export const signInUser = (username, password) => {
  cy.get('main .auth-sign-in-form', { timeout: 15000 }).should('be.visible').within(() => {
    cy.get('[name="email"]').should('be.visible').clear().type(username, { delay: 50 });
    cy.get('[name="password"]').should('be.visible').clear().type(password, { delay: 50 });
    cy.get('[name="password"]').should('have.value', password);
    cy.wait(1000);
    cy.get('button.auth-sign-in-form__button--submit[type="submit"]')
      .should('be.visible')
      .and('not.be.disabled')
      .click({ force: true });
  });
};

export const signUpUser = (sign_up, isValid = true) => {
  const random = Cypress._.random(0, 10000000);
  const username = `${random}${sign_up.email}`;
  cy.contains('Create account').should('be.visible');
  if (sign_up.email) {
    cy.get(fields.authFormUserEmail)
      .eq(0)
      .clear({ force: true })
      .type(username);
  }
  cy.get(fields.authFormUserFirstName).clear().type(sign_up.firstName);
  cy.get(fields.authFormUserLastName).clear().type(sign_up.lastName);
  cy.get(fields.authFormUserPassword).eq(0).clear().type(sign_up.password);

  if (isValid) {
    cy.get(fields.authFormUserPassword).eq(0).clear().type(sign_up.password);
  } else {
    cy.get(fields.authFormUserPassword)
      .eq(0)
      .clear()
      .type(sign_up.shortPassword);
  }
  createAccount();
};

export const setPaymentMethod = (paymentMethod) => {
  cy.get(fields.paymentMethods).contains(paymentMethod.name).click();
  if (paymentMethod.name === 'Credit Card') {
    const { cc_number, cc_exp, cc_cid } = paymentMethod.params;
    // The hosted payment-services dropin mounts its iframes and then re-renders
    // them once it finishes loading. Assert each field is visible before typing
    // so Cypress requeries past the re-render instead of grabbing a stale
    // (about-to-detach) iframe reference.
    cy.getIFrameField(fields.creditCardNumberIFrame, fields.creditCardNumber)
      .should('be.visible')
      .type(cc_number);
    cy.getIFrameField(fields.creditCardExpIFrame, fields.creditCardExp)
      .should('be.visible')
      .type(cc_exp);
    cy.getIFrameField(fields.creditCardCvvIFrame, fields.creditCardCvv)
      .should('be.visible')
      .type(cc_cid);
  }
};

export function checkTermsAndConditions() {
  cy.get(fields.termsAndConditionsCheckbox).check({ force: true });
  cy.get(fields.termsAndConditionsCheckbox).should('be.checked');
}

// Types into a gift-options field that may re-mount after a checkbox toggle.
// Cypress .type() does not retry, so a re-mount can drop the first keystroke.
// This re-queries the (possibly re-mounted) input and retypes if the value
// didn't fully land, making the fill deterministic.
const typeGiftOptionField = (selector, value) => {
  cy.get(selector)
    .should('be.visible')
    .and('not.be.disabled')
    .click()
    .clear()
    .type(value, { delay: 50 });
  cy.get(selector)
    .invoke('val')
    .then((val) => {
      if (val !== value) {
        cy.get(selector).clear().type(value, { delay: 50 });
      }
    });
  cy.get(selector).should('have.value', value).blur();
};

export const fillGiftOptiosForm = (className, type = 'order') => {
  const graphqlEndPoint = Cypress.env('graphqlEndPoint');
  const mutationName =
    type === 'order' ? 'setGiftOptionsOnCart' : 'updateCartItems';
  const mutationAlias =
    type === 'order' ? 'setGiftOptionsOnCart' : 'updateCartItemGiftOptions';

  cy.intercept('POST', graphqlEndPoint, (req) => {
    const query = req.body?.query;
    if (typeof query === 'string' && query.includes(mutationName)) {
      req.alias = mutationAlias;
    }
  });

  const waitForGiftOptionsMutation = () =>
    cy.wait(`@${mutationAlias}`).then(({ response }) => {
      expect(response?.body?.errors).to.not.exist;
    });

  if (type === 'product') {
    cy.get(className).contains('Gift options').should('be.visible').click();
  }

  if (type === 'order') {
    // These dropin checkboxes are visually-hidden inputs (hence force click);
    // cy.get retries for existence and the trailing should('be.checked') confirms.
    cy.get(`${className} ${fields.giftOptionCardIncludedCheckBox}`)
      .should('not.be.disabled')
      .click({
        force: true,
      })
      .should('be.checked');
    waitForGiftOptionsMutation();
    cy.get('.cart-order-summary__content').should('contain', 'Printed card');
  }

  cy.get(`${className} ${fields.giftOptionWrapCheckBox}`)
    .should('not.be.disabled')
    .click({
      force: true,
    })
    .should('be.checked');
  waitForGiftOptionsMutation();

  // Toggling the checkboxes above re-mounts the recipient input, which can drop
  // the first keystroke. typeGiftOptionField re-queries and retypes if the value
  // didn't fully land, keeping the fill deterministic.
  typeGiftOptionField(
    `${className} ${fields.giftOptionRecipientName}`,
    'giftOptionRecipientName',
  );
  typeGiftOptionField(
    `${className} ${fields.giftOptionSenderName}`,
    'giftOptionSenderName',
  );
  typeGiftOptionField(
    `${className} ${fields.giftOptionMessage}`,
    'giftOptionMessage',
  );
  waitForGiftOptionsMutation();

  cy.get(className).contains('Customize').should('be.visible').click();
  // Wait for the wrap-design modal to render before selecting an image and
  // applying; clicking before the grid loads silently skips the selection so
  // the gift-wrap charge never appears in the order summary.
  cy.get(`.cart-gift-options-view__modal-grid-item img`)
    .eq(1)
    .should('be.visible')
    .click();
  cy.contains('.dropin-button--primary', 'Apply')
    .should('be.visible')
    .click();
  waitForGiftOptionsMutation();
};

export const fillGiftOptiosMessageForm = (className, type = 'order') => {
  if (type === 'product') {
    cy.get(className).contains('Gift options').should('be.visible').click();
  }

  typeGiftOptionField(
    `${className} ${fields.giftOptionRecipientName}`,
    'giftOptionRecipientName',
  );
  typeGiftOptionField(
    `${className} ${fields.giftOptionSenderName}`,
    'giftOptionSenderName',
  );
  typeGiftOptionField(
    `${className} ${fields.giftOptionMessage}`,
    'giftOptionMessage',
  );
};

export const fillGiftOptiosFormEmpty = (className) => {
  cy.get(`${className} ${fields.giftOptionRecipientName}`, {
    timeout: 2000,
  })
    .clear()
    .should('have.value', '')
    .blur();

  cy.get(`${className} ${fields.giftOptionSenderName}`, {
    timeout: 2000,
  })
    .clear()
    .should('have.value', '')
    .blur();

  cy.get(`${className} ${fields.giftOptionMessage}`, {
    timeout: 2000,
  })
    .clear()
    .should('have.value', '')
    .blur();
};

export const createAddress = (address, isValid = true) => {
  cy.get(fields.fieldUserFirstName).clear().type(address.firstName);
  cy.get(fields.fieldUserLastName).clear().type(address.lastName);
  cy.get(fields.fieldUserStreet).clear().type(address.street);
  cy.get(fields.fieldUserStreet2).clear().type(address.streetMultiline_2);
  cy.get(fields.fieldUserSelectCountry).select(address.countryCode);
  cy.get(fields.fieldUserTextRegion).clear().type(address.region);
  cy.get(fields.fieldUserCity).clear().type(address.city);
  cy.get(fields.fieldUserPhone).clear().type(address.telephone);
  cy.get(fields.fieldUserPostCode).clear().type(address.postcode);
  cy.get(fields.fieldUserVatId).clear().type(address.vatId);
  cy.get(fields.authFormUserCheckBoxShipping).then(($checkbox) => {
    $checkbox.prop('checked', address.defaultShipping);
  });
};

export const inputSearchString = (searchString) => {
  cy.get(fields.searchIcon).click();
  cy.get(fields.searchField).should('be.visible').type(searchString);
};
// Company Registration Actions
export const fillCompanyRegistrationForm = (companyData) => {
  cy.log(`📝 Fill company registration form: ${companyData.company.companyName}`);

  // Company Information
  cy.get(fields.companyFormCompanyName)
    .clear()
    .type(companyData.company.companyName)
    .blur();
  if (companyData.company.legalName) {
    cy.get(fields.companyFormLegalName)
      .clear()
      .type(companyData.company.legalName)
      .blur();
  }

  // Generate dynamic company email
  const companyTimestamp = Date.now();
  const companyRandom = Math.random().toString(36).substring(2, 8);
  const dynamicCompanyEmail = `company.${companyTimestamp}.${companyRandom}@example.com`;
  Cypress.env('currentTestCompanyEmail', dynamicCompanyEmail);
  cy.log(`📧 Company email: ${dynamicCompanyEmail}`);
  cy.get(fields.companyFormCompanyEmail)
    .clear()
    .type(dynamicCompanyEmail)
    .blur();

  if (companyData.company.vatTaxId) {
    cy.get(fields.companyFormVatTaxId)
      .clear()
      .type(companyData.company.vatTaxId)
      .blur();
  }
  if (companyData.company.resellerId) {
    cy.get(fields.companyFormResellerId)
      .clear()
      .type(companyData.company.resellerId)
      .blur();
  }

  // Legal Address
  // Select country FIRST so region field is properly configured (dropdown vs text input)
  cy.log(`🌍 Selecting country: ${companyData.legalAddress.countryCode}`);
  cy.get(fields.companyFormCountryCode).select(companyData.legalAddress.countryCode);
  cy.wait(1000); // Wait for region field to update based on country

  cy.get(fields.companyFormStreet)
    .clear()
    .type(companyData.legalAddress.street)
    .blur();
  if (companyData.legalAddress.streetLine2) {
    cy.get('body').then(($body) => {
      if ($body.find(fields.companyFormStreetLine2).length > 0) {
        cy.get(fields.companyFormStreetLine2)
          .clear()
          .type(companyData.legalAddress.streetLine2)
          .blur();
      }
    });
  }
  cy.get(fields.companyFormCity)
    .clear()
    .type(companyData.legalAddress.city)
    .blur();
  cy.get(fields.companyFormPostcode)
    .clear()
    .type(companyData.legalAddress.postcode)
    .blur();
  cy.get(fields.companyFormTelephone)
    .clear()
    .type(companyData.legalAddress.telephone)
    .blur();

  // USF-3439: Handle region field - dropdown for US, text input for UK
  // Only interact with region if a value is provided
  if (companyData.legalAddress.region) {
    cy.log(`📍 Setting region: ${companyData.legalAddress.region}`);
    cy.get('body').then(($body) => {
      if ($body.find(fields.companyFormRegion).length > 0) {
        // Region dropdown exists (e.g., US)
        cy.get(fields.companyFormRegion).select(companyData.legalAddress.region);
      } else if ($body.find(fields.companyFormRegionInput).length > 0) {
        // Region text input exists (e.g., UK)
        cy.get(fields.companyFormRegionInput)
          .clear()
          .type(companyData.legalAddress.region)
          .blur();
      }
    });
  } else {
    cy.log('📍 No region provided (optional for this country)');
  }

  // Company Administrator
  cy.get(fields.companyFormFirstName)
    .clear()
    .type(companyData.companyAdmin.firstName)
    .blur();
  cy.get(fields.companyFormLastName)
    .clear()
    .type(companyData.companyAdmin.lastName)
    .blur();

  // Generate dynamic admin email
  const adminTimestamp = Date.now();
  const adminRandom = Math.random().toString(36).substring(2, 8);
  const dynamicAdminEmail = `admin.${adminTimestamp}.${adminRandom}@example.com`;
  const adminName = `${companyData.companyAdmin.firstName} ${companyData.companyAdmin.lastName}`;
  Cypress.env('currentTestAdminEmail', dynamicAdminEmail);
  Cypress.env('currentTestAdminName', adminName);
  cy.log(`📧 Admin email: ${dynamicAdminEmail}`);
  cy.get(fields.companyFormAdminEmail)
    .clear()
    .type(dynamicAdminEmail)
    .blur();

  if (companyData.companyAdmin.jobTitle) {
    cy.get(fields.companyFormJobTitle)
      .clear()
      .type(companyData.companyAdmin.jobTitle)
      .blur();
  }
  if (companyData.companyAdmin.workTelephone) {
    cy.get(fields.companyFormWorkTelephone)
      .clear()
      .type(companyData.companyAdmin.workTelephone)
      .blur();
  }
  if (companyData.companyAdmin.gender) {
    cy.get(fields.companyFormAdminGender).select(companyData.companyAdmin.gender);
  }
  cy.log('✅ Form filled successfully');
};

export const submitCompanyRegistrationForm = () => {
  cy.get('button').contains('Register Company').click();
};

// Navigation Actions
export const openAccountDropdown = () => {
  cy.get('body').then(($body) => {
    if ($body.find(fields.navAccountDropdown).length > 0) {
      cy.get(fields.navAccountDropdown).click();
      cy.get(fields.navAccountMenu).should(
        'have.class',
        'nav-tools-panel--show',
      );
    } else {
      cy.logToTerminal(
        'Account dropdown button not found, skipping dropdown interaction',
      );
    }
  });
};

export const openAccountSection = () => {
  // Open the Account section in main navigation
  cy.get(fields.navAccountSection).click();
  cy.get(fields.navAccountSubmenu).should('be.visible');
};

export const navigateToCompanyRegistration = () => {
  openAccountSection();
  cy.get(fields.navAccountSubmenu)
    .find(fields.navCompanyRegistrationLinkMain)
    .click();
};

export const editProductOptions = (selectedOption, updateProductOptionTo) => {
  cy.contains('Edit').click();
  cy.get('.modal-content').should('be.visible');
  cy.get('.modal-content').assertSelectedProductOption('color', selectedOption);
  cy.get('.modal-content').find('.dropin-incrementer__increase-button').click();
  cy.get('.modal-content').find('.dropin-incrementer__input').should('have.value', '2');
  cy.get('.modal-content').selectProductOption('color', updateProductOptionTo);
  cy.get('.modal-content').assertSelectedProductOption('color', updateProductOptionTo);
  cy.contains('Update in Cart').should('be.visible').click();
};

export const typeInFieldBasedOnText = (textToSearch, enterInput) => {
  cy.contains(textToSearch).parent().find('input').type(enterInput);
};

// B2B Purchase Orders Actions
export const login = (user, urls) => {
  const submitLoginForm = () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit(urls.login);
    cy.get(fields.poLoginForm).within(() => {
      cy.get(fields.poEmailInput).type(user.email);
      cy.wait(1500);
      cy.get(fields.poPasswordInput).type(user.password);
      cy.wait(1500);
      cy.get(fields.poSubmitButton).click();
      cy.wait(8000);
    });
  };

  submitLoginForm();

  // Retry up to 2 more times if account is not yet active (Magento takes time to fully
  // activate REST-created accounts on ACO — each retry clears state and waits 20s).
  const retryIfNeeded = (attemptsLeft) => {
    cy.url().then((url) => {
      if (!url.includes(urls.account) && attemptsLeft > 0) {
        cy.logToTerminal(`⚠️ Login failed for ${user.email} — clearing state and retrying in 20s (${attemptsLeft} attempt(s) left)...`);
        cy.wait(20000);
        cy.clearCookies();
        cy.clearLocalStorage();
        submitLoginForm();
        retryIfNeeded(attemptsLeft - 1);
      }
    });
  };
  retryIfNeeded(2);

  cy.url().should('include', urls.account);
  // Waiting for session and permissions to initialize
  cy.wait(3000);
};

export const logout = (texts) => {
  cy.get(fields.poNavDropdownButton).click();
  cy.contains(fields.poLogoutButton, texts.logout).click();
};

export const addProductToCart = (times = 1, isCheap = false, urls, texts) => {
  const productUrl = isCheap ? urls.cheapProduct : urls.product;
  cy.logToTerminal(`🔗 Navigating to product page: ${productUrl}`);
  cy.visit(productUrl);
  cy.wait(4000);
  for (let i = 0; i < times; i++) {
    cy.logToTerminal(`➕ Adding item ${i + 1}/${times} to cart`);
    cy.wait(4000);
    cy.contains(fields.poAddToCartButton, texts.addToCart).click();
    cy.wait(4000);
  }
};

export const proceedToCheckout = (texts, urls) => {
  cy.logToTerminal('🔗 Navigating to checkout page');
  cy.visit(urls.checkout);
  cy.wait(5000); // Increased wait for checkout page to initialize

  // Verify we're actually on checkout page
  cy.url().should('include', urls.checkout);
};

export const completeCheckout = (urls, texts) => {
  // Wait for checkout page to fully load
  cy.reload();
  cy.url().should('include', urls.checkout);
  cy.logToTerminal('⏳ Waiting for checkout data to load...');

  // Wait for checkout forms to be ready
  cy.wait(15000);

  const shippingFirstNameSelectors = [
    'input[name="firstName"]',
    'input[name="firstname"]',
    'input[name="shippingAddress.firstName"]',
  ];

  const shippingLastNameSelectors = [
    'input[name="lastName"]',
    'input[name="lastname"]',
    'input[name="shippingAddress.lastName"]',
  ];

  const shippingStreetSelectors = [
    'input[name="street"]',
    'input[name="street[0]"]',
    'input[name="shippingAddress.street"]',
    'input[name="shippingAddress.street[0]"]',
  ];

  const shippingCitySelectors = [
    'input[name="city"]',
    'input[name="shippingAddress.city"]',
  ];

  const shippingPostcodeSelectors = [
    'input[name="postcode"]',
    'input[name="postalCode"]',
    'input[name="shippingAddress.postcode"]',
    'input[name="shippingAddress.postalCode"]',
  ];

  const shippingTelephoneSelectors = [
    'input[name="telephone"]',
    'input[name="phone"]',
    'input[name="shippingAddress.telephone"]',
    'input[name="shippingAddress.phone"]',
  ];

  const shippingRegionSelectSelectors = [
    'select[name="region"]',
    'select[name="regionId"]',
    'select[name="region_id"]',
    'select[name="shippingAddress.regionId"]',
  ];

  const shippingRegionInputSelectors = [
    'input[name="region"]',
    'input[name="regionId"]',
    'input[name="shippingAddress.region"]',
    'input[name="shippingAddress.regionId"]',
  ];

  const paymentSectionSelectors = [
    '#checkout-payment-method-load',
    '.checkout-payment-method',
    '.payment-methods',
    '.checkout-payment-methods__method',
    '.dropin-toggle-button__actionButton',
    '.dropin-toggle-button__content',
    '.dropin-radio-button__input',
  ];

  const findFirstAvailableSelector = ($root, selectors) =>
    selectors.find((selector) => $root.find(selector).length);

  const typeIntoField = (selectors, value) => {
    const selectorQuery = selectors.join(', ');
    if (!selectorQuery) {
      return;
    }

    // Recursively wait for field to appear with retry logic
    const waitForField = (attempt = 0) => {
      cy.get('body').then(($body) => {
        const hasVisibleField = selectors.some(
          (selector) => $body.find(selector + ':visible').length > 0,
        );

        if (!hasVisibleField && attempt < 120) {
          cy.wait(500);
          return waitForField(attempt + 1);
        }

        if (!hasVisibleField) {
          throw new Error(
            `Timeout: Field not found after 60s - ${selectors[0]}`,
          );
        }
      });
    };

    waitForField();

    cy.get(selectorQuery, { timeout: 10000 })
      .filter(':visible')
      .first()
      .should('be.visible')
      .should('not.be.disabled')
      .clear({ force: true })
      .type(value, { force: true });
  };

  const ensurePaymentSectionVisible = () => {
    cy.get('body', { timeout: 60000 }).then(($body) => {
      const availableSelector = findFirstAvailableSelector(
        $body,
        paymentSectionSelectors,
      );

      if (availableSelector) {
        cy.get(availableSelector, { timeout: 60000 }).should(($elements) => {
          const visibleCount = $elements.filter(':visible').length;
          expect(
            visibleCount,
            `visible payment section for selector ${availableSelector}`,
          ).to.be.greaterThan(0);
        });
        return;
      }

      cy.contains(fields.poCheckMoneyOrderLabel, texts.checkMoneyOrder, {
        timeout: 60000,
      }).should('be.visible');
    });
  };

  const ensureShippingMethodSelected = () => {
    cy.document().then((doc) => {
      const $doc = Cypress.$(doc);
      const $shippingMethods = $doc
        .find('input[name="shipping_method"]')
        .filter(':visible');

      if ($shippingMethods.length) {
        const hasChecked = $shippingMethods.is(':checked');
        if (!hasChecked) {
          cy.wrap($shippingMethods.first()).check({ force: true });
        }
      }
    });
  };

  cy.logToTerminal('⏳ Waiting for shipping form to be ready...');

  // Wait until at least one shipping field is visible before proceeding
  const checkFormReady = (attempt = 0) => {
    cy.get('body').then(($body) => {
      const hasAnyField = shippingFirstNameSelectors.some(
        (selector) => $body.find(selector + ':visible').length > 0,
      );

      if (!hasAnyField && attempt < 60) {
        cy.wait(1000);
        return checkFormReady(attempt + 1);
      }

      if (!hasAnyField) {
        throw new Error('Checkout form did not load after 60 seconds');
      }

      cy.logToTerminal('✅ Shipping form is ready');
    });
  };

  checkFormReady();

  cy.logToTerminal('📝 Filling shipping address form');

  typeIntoField(shippingFirstNameSelectors, 'Test');
  typeIntoField(shippingLastNameSelectors, 'Test');
  typeIntoField(shippingStreetSelectors, 'Test');

  cy.get('body', { timeout: 60000 }).then(($body) => {
    const regionSelect = findFirstAvailableSelector(
      $body,
      shippingRegionSelectSelectors,
    );

    if (regionSelect) {
      cy.get(regionSelect, { timeout: 60000 })
        .filter(':visible')
        .first()
        .should('not.be.disabled')
        .select('Alabama', { force: true });
    } else {
      typeIntoField(shippingRegionInputSelectors, 'Alabama');
    }
  });

  typeIntoField(shippingCitySelectors, 'Test');
  typeIntoField(shippingPostcodeSelectors, '1235');
  typeIntoField(shippingTelephoneSelectors, '123456789');

  cy.wait(2000);
  ensureShippingMethodSelected();
  ensurePaymentSectionVisible();

  cy.contains(fields.poCheckMoneyOrderLabel, texts.checkMoneyOrder, {
    timeout: 60000,
  })
    .should('be.visible')
    .click();
  cy.wait(1500);
  cy.get('.checkout-terms-and-conditions__form')
    .find(fields.poTermsCheckbox)
    .check({ force: true });
  cy.wait(1500);

  cy.logToTerminal('🔘 Clicking Place Order button...');
  cy.get(fields.poPlacePOButton, { timeout: 60000 })
    .should('be.visible')
    .should('not.be.disabled')
    .click();
  cy.wait(3000);
  cy.logToTerminal('✅ Place Order button clicked');
};

export const verifyPOConfirmation = () => {
  cy.contains('Your Purchase Order request number is').should('be.visible');
  cy.get('.purchase-orders-confirmation-content__link')
    .should('exist')
    .and('be.visible');
  cy.contains('Continue shopping').should('exist').and('be.visible');
};

export const createPurchaseOrder = (
  itemCount = 2,
  isCheap = false,
  urls,
  texts,
) => {
  cy.logToTerminal('📦 Adding products to cart...');
  addProductToCart(itemCount, isCheap, urls, texts);
  cy.logToTerminal('✅ Products added to cart');

  cy.logToTerminal('🛒 Proceeding to checkout...');
  proceedToCheckout(texts, urls);
  cy.logToTerminal('✅ On checkout page');

  cy.logToTerminal('📝 Completing checkout...');
  completeCheckout(urls, texts);
  cy.logToTerminal('✅ Checkout completed');

  cy.logToTerminal('🔍 Verifying PO confirmation...');
  verifyPOConfirmation();
  cy.logToTerminal('✅ PO confirmed');
};

export const fillApprovalRuleForm = (rule, texts) => {
  cy.wait(3000);
  cy.get(fields.poNameInput).clear().type(rule.name);
  cy.wait(1500);
  cy.get(fields.poTextarea).clear().type(rule.description);
  cy.wait(1500);
  cy.contains(rule.appliesTo).click();
  cy.wait(1500);

  if (rule.appliesTo === texts.specificRoles && rule.role) {
    cy.get(fields.poMultiSelect).first().click();
    cy.wait(1500);
    cy.get(fields.poMultiSelect).first().contains(rule.role).click();
    cy.wait(1500);
    cy.get('body').type('{esc}');
    cy.wait(2500);
  }

  cy.get(fields.poRuleTypeSelect).select(rule.ruleType);
  cy.wait(1500);
  cy.get(fields.poRuleConditionSelect).select(rule.ruleCondition);
  cy.wait(1500);
  cy.get(fields.poRuleValueInput).clear().type(rule.ruleValue);
  cy.wait(1500);

  const multiSelectIndex = rule.appliesTo === texts.specificRoles ? 1 : 0;
  cy.get(fields.poMultiSelect).eq(multiSelectIndex).click();
  cy.get(fields.poMultiSelect).eq(multiSelectIndex).should('contain', rule.approverRole);
  cy.get(fields.poMultiSelect)
    .eq(multiSelectIndex)
    .contains(rule.approverRole)
    .click();
  cy.wait(2500);
  cy.get('body').type('{esc}');
  cy.wait(2500);
};

export const deleteApprovalRule = (ruleName) => {
  const rowSelector = `${selectors.poTableRow}:has(:contains("${ruleName}"))`;

  cy.get('body').then(($body) => {
    if ($body.find(rowSelector).length === 0) {
      cy.log(`⚠️ Approval rule "${ruleName}" not found, skipping deletion`);
      return;
    }

    cy.get(rowSelector).within(() => {
      cy.contains('button', 'Show').click();
    });

    cy.wait(2000);
    cy.contains('button', 'Delete').click();
    cy.wait(10000);
    cy.get(rowSelector).should('not.exist');
    cy.wait(5000);
  });
};

// Quick Order Variants Grid Actions
export const initializeVariantsGrid = () => {
  cy.log('Waiting for QuickOrderVariantsGrid component to load');
  
  cy.get('main', { timeout: 10000 }).should('exist');
  cy.get('.product-details', { timeout: 15000 }).should('be.visible');
  cy.get(fields.variantsGridMainContainer, { timeout: 15000 })
    .should('exist')
    .scrollIntoView()
    .should('be.visible');
  cy.get(fields.variantsGridTable, { timeout: 10000 }).should('be.visible');
  cy.get(fields.variantsGridTableRow, { timeout: 10000 }).should('have.length.greaterThan', 0);
  
  cy.wait(1000);
  cy.log('QuickOrderVariantsGrid component loaded');
};

export const updateVariantQuantity = (rowIndex, quantity) => {
  cy.get(fields.variantsGridQuantityInput(rowIndex))
    .clear()
    .type(quantity.toString());
};

export const incrementVariantQuantity = (rowIndex) => {
  cy.get(fields.variantsGridTable)
    .find(fields.variantsGridTableRow)
    .eq(rowIndex)
    .find(fields.variantsGridIncrementButton)
    .click();
};

export const decrementVariantQuantity = (rowIndex) => {
  cy.get(fields.variantsGridTable)
    .find(fields.variantsGridTableRow)
    .eq(rowIndex)
    .find(fields.variantsGridDecrementButton)
    .click();
};

export const clickClearAllButton = () => {
  cy.get(fields.variantsGridClearButton).click({ force: true });
  cy.wait(1000);
  cy.get(fields.variantsGridClearButton).click({ force: true });
  cy.wait(1000);
};

export const clickSaveToCsvButton = () => {
  cy.get(fields.variantsGridSaveCsvButton).click();
};

export const clickCollectDataButton = () => {
  cy.get(fields.variantsGridActionsButtons)
    .contains('button', 'Collect Data')
    .click();
};

export const clickShowAllButton = () => {
  cy.get(fields.variantsGridShowAllButton).click();
};

export const verifyVariantRow = (rowIndex, expectedData) => {
  const row = cy
    .get(fields.variantsGridTable)
    .find(fields.variantsGridTableRow)
    .eq(rowIndex);

  if (expectedData.sku) {
    row.should('contain.text', expectedData.sku);
  }

  if (expectedData.inStock !== undefined) {
    const availabilityText = expectedData.inStock ? 'In Stock' : 'Out of Stock';
    row
      .find(fields.variantsGridAvailability)
      .should('contain.text', availabilityText);
  }

  if (expectedData.quantity !== undefined) {
    const expected = expectedData.quantity.toString();
    cy.get(fields.variantsGridQuantityInput(rowIndex)).should(($input) => {
      const value = $input.val();
      if (expected === '0') {
        const isZeroOrEmpty = value === '0' || value === '' || value === 0;
        expect(
          isZeroOrEmpty,
          `Expected quantity to be 0 or empty, but got "${value}"`
        ).to.be.true;
      } else {
        expect(
          value,
          `Expected quantity to be ${expected}, but got "${value}"`
        ).to.equal(expected);
      }
    });
  }
};

export const onVariantsUpdated = (callback) => {
  cy.window().then((win) => {
    if (win.events && typeof win.events.on === 'function') {
      win.events.on('quick-order/grid-ordering-updated', callback, {
        eager: true,
      });
    }
  });
};

// ==========================================================================
// Company Address Book (B2B) Actions
// ==========================================================================

/**
 * Navigates to the My Company page and opens the company address book.
 * Confirmed nav link text is "Company Addresses" (see the account sidebar
 * screenshot from Test 6) — NOT a generic /address/i match, which can
 * instead match the personal "Addresses" sidebar item that every logged-in
 * customer sees regardless of company role, opening the wrong (B2C) form.
 */
export const openCompanyAddressBook = (urls) => {
  // Navigates by URL rather than by clicking a "Company Addresses" nav item.
  // That item is authored content and is absent from some content sources
  // (e.g. boilerplate-b2b-accs), so clicking it made the whole suite depend on
  // which site the run happens to be pointed at. Both nav items lead here
  // anyway, and the page renders whichever address dataset the customer's
  // permissions allow.
  cy.visit(urls.addresses);
  cy.wait(3000);
};

/**
 * Opens the Edit Company Profile form and toggles the Address Book settings
 * checkboxes (addressBookEnabled / customShippingAddressEnabled), then saves.
 * Pass `undefined` for a flag to leave its current state untouched.
 */
export const toggleCompanyAddressBookSettings = (
  urls,
  { addressBookEnabled, customShippingAddressEnabled } = {},
) => {
  cy.visit(urls.companyProfile);
  cy.wait(2000);
  cy.contains('button', 'Edit').should('be.visible').click();
  cy.wait(1000);

  if (addressBookEnabled !== undefined) {
    cy.get(fields.companyProfileAddressBookEnabledCheckbox).then(($checkbox) => {
      if ($checkbox.prop('checked') !== addressBookEnabled) {
        cy.wrap($checkbox).click({ force: true });
      }
    });
  }

  if (customShippingAddressEnabled !== undefined) {
    cy.get(fields.companyProfileCustomShippingEnabledCheckbox).then(($checkbox) => {
      if ($checkbox.prop('checked') !== customShippingAddressEnabled) {
        cy.wrap($checkbox).click({ force: true });
      }
    });
  }

  cy.contains('button', 'Save').should('be.visible').click();
  cy.wait(2000);
};

/**
 * Fills the common address fields shared by the B2C and B2B address forms
 * (same AddressForm dropin component). Unlike `createAddress`, this does NOT
 * touch the B2C-only `defaultShipping` checkbox — the B2B form uses different
 * field names (`default_shipping`/`default_billing`/`address_type_*`, see
 * fields.addressBookDefaultShippingCheckbox etc.), handled separately by the
 * caller so the correct real fields are exercised.
 */
export const fillCompanyAddressFields = (address) => {
  cy.get(fields.fieldUserFirstName).clear().type(address.firstName);
  cy.get(fields.fieldUserLastName).clear().type(address.lastName);
  cy.get(fields.fieldUserStreet).clear().type(address.street);
  cy.get(fields.fieldUserStreet2).clear().type(address.streetMultiline_2);
  cy.get(fields.fieldUserSelectCountry).select(address.countryCode);

  // Selecting a country with a predefined region list (e.g. US) triggers an
  // async GET_REGIONS reload that swaps the region field from <input> to
  // <select> shortly after — interacting with it too soon fails with
  // "the page updated while this command was executing" because the node
  // gets replaced mid-command. Wait for it to settle, then use whichever
  // element is actually present (mirrors the select-vs-swatch detection
  // already used by the `selectProductOption` custom command).
  cy.wait(1500);
  cy.get('body').then(($body) => {
    if ($body.find(fields.fieldUserSelectRegion).length) {
      cy.get(fields.fieldUserSelectRegion).select(address.region);
    } else {
      cy.get(fields.fieldUserTextRegion).clear().type(address.region);
    }
  });

  cy.get(fields.fieldUserCity).clear().type(address.city);
  cy.get(fields.fieldUserPhone).clear().type(address.telephone);
  cy.get(fields.fieldUserPostCode).clear().type(address.postcode);
  cy.get(fields.fieldUserVatId).clear().type(address.vatId);

  // Nickname only exists on the B2B company address form, not the personal
  // (B2C) address form — check the field is actually present before typing,
  // not just that the fixture happens to have a nickname value, since the
  // same fixtures get reused for personal-address creation too (Address
  // Book disabled) where this input doesn't render at all.
  if (address.nickname) {
    cy.get('body').then(($body) => {
      if ($body.find(fields.fieldUserNickname).length) {
        cy.get(fields.fieldUserNickname).clear().type(address.nickname);
      }
    });
  }
};

/**
 * Removes a company address card identified by text contained within it
 * (e.g. a street or lastname fragment), confirming the removal modal.
 */
export const deleteCompanyAddressCard = (identifyingText, labels) => {
  cy.get(fields.addressBookCard)
    .contains(identifyingText)
    .closest(fields.addressBookCard)
    .within(() => {
      cy.contains(labels.remove).click();
    });
  cy.contains(labels.removeConfirm).should('be.visible');
  cy.get(fields.addressBookModalButtons)
    .contains(labels.remove)
    .click();
  cy.wait(2000);
};
