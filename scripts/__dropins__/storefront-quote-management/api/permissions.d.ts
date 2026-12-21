/********************************************************************
 *  Copyright 2025 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this
 * file in accordance with the terms of the Adobe license agreement
 * accompanying it.
 *******************************************************************/
/**
 * ACL keys read from the `auth/permissions` event payload. An explicit `false`
 * on a module-level `*_ALL` key means the module is disabled for the customer.
 */
export declare const QUOTE_PERMISSIONS: {
    readonly QUOTE_ALL: "Magento_NegotiableQuote::all";
    readonly QUOTE_MANAGE: "Magento_NegotiableQuote::manage";
    readonly QUOTE_CHECKOUT: "Magento_NegotiableQuote::checkout";
    readonly TEMPLATE_ALL: "Magento_NegotiableQuoteTemplate::all";
    readonly TEMPLATE_VIEW: "Magento_NegotiableQuoteTemplate::view_template";
    readonly TEMPLATE_MANAGE: "Magento_NegotiableQuoteTemplate::manage";
    readonly TEMPLATE_GENERATE_QUOTE: "Magento_NegotiableQuoteTemplate::generate_quote";
};
