import {
  setGuestShippingAddress,
  setGuestBillingAddress,
  placeOrder,
  signUpUser,
  uncheckBillToShippingAddress,
  setPaymentMethod,
  checkTermsAndConditions,
  editProductOptions
} from "../../actions";
import {
  assertCartSummaryProduct,
  assertCartSummaryProductsOnCheckout,
  assertTitleHasLink,
  assertProductImage,
  assertCartSummaryMisc,
  assertOrderSummaryMisc,
  assertOrderConfirmationCommonDetails,
  assertOrderConfirmationShippingDetails,
  assertOrderConfirmationBillingDetails,
  assertOrderConfirmationShippingMethod,
  assertSelectedPaymentMethod,
  assertAuthUser,
  assertOrderImageDisplay,
  assertOrderCommentsVisible,
  assertEachCartLineHasPromotionLabelsRegion,
} from "../../assertions";
import {
  customerShippingAddress,
  customerBillingAddress,
  paymentServicesCreditCard,
  checkMoneyOrder,
  products,
} from "../../fixtures/index";
import * as fields from "../../fields";
import { createCartDiagnostics } from "../../support/cartDiagnostics";

describe("Verify auth user can place order", { tags: "@skipSaasProd" }, () => {
  let cartDiagnostics;

  beforeEach(() => {
    cartDiagnostics = createCartDiagnostics({
      delayMs: Number(Cypress.env("cartCustomerDelayMs") || 0),
    });
    cy.intercept("POST", Cypress.env("graphqlEndPoint"), (req) => cartDiagnostics.intercept(req));
  });

  afterEach(function () {
    cy.writeFile(
      `${Cypress.config("screenshotsFolder")}/cart-traces/auth-checkout-attempt-${this.currentTest.currentRetry() + 1}.json`,
      {
        state: this.currentTest.state,
        waitForCustomer: Cypress.env("cartWaitForCustomer") !== false,
        events: cartDiagnostics.events,
      },
      { log: false },
    );
  });

  it("Verify auth user can place order", { tags: "@snapPercy" }, () => {
    // TODO: replace with single "test" product shared between all tests (not this vs products.configurable.urlPathWithOptions).
    cy.visit(products.configurable.urlPathWithOptions);
    // Wait for the configurable product form to hydrate before adding to cart.
    cy.contains("Add to Cart").should("be.visible").and("not.be.disabled");
    cy.get(".minicart-panel").should("be.empty");
    cy.contains("Add to Cart").click();
    cy.get(".minicart-wrapper").click();
    cy.get('.minicart-panel[data-loaded="true"]').should('exist');
    cy.get(".minicart-panel").should("not.be.empty");
    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '0'
    )('.cart-mini-cart');
    assertTitleHasLink(
      'Configurable product',
      '/products/cypress-configurable-product-latest/cypress456'
    )('.cart-mini-cart');
    assertProductImage(Cypress.env('productImageNameConfigurable'))('.cart-mini-cart');
    editProductOptions("red", "green");
    cy.get(".minicart-wrapper").click();
    cy.get('.minicart-panel[data-loaded="true"]').should('exist');
    cy.get(".minicart-panel").should("not.be.empty");
    cy.contains('CYPRESS456-green').should('be.visible')
    cy.contains('View Cart').click();
    cy.contains('Shopping Cart (2)').should('be.visible')
    cy.contains('CYPRESS456-green').should('be.visible')

    // Edit product in Overlay
    cy.contains('Edit').click();
    cy.get('.modal-content').should('be.visible');
    cy.get('.modal-content').assertSelectedProductOption('color', 'green');
    cy.get('.modal-content').find('.dropin-incrementer__decrease-button').click();
    cy.get('.modal-content').find('.dropin-incrementer__input').should('have.value', '1');
    cy.get('.modal-content').selectProductOption('color', 'red');
    cy.get('.modal-content').assertSelectedProductOption('color', 'red');
    cy.percyTakeSnapshot('Cart Edit Overlay');
    cy.contains('Update in Cart').should('be.visible').click();

    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '0'
    )('.commerce-cart-wrapper');
    assertTitleHasLink(
      'Configurable product',
      '/products/cypress-configurable-product-latest/cypress456'
    )('.commerce-cart-wrapper');
    cy.visit("/customer/create");
    cy.get(".minicart-wrapper").should("be.visible");
    cy.fixture("userInfo").then(({ sign_up }) => {
      signUpUser(sign_up);
      assertAuthUser(sign_up);
    });
    cy.get(".minicart-wrapper").click();
    cy.get('.cart-mini-cart .dropin-cart-item__sku', { timeout: 30000 }).should('exist');
    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '0'
    )('.cart-mini-cart');
    assertTitleHasLink(
      'Configurable product',
      '/products/cypress-configurable-product-latest/cypress456'
    )('.cart-mini-cart');
    assertProductImage(Cypress.env('productImageNameConfigurable'))('.cart-mini-cart');
    cy.visit("/products/youth-tee/adb150", {
      onBeforeLoad: () => cartDiagnostics.beginProductNavigation(),
    });
    if (Cypress.env("cartWaitForCustomer") !== false) {
      cy.wrap(null).should(() => {
        expect(cartDiagnostics.customerCartReady, "customer cart loaded after product navigation").to.equal(true);
      });
    }
    // Button can be visible before the product form finishes hydrating;
    // clicking while still disabled registers in the UI but never reaches
    // the cart model (see the same pattern guarded against above).
    cy.get(".product-details__buttons__add-to-cart button")
      .should("be.visible")
      .and("not.be.disabled")
      .then(($button) => {
        $button[0].addEventListener("click", () => cartDiagnostics.recordAddToCartClick(), { once: true });
        return $button;
      })
      .click();
    cy.get(".minicart-wrapper").click();
    // Wait for ADB150 specifically — the dropin may initially render the
    // previous cart state (CYPRESS456) while the add-to-cart mutation is
    // still in-flight. This gate ensures the mutation completed and the
    // dropin re-rendered with the updated cart.
    cy.get('.cart-mini-cart').contains('.dropin-cart-item__sku', 'ADB150', { timeout: 30000 });
    assertCartSummaryProduct(
      "Youth tee",
      "ADB150",
      "1",
      "$10.00",
      "$10.00",
      "0",
    )(".cart-mini-cart");
    assertTitleHasLink(
      "Youth tee",
      "/products/youth-tee/adb150",
    )(".cart-mini-cart");
    assertProductImage(Cypress.env("productImageName"))(".cart-mini-cart");
    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '1'
    )('.cart-mini-cart');
    assertTitleHasLink(
      'Configurable product',
      '/products/cypress-configurable-product-latest/cypress456'
    )('.cart-mini-cart');
    assertProductImage(Cypress.env('productImageName'))('.cart-mini-cart');
    assertEachCartLineHasPromotionLabelsRegion('.cart-mini-cart');
    cy.visit('/cart');
    assertCartSummaryProduct(
      "Youth tee",
      "ADB150",
      "1",
      "$10.00",
      "$10.00",
      "0",
    )(".commerce-cart-wrapper");
    assertTitleHasLink(
      "Youth tee",
      "/products/youth-tee/adb150",
    )(".commerce-cart-wrapper");
    assertProductImage(Cypress.env("productImageName"))(
      ".commerce-cart-wrapper",
    );

    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '1'
    )('.commerce-cart-wrapper');
    assertTitleHasLink(
      'Configurable product',
      '/products/cypress-configurable-product-latest/cypress456'
    )('.commerce-cart-wrapper');
    assertProductImage(Cypress.env('productImageNameConfigurable'))('.commerce-cart-wrapper');
    assertEachCartLineHasPromotionLabelsRegion('.commerce-cart-wrapper');
    cy.contains('Estimated Shipping').should('be.visible');
    cy.percyTakeSnapshot('Cart page');
    cy.get('.dropin-button.dropin-button--medium.dropin-button--primary')
      .contains('Checkout')
      .click({ force: true });
    assertCartSummaryMisc(2);
    assertCartSummaryProductsOnCheckout(
      "Youth tee",
      "ADB150",
      "1",
      "$10.00",
      "$10.00",
      "0",
    );
    assertCartSummaryProductsOnCheckout(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '1'
    );
    assertEachCartLineHasPromotionLabelsRegion('.cart-cart-summary-list');
    setGuestShippingAddress(customerShippingAddress, true);
    uncheckBillToShippingAddress();
    setGuestBillingAddress(customerBillingAddress, true);
    assertOrderSummaryMisc("$70.00", "$10.00", "$80.00");
    assertSelectedPaymentMethod(checkMoneyOrder.code, 0);
    setPaymentMethod(paymentServicesCreditCard);
    assertSelectedPaymentMethod(paymentServicesCreditCard.code, 2);
    checkTermsAndConditions();
    cy.percyTakeSnapshot('Checkout Page');
    placeOrder();
    assertOrderConfirmationCommonDetails(
      customerBillingAddress,
      paymentServicesCreditCard,
    );
    assertOrderConfirmationShippingDetails(customerShippingAddress);
    assertOrderConfirmationBillingDetails(customerBillingAddress);
    assertOrderConfirmationShippingMethod(customerShippingAddress);
    cy.percyTakeSnapshot('Order Confirmation');

    /**
     * TODO - when /customer/order-details page will be ready
     * Redirect to /order-details?orderRef={ORDER_TOKEN}
     * Confirm that elements similar to orderConfirmation page present (not exactly the same, separate assert needed)
     */
    /**
     * TODO - when /customer/account page will be ready
     * Redirect to /customer/account
     * Confirm that new order is visible in Recent Orders section of account dashboard
     */
    /**
     * TODO - when /customer/orders page will be ready
     * Redirect to /customer/orders
     * Confirm that new order is visible on Orders page
     */

    // Obtain order reference from URL and visit order details page

    cy.url().then((url) => {
      const orderRef = url.split("?")[1];
      cy.visit("/order-details?" + orderRef);
    });

    // ORDER COMMENTS
    assertOrderCommentsVisible();

    // CANCEL ORDER
    cy.get(fields.cancelButton).should("exist");
    cy.percyTakeSnapshot('Order Details');
    cy.get(fields.cancelButton).click();

    cy.get(fields.cancellationReasonsSelector).select("1");
    cy.contains('Submit Cancellation').should('be.visible');
    cy.get(fields.cancellationReasonsSelector).should("have.value", "1");
    cy.percyTakeSnapshot('Cancel Order');
    cy.get(fields.submitCancelOrderButton).click();

    cy.get(".dropin-header-container__title", { timeout: 3000 })
      .should("exist")
      .and("be.visible")
      .and("contain.text", "Canceled");

    cy.get(fields.cancellationReasonsModal).should("not.exist");

    cy.get(".order-order-status-content__wrapper-description p")
      .should("exist")
      .and("be.visible")
      .and(
        "contain.text",
        "This order was cancelled by you. You should see a refund to your original payment method with 5-7 business days.",
      );

    cy.get(fields.cancelButton).should("not.exist");

    cy.visit("/customer/orders");
    assertOrderImageDisplay();
    cy.waitForLoadingSkeletonToDisappear();
    cy.percyTakeSnapshot('My Account Order');

    cy.visit("/customer/account");
    assertOrderImageDisplay();
    cy.waitForLoadingSkeletonToDisappear();
    cy.contains('No returns').should('be.visible');
    cy.percyTakeSnapshot('My Account');


  });
});

describe("Cart request diagnostics", { tags: "@cartDiagnostics" }, () => {
  [false, true].forEach((waitForCustomer) => {
    it(`${waitForCustomer ? "waits for the customer cart" : "captures an unauthorized stale-cart add"} with a delayed response`, () => {
      const diagnostics = createCartDiagnostics({ delayMs: 1000 });
      const endpoint = "/__cart-diagnostics/graphql";
      cy.intercept("GET", "/__cart-diagnostics", {
        headers: { "content-type": "text/html" },
        body: `<!doctype html><html><body>
          <button>Add to Cart</button><output></output>
          <script>
            let cartId = "guest-cart";
            const request = (query, variables) => fetch("${endpoint}", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ query, variables }),
            }).then((response) => response.json());
            window.loadCustomerCart = () => request("query { cart: customerCart { id } }")
              .then((response) => { cartId = response.data.cart.id; });
            document.querySelector("button").onclick = () => {
              request('mutation AddProduct($cartId: String!) { addProductsToCart(cartId: $cartId, cartItems: [{ sku: "ADB150", quantity: 1 }]) { cart { id } } }', { cartId })
                .then((response) => {
                  document.querySelector("output").textContent = response.errors ? "rejected" : "added";
                });
            };
          </script>
        </body></html>`,
      });
      cy.intercept("POST", endpoint, (req) => {
        diagnostics.intercept(req);
        let body = { data: { addProductsToCart: { cart: { id: "customer-cart" } } } };
        if (req.body.query.includes("customerCart")) {
          body = { data: { cart: { id: "customer-cart" } } };
        } else if (req.body.variables.cartId !== "customer-cart") {
          body = { errors: [{
            message: "The current user cannot perform operations on this cart",
            extensions: { category: "graphql-authorization" },
          }] };
        }
        req.reply({ body });
      });
      cy.visit("/__cart-diagnostics");
      cy.window().then((win) => {
        diagnostics.beginProductNavigation();
        win.document.querySelector("button").addEventListener("click", () => diagnostics.recordAddToCartClick());
        win.loadCustomerCart();
        if (!waitForCustomer) win.document.querySelector("button").click();
      });
      if (waitForCustomer) {
        cy.wrap(null).should(() => expect(diagnostics.customerCartReady).to.equal(true));
        cy.get("button").click();
      }
      cy.get("output").should("have.text", waitForCustomer ? "added" : "rejected");
      cy.then(() => {
        const click = diagnostics.events.find((event) => event.event === "add-to-cart-click");
        expect(click.customerCartReady).to.equal(waitForCustomer);
        const mutation = diagnostics.events.find((event) => event.event === "response"
          && event.operations.includes("addProductsToCart"));
        expect(mutation.graphqlErrors).to.deep.equal(waitForCustomer ? [] : ["authorization"]);
      });
    });
  });
});
