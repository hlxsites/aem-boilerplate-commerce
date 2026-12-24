/********************************************************************
 * ADOBE CONFIDENTIAL
 * __________________
 *
 *  Copyright 2024 Adobe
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
 *******************************************************************/

import * as fields from "../../fields/index";
import {
  assertGiftOptionsSummary,
  assertCartSummaryProduct,
  assertCartSummaryProductsOnCheckout,
  assertCartSummaryMisc,
} from "../../assertions";
import {
  fillGiftOptiosForm,
  setGuestEmail,
  setGuestShippingAddress,
  placeOrder,
  checkTermsAndConditions,
} from "../../actions";
import { products, customerShippingAddress } from "../../fixtures/index";

describe("Verify price summary on cart", () => {
  it("Verify applied gift code", { tags: "@snapPercy" }, () => {
    const graphqlEndPoint = Cypress.env("graphqlEndPoint");
    cy.visit(products.configurable.urlPathWithOptions);
    cy.get(".minicart-panel").should("be.empty");
    cy.get(".product-details__buttons__add-to-cart button")
      .should("be.visible")
      .click();
    cy.get(".minicart-wrapper").click();
    cy.get(".minicart-panel[data-loaded='true']").should('exist');
    cy.get(".minicart-panel").should("not.be.empty");
    assertCartSummaryProduct(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '0'
    )('.cart-mini-cart');
    cy.visit('/cart');
    cy.get(fields.orderSummary).contains('Order Summary').should('be.visible');
    cy.get(`.cart-coupons.cart-gift-cards`)
      .contains("Gift Card")
      .should("be.visible")
      .click({ multiple: true });

    cy.get(`.cart-coupons.cart-gift-cards ${fields.giftCardField}`)
      .should("be.visible")
      .type(Cypress.env("giftCardA"));

    cy.intercept("POST", graphqlEndPoint, (req) => {
      const query = req.body?.query;
      if (typeof query === "string" && query.includes("applyGiftCardToCart")) {
        req.alias = "applyGiftCardToCart";
      }
    });

    cy.get(`.cart-coupons.cart-gift-cards button`)
      .contains("Apply")
      .should("be.visible")
      .click({ multiple: true });
    cy.wait("@applyGiftCardToCart").then(({ response }) => {
      expect(response.body.errors).to.not.exist;
      const appliedGiftCards =
        response.body.data.applyGiftCardToCart.cart.applied_gift_cards;
      expect(appliedGiftCards.map((card) => card.code)).to.include(
        Cypress.env("giftCardA"),
      );
    });
    cy.get(
      ".cart-coupons.cart-gift-cards .coupon-code-form__applied-item",
    ).should("contain", Cypress.env("giftCardA"));
    cy.get(fields.orderSummary).contains("Order Summary").should("be.visible");
    const orderClassName = ".cart-gift-options-view--order";
    cy.get(orderClassName).should("exist").should("be.visible");
    fillGiftOptiosForm(orderClassName);
    // Wait for the order-level gift wrapping to be persisted by the backend before
    // opening the product-level form. Opening the product form triggers a cart
    // refresh; if the order-level save hasn't completed, that refresh can reset
    // the unsaved order gift-wrap selection.
    cy.get('.cart-order-summary__content').should('contain', 'Order gift wrapping');

    const itemsClassName =
      ".cart-gift-options-view.cart-gift-options-view--product";
    cy.get(itemsClassName).should("exist").should("be.visible");
    fillGiftOptiosForm(itemsClassName, "product");

    assertGiftOptionsSummary("Printed card", "$100.00");
    assertGiftOptionsSummary("Item gift wrapping", "$100.00");
    assertGiftOptionsSummary("Order gift wrapping", "$30.00");
    cy.get(".dropin-button--primary")
      .contains("Checkout")
      .click({ force: true });
    assertCartSummaryMisc(1);
    assertCartSummaryProductsOnCheckout(
      'Configurable product',
      'CYPRESS456',
      '1',
      '$60.00',
      '$60.00',
      '1'
    );
    assertGiftOptionsSummary("Printed card", "$100.00");
    assertGiftOptionsSummary("Item gift wrapping", "$100.00");
    assertGiftOptionsSummary("Order gift wrapping", "$30.00");
    const apiMethod = "setGuestEmailOnCart";
    cy.intercept("POST", graphqlEndPoint, (req) => {
      let data = req.body.query;
      if (data && typeof data == "string") {
        if (data.includes(apiMethod)) {
          req.alias = "setEmailOnCart";
        }
      }
    });
    setGuestEmail(customerShippingAddress.email);
    cy.wait("@setEmailOnCart");
    setGuestShippingAddress(customerShippingAddress, true);
    cy.contains("No Payment Information Required");
    cy.contains(Cypress.env("giftCardA"));
    checkTermsAndConditions();
    cy.percyTakeSnapshot('Checkout page no payment');
    placeOrder();
    // Uncomment following once https://jira.corp.adobe.com/browse/USF-2241 is fixed
    // assertOrderConfirmationShippingDetails(customerShippingAddress);
    // assertGiftOptionsSummary('Printed card', '$100.00');
    // assertGiftOptionsSummary(
    //   'Item gift wrapping',
    //   '$100.00'
    // );
    // assertGiftOptionsSummary(
    //   'Order gift wrapping',
    //   '$30.00'
    // );
    // cy.contains("No Payment Information Required");
  });
});
