/*! Copyright 2026 Adobe
All Rights Reserved. */
import * as $ from "@dropins/tools/preact-bundle.js";
import { jsxs as v, useId as He, useState as F, useRef as Wt, useMemo as oe, useEffect as ct, useCallback as It, useLayoutEffect as Sa, jsx as t, Fragment as _t, forwardRef as Na, useImperativeHandle as Oa } from "@dropins/tools/preact-bundle.js";
import { classes as H, VComponent as tt, getFormValues as ea, Slot as it, debounce as La } from "@dropins/tools/lib.js";
import { Modal as aa, ProgressSpinner as Qe, InLineAlert as xe, ContentGrid as ia, Image as Pe, Button as kt, ProductItemCard as Ga, IllustratedMessage as Ea, Icon as Lt, Divider as qe, Skeleton as Ae, SkeletonRow as Me, Accordion as me, AccordionSection as pe, LiveRegion as Fe, Card as ra, Field as ue, Checkbox as Ve, Input as ge, TextArea as Pa, Price as K, ImageSwatch as Aa, Picker as Xe, CartList as Be, CartItem as Ma, Incrementer as Fa, Tag as na } from "@dropins/tools/components.js";
import { useText as Tt, Text as ie } from "@dropins/tools/i18n.js";
import { getAvailableFreeGiftsForCart as Da, selectFreeGiftForCart as Wa, d as ne, s as Ct, c as Ke, getCountries as $a, getRegions as Va, getEstimateShipping as Ba, addProductsToCart as oa, b as la, a as ca, getCartDataFromCache as ce, updateProductsFromCart as fe, p as sa, getEstimatedTotals as za, applyCouponsToCart as Ye, ApplyCouponsStrategy as Je, removeGiftCardFromCart as qa, applyGiftCardToCart as Ua, setGiftOptionsOnCart as Ra } from "./api.js";
import { events as yt } from "@dropins/tools/event-bus.js";
import "./fragments.js";
import "@dropins/tools/fetch-graphql.js";
import { g as da, a as ua, b as ma } from "./chunks/getBackorderText.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Ha = (e) => $.createElement("svg", { id: "Icon_Add_Base", "data-name": "Icon \\u2013 Add \\u2013 Base", xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", ...e }, $.createElement("g", { id: "Large" }, $.createElement("rect", { id: "Placement_area", "data-name": "Placement area", width: 24, height: 24, fill: "#fff", opacity: 0 }), $.createElement("g", { id: "Add_icon", "data-name": "Add icon", transform: "translate(9.734 9.737)" }, $.createElement("line", { vectorEffect: "non-scaling-stroke", id: "Line_579", "data-name": "Line 579", y2: 12.7, transform: "translate(2.216 -4.087)", fill: "none", stroke: "currentColor" }), $.createElement("line", { vectorEffect: "non-scaling-stroke", id: "Line_580", "data-name": "Line 580", x2: 12.7, transform: "translate(-4.079 2.263)", fill: "none", stroke: "currentColor" })))), Qa = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("g", { clipPath: "url(#clip0_102_196)" }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M18.3601 18.16H6.5601L4.8801 3H2.3501M19.6701 19.59C19.6701 20.3687 19.0388 21 18.2601 21C17.4814 21 16.8501 20.3687 16.8501 19.59C16.8501 18.8113 17.4814 18.18 18.2601 18.18C19.0388 18.18 19.6701 18.8113 19.6701 19.59ZM7.42986 19.59C7.42986 20.3687 6.79858 21 6.01986 21C5.24114 21 4.60986 20.3687 4.60986 19.59C4.60986 18.8113 5.24114 18.18 6.01986 18.18C6.79858 18.18 7.42986 18.8113 7.42986 19.59Z", stroke: "currentColor", strokeLinejoin: "round" }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M5.25 6.37L20.89 8.06L20.14 14.8H6.19", stroke: "currentColor", strokeLinejoin: "round" })), $.createElement("defs", null, $.createElement("clipPath", { id: "clip0_102_196" }, $.createElement("rect", { vectorEffect: "non-scaling-stroke", width: 19.29, height: 19.5, fill: "white", transform: "translate(2.3501 2.25)" })))), Le = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M0.75 12C0.75 5.78421 5.78421 0.75 12 0.75C18.2158 0.75 23.25 5.78421 23.25 12C23.25 18.2158 18.2158 23.25 12 23.25C5.78421 23.25 0.75 18.2158 0.75 12Z", stroke: "currentColor" }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M6.75 12.762L10.2385 15.75L17.25 9", stroke: "currentColor" })), Ce = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M7.74512 9.87701L12.0001 14.132L16.2551 9.87701", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "square", strokeLinejoin: "round" })), Za = (e) => $.createElement("svg", { id: "Icon_Chevron_right_Base", "data-name": "Icon \\u2013 Chevron right \\u2013 Base", xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", ...e }, $.createElement("g", { id: "Large" }, $.createElement("rect", { id: "Placement_area", "data-name": "Placement area", width: 24, height: 24, fill: "#fff", opacity: 0 }), $.createElement("g", { id: "Chevron_right_icon", "data-name": "Chevron right icon" }, $.createElement("path", { vectorEffect: "non-scaling-stroke", id: "chevron", d: "M199.75,367.5l4.255,-4.255-4.255,-4.255", transform: "translate(-189.25 -351.0)", fill: "none", stroke: "currentColor" })))), Ge = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { d: "M7.74512 14.132L12.0001 9.87701L16.2551 14.132", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "square", strokeLinejoin: "round" })), pa = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M18.3599 5.64001L5.62988 18.37", stroke: "currentColor" }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M18.3599 18.37L5.62988 5.64001", stroke: "currentColor" })), ga = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M22 6.25H22.75C22.75 5.83579 22.4142 5.5 22 5.5V6.25ZM22 9.27L22.2514 9.97663C22.5503 9.87029 22.75 9.58731 22.75 9.27H22ZM20.26 12.92L19.5534 13.1714L19.5539 13.1728L20.26 12.92ZM22 14.66H22.75C22.75 14.3433 22.551 14.0607 22.2528 13.9539L22 14.66ZM22 17.68V18.43C22.4142 18.43 22.75 18.0942 22.75 17.68H22ZM2 17.68H1.25C1.25 18.0942 1.58579 18.43 2 18.43V17.68ZM2 14.66L1.74865 13.9534C1.44969 14.0597 1.25 14.3427 1.25 14.66H2ZM3.74 11.01L4.44663 10.7586L4.44611 10.7572L3.74 11.01ZM2 9.27H1.25C1.25 9.58675 1.44899 9.86934 1.7472 9.97611L2 9.27ZM2 6.25V5.5C1.58579 5.5 1.25 5.83579 1.25 6.25H2ZM21.25 6.25V9.27H22.75V6.25H21.25ZM21.7486 8.56337C19.8706 9.23141 18.8838 11.2889 19.5534 13.1714L20.9666 12.6686C20.5762 11.5711 21.1494 10.3686 22.2514 9.97663L21.7486 8.56337ZM19.5539 13.1728C19.9195 14.1941 20.7259 15.0005 21.7472 15.3661L22.2528 13.9539C21.6541 13.7395 21.1805 13.2659 20.9661 12.6672L19.5539 13.1728ZM21.25 14.66V17.68H22.75V14.66H21.25ZM22 16.93H2V18.43H22V16.93ZM2.75 17.68V14.66H1.25V17.68H2.75ZM2.25135 15.3666C4.12941 14.6986 5.11623 12.6411 4.44663 10.7586L3.03337 11.2614C3.42377 12.3589 2.85059 13.5614 1.74865 13.9534L2.25135 15.3666ZM4.44611 10.7572C4.08045 9.73588 3.27412 8.92955 2.2528 8.56389L1.7472 9.97611C2.34588 10.1905 2.81955 10.6641 3.03389 11.2628L4.44611 10.7572ZM2.75 9.27V6.25H1.25V9.27H2.75ZM2 7H22V5.5H2V7ZM7.31 6.74V18.17H8.81V6.74H7.31ZM17.0997 8.39967L11.0397 14.4597L12.1003 15.5203L18.1603 9.46033L17.0997 8.39967ZM12.57 9.67C12.57 9.87231 12.4159 10 12.27 10V11.5C13.2839 11.5 14.07 10.6606 14.07 9.67H12.57ZM12.27 10C12.1241 10 11.97 9.87231 11.97 9.67H10.47C10.47 10.6606 11.2561 11.5 12.27 11.5V10ZM11.97 9.67C11.97 9.46769 12.1241 9.34 12.27 9.34V7.84C11.2561 7.84 10.47 8.67938 10.47 9.67H11.97ZM12.27 9.34C12.4159 9.34 12.57 9.46769 12.57 9.67H14.07C14.07 8.67938 13.2839 7.84 12.27 7.84V9.34ZM17.22 14.32C17.22 14.5223 17.0659 14.65 16.92 14.65V16.15C17.9339 16.15 18.72 15.3106 18.72 14.32H17.22ZM16.92 14.65C16.7741 14.65 16.62 14.5223 16.62 14.32H15.12C15.12 15.3106 15.9061 16.15 16.92 16.15V14.65ZM16.62 14.32C16.62 14.1177 16.7741 13.99 16.92 13.99V12.49C15.9061 12.49 15.12 13.3294 15.12 14.32H16.62ZM16.92 13.99C17.0659 13.99 17.22 14.1177 17.22 14.32H18.72C18.72 13.3294 17.9339 12.49 16.92 12.49V13.99Z", fill: "currentColor" })), Ue = (e) => $.createElement("svg", { width: 20, height: 23, viewBox: "0 0 20 23", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M10 6L10 21.5M10 6H12.25C13.4926 6 14.5 4.99264 14.5 3.75C14.5 2.50736 13.4926 1.5 12.25 1.5C11.0074 1.5 10 2.50736 10 3.75M10 6V3.75M10 6H7.75C6.50736 6 5.5 4.99264 5.5 3.75C5.5 2.50736 6.50736 1.5 7.75 1.5C8.99264 1.5 10 2.50736 10 3.75M3.25 10.75H16.75C17.9926 10.75 19 9.74264 19 8.5C19 7.25736 17.9926 6.25 16.75 6.25H3.25C2.00736 6.25 1 7.25736 1 8.5C1 9.74264 2.00736 10.75 3.25 10.75ZM4.75 21.5H15.25C16.4926 21.5 17.5 20.4926 17.5 19.25V13.25C17.5 12.0074 16.4926 11 15.25 11H4.75C3.50736 11 2.5 12.0074 2.5 13.25V19.25C2.5 20.4926 3.50736 21.5 4.75 21.5Z", stroke: "currentColor", strokeWidth: 1 })), fa = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M22 12.8571V6.75774C22 6.33761 21.5848 6 21.0884 6H2.91155C2.40614 6 2 6.34511 2 6.75774V12.8571M22 12.8571H2M22 12.8571V17.0049C22 17.5468 21.5939 18 21.0884 18H2.91155C2.41516 18 2 17.5567 2 17.0049V12.8571M5.18182 16.0886L8.64545 12.8229M8.64545 12.8229L12.1087 16.0886M8.64545 12.8229C8.64545 12.8229 8.09964 10.4743 7.56328 9.96857C7.02692 9.46286 6.15419 9.46286 5.61783 9.96857C5.08146 10.4743 5.08146 11.2971 5.61783 11.8029C6.15419 12.3086 8.64545 12.8229 8.64545 12.8229ZM8.64545 12.8229C8.64545 12.8229 11.1542 12.2914 11.6905 11.7857C12.2269 11.28 12.2269 10.4571 11.6905 9.95141C11.1542 9.4457 10.2814 9.4457 9.74507 9.95141C9.2087 10.4571 8.64545 12.8229 8.64545 12.8229ZM8.64506 17.2886V6.70286", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "round" })), ja = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { d: "M17.3332 11.75H6.6665", strokeWidth: 1, strokeLinecap: "square", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke", fill: "none", stroke: "currentColor" })), Re = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("g", { clipPath: "url(#clip0_4797_15331)" }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M10.25 20.91L1.5 17.55V6.51996L10.25 9.92996V20.91Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M6.24023 4.64001L14.9902 8.06001V11.42", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1 }), $.createElement("path", { className: "error-icon", vectorEffect: "non-scaling-stroke", d: "M19 13.31L15.5 19.37H22.5L19 13.31Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1 }), $.createElement("path", { className: "error-icon", vectorEffect: "non-scaling-stroke", d: "M19.0202 17.11H18.9802L18.9502 15.56H19.0502L19.0202 17.11ZM18.9602 18.29V18.06H19.0502V18.29H18.9602Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M19 12.16V6.51996L10.25 9.92996V20.91L14.27 19.37L14.4 19.32", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: 1 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M1.5 6.51999L10.25 3.04999L19 6.51999L10.25 9.92999L1.5 6.51999Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1 })), $.createElement("defs", null, $.createElement("clipPath", { id: "clip0_4797_15331" }, $.createElement("rect", { width: 22, height: 18.86, fill: "white", transform: "translate(1 2.54999)" })))), va = (e) => $.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M1 5H23", stroke: "currentColor", strokeWidth: 1, strokeMiterlimit: 10 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M17.3674 22H6.63446C5.67952 22 4.88992 21.2688 4.8379 20.3338L4 5H20L19.1621 20.3338C19.1119 21.2688 18.3223 22 17.3655 22H17.3674Z", stroke: "currentColor", strokeWidth: 1, strokeMiterlimit: 10 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M9.87189 2H14.1281C14.6085 2 15 2.39766 15 2.88889V5H9V2.88889C9 2.39912 9.39006 2 9.87189 2Z", stroke: "currentColor", strokeWidth: 1, strokeMiterlimit: 10 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M8.87402 8.58057L9.39348 17.682", stroke: "currentColor", strokeWidth: 1, strokeMiterlimit: 10 }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M14.6673 8.58057L14.146 17.682", stroke: "currentColor", strokeWidth: 1, strokeMiterlimit: 10 })), ya = (e) => $.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M0.75 12C0.75 5.78421 5.78421 0.75 12 0.75C18.2158 0.75 23.25 5.78421 23.25 12C23.25 18.2158 18.2158 23.25 12 23.25C5.78421 23.25 0.75 18.2158 0.75 12Z", stroke: "currentColor" }), $.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M11.75 5.88423V4.75H12.25V5.88423L12.0485 13.0713H11.9515L11.75 5.88423ZM11.7994 18.25V16.9868H12.2253V18.25H11.7994Z", stroke: "currentColor" })), Ze = ({ className: e, children: l, ctaLinkURL: r, ...i }) => {
  const o = Tt({ emptyCart: "Cart.EmptyCart.heading", cta: "Cart.EmptyCart.cta" });
  return t("div", { ...i, className: H(["cart-empty-cart", e]), children: t(Ea, { className: H(["cart-empty-cart__wrapper", e]), "data-testid": "cart-empty-cart", heading: o.emptyCart, icon: t(Lt, { className: "cart-empty-cart__icon", source: Qa }), action: r ? t(kt, { "data-testid": "cart-empty-cart-button", size: "medium", variant: "primary", type: "submit", href: r, children: o.cta }, "routeHome") : void 0 }) });
}, Xa = ({ countryField: e, destinationText: l, estimateButton: r, estimated: i, loading: o, onEstimate: u, price: m, priceExcludingTax: c, priceIncludingTax: g, stateField: y, taxExcluded: E, taxIncluded: d, zipField: w }) => {
  const h = Wt(null), [p, _] = F(!0), [T, k] = F("zip"), a = Tt({ editZipAction: "Cart.EstimateShipping.editZipAction", destinationLinkAriaLabel: "Cart.EstimateShipping.destinationLinkAriaLabel", shippingLabel: "Cart.EstimateShipping.label", zipPlaceholder: "Cart.EstimateShipping.zipPlaceholder", loadingLabel: "Cart.EstimateShipping.loadingLabel" }), S = (b) => {
    b.preventDefault(), _((D) => !D);
  }, A = (b) => {
    b.preventDefault(), _(!0), k((D) => D === "zip" ? "state" : "zip");
  }, O = (b) => {
    b.preventDefault(), _(!1);
    const D = ea(h.current);
    u == null || u(D);
  }, M = a.destinationLinkAriaLabel.replace("{destination}", l);
  return v("div", { "data-testid": "estimate-shipping", className: H(["cart-estimate-shipping", ["cart-estimate-shipping--loading", o]]), children: [t(Fe, { message: o ? a.loadingLabel : "" }), t("span", { className: "cart-estimate-shipping__label", children: i ? l ? v(_t, { children: [t(ie, { id: "Cart.EstimateShipping.estimatedDestination" }), " ", t("a", { className: "cart-estimate-shippingLink", role: "button", href: "", onClick: S, onKeyDown: (b) => {
    (b.key === "Enter" || b.key === " ") && S(b);
  }, tabIndex: 0, "aria-label": M, "aria-expanded": p, "data-testid": "shipping-destination-link", children: l })] }) : t(ie, { id: "Cart.EstimateShipping.estimated" }) : t(ie, { id: "Cart.EstimateShipping.label" }) }), t(tt, { node: m, className: "cart-estimate-shipping__price" }), i && v(_t, { children: [t("div", { className: H(["cart-estimate-shipping__caption"]), children: t("a", { href: "#", className: "cart-estimate-shipping__link", onClick: A, "data-testid": "shipping-alternate-field-link", children: T === "zip" ? t(ie, { id: "Cart.EstimateShipping.alternateField.state" }) : t(ie, { id: "Cart.EstimateShipping.alternateField.zip" }) }) }), v("form", { className: H(["cart-estimate-shipping--edit", ["cart-estimate-shipping--hide", !p]]), ref: h, "data-testid": "shipping-estimate-form", children: [e && t(tt, { node: e, className: H(["cart-estimate-shipping--country"]) }), T === "state" ? y && t(tt, { node: y, className: H(["cart-estimate-shipping--state"]) }) : w && t(tt, { node: w, className: H(["cart-estimate-shipping--zip"]) }), r && t(tt, { node: r, className: H(["cart-estimate-shipping--action"]), onClick: O, type: "submit" })] })] }), d && t("div", { "data-testid": "shipping-tax-included", className: H(["cart-estimate-shipping__caption"]), children: v("span", { children: [g, " ", t(ie, { id: "Cart.EstimateShipping.withTaxes" })] }) }), E ? t("div", { "data-testid": "shipping-tax-included-excluded", className: H(["cart-estimate-shipping__caption"]), children: v("span", { children: [c, " ", t(ie, { id: "Cart.EstimateShipping.withoutTaxes" })] }) }) : void 0] });
}, Ka = ({ className: e, liveRegion: l, products: r, productListFooter: i, subtotal: o, subtotalExcludingTaxes: u, preCheckoutSection: m, ctas: c, ...g }) => {
  const y = Tt({ subtotal: "Cart.MiniCart.subtotal", subtotalExcludingTaxes: "Cart.MiniCart.subtotalExcludingTaxes" });
  return v("div", { ...g, className: H(["cart-mini-cart", e]), children: [l && t(tt, { node: l }), r && v(_t, { children: [t("div", { className: "cart-mini-cart__products", "data-testid": "mini-cart-products-wrapper", children: r }), i && t("div", { className: H(["cart-mini-cart__productListFooter"]), "data-testid": "mini-cart-product-list-footer", children: t(tt, { node: i }) }), v("div", { className: "cart-mini-cart__footer", "data-testid": "mini-cart-subtotals", children: [o && v("div", { className: "cart-mini-cart__footer__estimated-total", "data-testid": "mini-cart-subtotal", children: [y.subtotal, t(tt, { node: o })] }), u && v("div", { className: "cart-mini-cart__footer__estimated-total-excluding-taxes", "data-testid": "mini-cart-subtotal-excluding-taxes", children: [y.subtotalExcludingTaxes, t(tt, { node: u, className: H(["dropin-price-summary__price", "dropin-price-summary__price--muted"]) })] }), m && t("div", { className: H(["cart-mini-cart__preCheckoutSection"]), "data-testid": "mini-cart-pre-checkout-section", children: t(tt, { node: m }) }), c && t(tt, { node: c, className: "cart-mini-cart__footer__ctas" })] })] })] });
}, Ya = ({ className: e, children: l, emptyCart: r, products: i, ...o }) => t("div", { ...o, className: H(["cart-cart-summary-grid", e]), children: t(_t, { children: t("div", { className: H(["cart-cart-summary-grid__content", ["cart-cart-summary-grid__content--empty", !i]]), children: i || t(tt, { node: r, className: "cart-cart-summary-grid__empty-cart" }) }) }) }), ta = ({ className: e, children: l, heading: r, footer: i, emptyCart: o, products: u, outOfStockMessage: m, variant: c = "primary", loading: g = !0, ...y }) => v("div", { ...y, className: H(["cart-cart-summary-list", e, `cart-cart-summary-list__background--${c}`]), children: [l, g ? t(Ja, {}) : v(_t, { children: [(r || m) && v("div", { "data-testid": "cart-summary-list-heading-wrapper", className: H(["cart-cart-summary-list__heading", ["cart-cart-summary-list__heading--full-width", !u]]), children: [r && v(_t, { children: [t(tt, { node: r, className: "cart-cart-summary-list__heading-text" }), t(qe, { variant: "primary", className: H(["cart-cart-summary-list__heading-divider"]) })] }), m && t(tt, { node: m, className: "cart-cart-summary-list__out-of-stock-message" })] }), t("div", { className: H(["cart-cart-summary-list__content", ["cart-cart-summary-list__content--empty", !u]]), children: u || t("div", { "aria-live": "assertive", "aria-relevant": "all", children: t(tt, { node: o, className: "cart-cart-summary-list__empty-cart" }) }) }), i && v(_t, { children: [t(qe, { variant: "primary", className: H(["cart-cart-summary-list__footer-divider"]) }), t(tt, { node: i, className: "cart-cart-summary-list__footer-text" })] })] })] }), Ja = () => t(Ae, { "data-testid": "cart-summary-list-skeleton", className: "cart-cart-summary-list__skeleton", rowGap: "medium", children: t(Me, { variant: "row", size: "xlarge", fullWidth: !0, lines: 3, multilineGap: "small" }) }), Dt = ({ label: e, price: l, classSuffixes: r = [], labelClassSuffix: i, testId: o, children: u, ...m }) => t(ei, { ...m, label: e, price: l, classSuffixes: r, labelClassSuffix: i, testId: o, children: u }), ti = ({ className: e, children: l, variant: r = "primary", heading: i, loading: o = !0, subTotal: u, shipping: m, discounts: c, taxTotal: g, taxesApplied: y, total: E, primaryAction: d, coupons: w, giftCards: h, totalSaved: p, appliedGiftCards: _, printedCard: T, itemsGiftWrapping: k, orderGiftWrapping: a, updateLineItems: S = (O) => O, ...A }) => {
  const [O, M] = F(!1), b = Tt({ checkout: "Cart.PriceSummary.checkout", loadingLabel: "Cart.PriceSummary.loadingLabel", discountedPrice: "Cart.CartItem.discountedPrice", download: "Cart.CartItem.download", heading: "Cart.Cart.heading", message: "Cart.CartItem.message", regularPrice: "Cart.CartItem.regularPrice", recipient: "Cart.CartItem.recipient", sender: "Cart.CartItem.sender", file: "Cart.CartItem.file", files: "Cart.CartItem.files", orderSummary: "Cart.PriceSummary.orderSummary", taxesBreakdownTitle: "Cart.PriceSummary.taxes.breakdown", taxTotal: "Cart.PriceSummary.taxes.total", taxEstimated: "Cart.PriceSummary.taxes.estimated", taxTotalOnly: "Cart.PriceSummary.taxes.totalOnly", showTaxBreakdown: "Cart.PriceSummary.taxes.showBreakdown", hideTaxBreakdown: "Cart.PriceSummary.taxes.hideBreakdown", taxToBeDetermined: "Cart.PriceSummary.taxToBeDetermined", subtotalLabel: "Cart.PriceSummary.subTotal.label", subtotalWithTaxes: "Cart.PriceSummary.subTotal.withTaxes", subtotalWithoutTaxes: "Cart.PriceSummary.subTotal.withoutTaxes", totalEstimated: "Cart.PriceSummary.total.estimated", totalLabel: "Cart.PriceSummary.total.label", totalWithoutTax: "Cart.PriceSummary.total.withoutTax", totalSaved: "Cart.PriceSummary.total.saved", shippingLabel: "Cart.PriceSummary.shipping.label", zipPlaceholder: "Cart.PriceSummary.shipping.zipPlaceholder", editZipAction: "Cart.PriceSummary.shipping.editZipAction", shippingWithTaxes: "Cart.PriceSummary.shipping.withTaxes", shippingWithoutTaxes: "Cart.PriceSummary.shipping.withoutTaxes", shippingEstimated: "Cart.PriceSummary.shipping.estimated", shippingEstimatedByState: "Cart.PriceSummary.shipping.alternateField.state", shippingEstimatedByZip: "Cart.PriceSummary.shipping.alternateField.zip", destinationLinkAriaLabel: "Cart.PriceSummary.shipping.destinationLinkAriaLabel", applyButton: "Cart.PriceSummary.estimatedShippingForm.apply.label", countryField: "Cart.PriceSummary.estimatedShippingForm.country.placeholder", freeShipping: "Cart.PriceSummary.freeShipping", stateField: "Cart.PriceSummary.estimatedShippingForm.state.placeholder", zipField: "Cart.PriceSummary.estimatedShippingForm.zip.placeholder", printedCardTitle: "Cart.PriceSummary.giftOptionsTax.printedCard.title", printedCardInclTax: "Cart.PriceSummary.giftOptionsTax.printedCard.inclTax", printedCardExclTax: "Cart.PriceSummary.giftOptionsTax.printedCard.exclTax", itemGiftWrappingTitle: "Cart.PriceSummary.giftOptionsTax.itemGiftWrapping.title", itemGiftWrappingInclTax: "Cart.PriceSummary.giftOptionsTax.itemGiftWrapping.inclTax", itemGiftWrappingExclTax: "Cart.PriceSummary.giftOptionsTax.itemGiftWrapping.exclTax", orderGiftWrappingTitle: "Cart.PriceSummary.giftOptionsTax.orderGiftWrapping.title", orderGiftWrappingInclTax: "Cart.PriceSummary.giftOptionsTax.orderGiftWrapping.inclTax", orderGiftWrappingExclTax: "Cart.PriceSummary.giftOptionsTax.orderGiftWrapping.exclTax" }), D = _ ? t(Dt, { label: _ == null ? void 0 : _.label, price: _ == null ? void 0 : _.price, classSuffixes: ["applied-gift-cards"], children: _ == null ? void 0 : _.content }, _ == null ? void 0 : _.label) : null, Q = u && v(Dt, { label: b.subtotalLabel, price: u.price, classSuffixes: ["subTotal"], children: [u.taxIncluded && t("div", { "data-testid": "sub-total-tax-caption", className: "cart-order-summary__caption", children: t("span", { children: b.subtotalWithTaxes }) }), u.taxExcluded ? t("div", { "data-testid": "sub-total-tax-caption-excluded", className: "cart-order-summary__caption", children: v("span", { children: [u.priceExcludingTax, " ", b.subtotalWithoutTaxes] }) }) : void 0] }, b.subtotalLabel), q = c && c.length > 0 && t(_t, { children: c.map((J) => v(Dt, { label: J.label, price: J.price, classSuffixes: ["discount"], children: [J.coupon && t(tt, { node: J.coupon, className: "cart-order-summary__coupon__code" }), J.caption && t(tt, { node: J.caption, className: "cart-order-summary__caption" })] }, J.label)) }), Z = y && y.length > 0 ? t(me, { "data-testid": "tax-breakdown", className: "cart-order-summary__taxes", iconOpen: Ce, iconClose: Ge, children: v(pe, { title: b.taxesBreakdownTitle, secondaryText: !O && g ? t(tt, { node: g.price, className: "cart-order-summary__price" }) : void 0, renderContentWhenClosed: !1, onStateChange: M, children: [t("div", { className: "cart-order-summary__appliedTaxes", children: y.map((J) => t(Dt, { label: J.label, price: J.price, classSuffixes: ["taxEntry"], labelClassSuffix: "muted" }, J.label)) }), g && t(Dt, { label: b.taxTotal, price: g.price, classSuffixes: ["taxTotal"], labelClassSuffix: "muted" })] }) }) : g && t(Dt, { label: g.estimated ? b.taxEstimated : b.taxTotalOnly, price: g.price, classSuffixes: ["taxTotal"], testId: "tax-total-only" }), j = T != null && T.renderContent ? v(Dt, { label: b.printedCardTitle, price: T.taxInclAndExcl || T.taxIncluded ? T.priceInclTax : T.priceExclTax, classSuffixes: ["printedCardContent"], children: [T.taxIncluded && t("div", { "data-testid": "printed-card-incl", className: "cart-order-summary__caption", children: t("span", { children: b.printedCardInclTax }) }), T.taxInclAndExcl ? t("div", { "data-testid": "printed-card-incl-excl", className: "cart-order-summary__caption", children: v("span", { children: [T.priceExclTax, " ", b.printedCardExclTax] }) }) : void 0] }, b.printedCardTitle) : null, W = k != null && k.renderContent ? v(Dt, { label: b.itemGiftWrappingTitle, price: k.taxInclAndExcl || k.taxIncluded ? k.priceInclTax : k.priceExclTax, classSuffixes: ["itemsGiftWrappingContent"], children: [k.taxIncluded ? t("div", { "data-testid": "item-gift-wrapping-incl", className: "cart-order-summary__caption", children: t("span", { children: b.itemGiftWrappingInclTax }) }) : null, k.taxInclAndExcl ? t("div", { "data-testid": "item-gift-wrapping-incl-excl", className: "cart-order-summary__caption", children: v("span", { children: [k.priceExclTax, " ", b.itemGiftWrappingExclTax] }) }) : null] }, b.itemGiftWrappingTitle) : null, X = a != null && a.renderContent ? v(Dt, { label: b.orderGiftWrappingTitle, price: a.taxInclAndExcl || a.taxIncluded ? a.priceInclTax : a.priceExclTax, classSuffixes: ["orderGiftWrappingContent"], children: [a.taxIncluded && t("div", { "data-testid": "order-gift-wrapping-incl", className: "cart-order-summary__caption", children: t("span", { children: b.orderGiftWrappingInclTax }) }), a.taxInclAndExcl ? t("div", { "data-testid": "order-gift-wrapping-incl-excl", className: "cart-order-summary__caption", children: v("span", { children: [a.priceExclTax, " ", b.orderGiftWrappingExclTax] }) }) : void 0] }, b.orderGiftWrappingTitle) : null, mt = [{ key: "subTotalContent", sortOrder: 100, content: Q }, ...m ? [{ key: "shippingContent", sortOrder: 200, content: t(tt, { node: m, className: "cart-order-summary__shipping" }) }] : [], { key: "printedCard", sortOrder: 300, content: j }, { key: "itemsGiftWrappingContent", sortOrder: 400, content: W }, { key: "orderGiftWrappingContent", sortOrder: 500, content: X }, { key: "discountsContent", sortOrder: 600, content: q }, { key: "appliedGiftCardsContent", sortOrder: 700, content: D }, { key: "taxContent", sortOrder: 800, content: Z }, ...E ? [{ key: "taxContent", sortOrder: 900, content: t(Dt, { label: E.estimated ? b.totalEstimated : b.totalLabel, price: E.price, classSuffixes: ["total", "total--padded"], testId: "total-content", labelClassSuffix: "bold" }) }] : [], ...E != null && E.priceWithoutTax ? [{ key: "totalWithoutTaxContent", sortOrder: 1e3, content: t(Dt, { label: b.totalWithoutTax, price: E.priceWithoutTax, classSuffixes: ["totalWithoutTax"], testId: "total-without-tax", labelClassSuffix: "muted" }) }] : [], ...p ? [{ key: "totalSavedContent", sortOrder: 1100, content: t(Dt, { label: b.totalSaved, price: p, classSuffixes: ["saved"], testId: "total-saved", labelClassSuffix: "muted" }) }] : [], ...d ? [{ key: "primaryActionContent", sortOrder: 1200, content: t("div", { className: H(["cart-order-summary__entry", "cart-order-summary__primaryAction"]), children: d }) }] : [], ...w ? [{ key: "couponsContent", sortOrder: 1300, content: t(tt, { node: w, className: "cart-order-summary__coupons" }) }] : [], ...h ? [{ key: "giftCardsContent", sortOrder: 1400, content: t(tt, { node: h, className: "cart-order-summary__gift-cards" }) }] : []], et = S(mt).sort((J, L) => J.sortOrder - L.sortOrder);
  return v("div", { ...A, className: H(["cart-order-summary", ["cart-order-summary--loading", o], [`cart-order-summary__${r}`, r], e]), children: [o && t(Qe, { className: "cart-order-summary__spinner" }), t(Fe, { message: o ? b.loadingLabel : "" }), v("div", { className: "cart-order-summary__heading", children: [i && t(tt, { node: i, className: "cart-order-summary__heading-text" }), t(qe, { variant: "primary", className: "cart-order-summary__divider-primary" })] }), t("div", { className: "cart-order-summary__content", children: et.map((J) => Array.isArray(J.content) ? t(me, { className: J.className, actionIconPosition: "right", iconOpen: Ce, iconClose: Ge, children: t(pe, { defaultOpen: !1, title: J.title, renderContentWhenClosed: !1, children: J.content.map((L) => L.content) }) }, J.key) : J.content) })] });
}, ha = ({ accordionSectionTitle: e, accordionSectionIcon: l, className: r, children: i, couponCodeField: o, applyCouponsButton: u, appliedCoupons: m, error: c, onApplyCoupon: g, ...y }) => {
  const E = Wt(null), d = Tt({ couponTitle: "Cart.PriceSummary.coupon.title" }), w = (h) => {
    var p;
    h.preventDefault();
    const _ = ea(E.current);
    g == null || g(_);
    const T = (p = E == null ? void 0 : E.current) == null ? void 0 : p.querySelector("input");
    T && (T.value = "");
  };
  return t("div", { ...y, "data-testid": "cart-coupons", className: H(["cart-coupons", r]), children: t(me, { "data-testid": "coupon-code", className: H(["cart-coupons__accordion"]), actionIconPosition: "right", iconOpen: Ha, iconClose: ja, children: v(pe, { title: e ?? d.couponTitle, iconLeft: l ?? ga, showIconLeft: !0, renderContentWhenClosed: !1, "data-testid": "coupon-code-accordion-section", className: H(["cart-coupons__accordion-section"]), children: [t("form", { "data-testid": "coupon-code-form", className: H(["coupon-code-form--edit"]), ref: E, children: v("div", { className: H(["coupon-code-form__action"]), children: [o && t(tt, { node: o, className: H(["coupon-code-form__codes"]) }), u && t(tt, { node: u, className: H(["coupon-code-form--button"]), onClick: w, type: "submit" })] }) }), c && t(tt, { node: c, className: H(["coupon-code-form__error"]) }), m && t(tt, { node: m, className: H(["coupon-code-form__applied"]) })] }) }) });
}, ei = ({ label: e, price: l, classSuffixes: r = [], labelClassSuffix: i, testId: o, children: u, ...m }) => {
  const c = "cart-order-summary__label", g = "cart-order-summary__price";
  return v("div", { ...m, ...o ? { "data-testid": o } : {}, className: H(["cart-order-summary__entry", ...r.map((y) => `cart-order-summary__${y}`)]), children: [t("span", { className: H([c, ...i ? [`${c}--${i}`] : []]), children: e }), t(tt, { node: l, className: H([g, ...i ? [`${g}--${i}`] : []]) }), u] });
}, ai = ({ view: e, showModal: l, productName: r, giftWrappingConfig: i, imageSwatchImageNode: o, setShowModal: u, updateGiftOptions: m }) => {
  var c;
  const g = Tt({ modalTitle: "Cart.GiftOptions.modal.title", defaultTitle: "Cart.GiftOptions.modal.defaultTitle", modalWrappingText: "Cart.GiftOptions.modal.wrappingText", modalWrappingSubText: "Cart.GiftOptions.modal.wrappingSubText", modalConfirmButton: "Cart.GiftOptions.modal.modalConfirmButton", modalCancelButton: "Cart.GiftOptions.modal.modalCancelButton", ariaLabelWrapping: "Cart.GiftOptions.modal.ariaLabelWrapping" }), [y, E] = F();
  if (ct(() => {
    const w = i.find((h) => h.selected) ?? i[0];
    E(w);
  }, [i]), !l || !i.length) return null;
  const d = r ? `${g.modalTitle} ${r}` : g.defaultTitle;
  return v(aa, { "data-testid": `gift-option-modal-${e}`, className: "cart-gift-options-view__modal", size: "medium", title: v(_t, { children: [t("h2", { children: d }), y && ((c = y == null ? void 0 : y.price) == null ? void 0 : c.value) > 0 ? t(K, { amount: y.price.value, currency: y.price.currency, weight: "normal" }) : null] }), centered: !0, onClose: u, children: [v("div", { className: "cart-gift-options-view__modal-content", children: [t("span", { className: "cart-gift-options-view__modal-text", children: g.modalWrappingText }), t(ia, { emptyGridContent: t(_t, {}), maxColumns: 6, columnWidth: "100px", className: "cart-gift-options-view__modal-grid", children: i.map((w) => t(Aa, { groupAriaLabel: g.ariaLabelWrapping, selected: (y == null ? void 0 : y.uid) === (w == null ? void 0 : w.uid), onValue: () => {
    E(w);
  }, imageNode: o, name: "giftWrappingId", value: w.uid, src: w.image.url, alt: w.design, label: w.design, "data-testid": `gift-option-modal-image-${w.uid}`, className: "cart-gift-options-view__modal-grid-item" }, w.uid)) }), t("span", { className: "cart-gift-options-view__modal-sub-text", children: y == null ? void 0 : y.design })] }), t(kt, { "data-testid": "gift-option-modal-confirm-button", type: "button", onClick: () => {
    m("giftWrappingId", y == null ? void 0 : y.uid, { isGiftWrappingSelected: !0 }), u();
  }, children: g.modalConfirmButton }), t(kt, { type: "button", variant: "secondary", onClick: u, "data-testid": "gift-option-modal-cancel-button", children: g.modalCancelButton })] });
}, ii = () => t(Ae, { children: t(Me, { variant: "row", size: "small", fullWidth: !0, lines: 1, multilineGap: "small" }) }), ri = (e, l, r = '[role="checkbox"], button, input') => {
  const i = Wt(null);
  return ct(() => {
    var o, u;
    if (e) return;
    const m = i.current;
    if (!m) return;
    i.current = null;
    const c = document.activeElement;
    c && c !== document.body || (m.isConnected ? m.focus() : (u = (o = l.current) == null ? void 0 : o.querySelector(r)) == null || u.focus());
  }, [e, l, r]), It(() => {
    i.current = document.activeElement;
  }, []);
}, ni = ({ className: e, view: l, item: r, giftOptions: i, disabled: o, cartData: u, giftWrappingConfig: m, setShowModal: c, onInputChange: g, areGiftOptionsVisible: y }) => {
  var E, d, w, h;
  const p = He(), _ = Tt({ customize: `Cart.GiftOptions.${l}.customize`, giftReceiptIncludedTitle: `Cart.GiftOptions.${l}.giftReceiptIncluded.title`, giftReceiptIncludedText: `Cart.GiftOptions.${l}.giftReceiptIncluded.subtitle`, printedCardIncludedTitle: `Cart.GiftOptions.${l}.printedCardIncluded.title`, printedCardIncludedText: `Cart.GiftOptions.${l}.printedCardIncluded.subtitle`, giftOptionsWrapTitle: `Cart.GiftOptions.${l}.giftOptionsWrap.title`, giftOptionsWrapText: `Cart.GiftOptions.${l}.giftOptionsWrap.subtitle`, requiredFieldError: "Cart.GiftOptions.formText.requiredFieldError" }), T = Wt(null), k = ri(o, T, '[role="checkbox"], button'), a = It((W) => {
    k(), g(W);
  }, [k, g]), S = r == null ? void 0 : r.productGiftWrapping, A = u == null ? void 0 : u.cartGiftWrapping, O = l === "product" ? S : A, M = O == null ? void 0 : O.find((W) => W.uid === i.giftWrappingId), b = (M == null ? void 0 : M.design) ?? "", D = r == null ? void 0 : r.giftWrappingPrice, Q = b ? `${_.giftOptionsWrapText} ${b}` : "", q = +(((d = (E = Ct.config) == null ? void 0 : E.printedCardPrice) == null ? void 0 : d.value) ?? 0) > 0 ? (w = Ct.config) == null ? void 0 : w.printedCardPrice : null;
  let Z = null;
  D != null && D.value ? Z = D : (h = M == null ? void 0 : M.price) != null && h.value && (Z = M.price);
  const j = (W) => W ? v("span", { children: [" (+", t(K, { amount: W.value, currency: W.currency, weight: "normal" }), ")"] }) : null;
  return v("div", { ref: T, className: H([e, [`${e}--hidden`, !y.isGiftOptionsVisible]]), children: [y.isGiftReceiptVisible ? t(ue, { disabled: o, className: "cart-gift-options-view__field-gift-receipt", children: t(Ve, { id: `giftReceiptIncluded-${p}`, disabled: o, name: "giftReceiptIncluded", checked: i.giftReceiptIncluded, placeholder: _.giftReceiptIncludedTitle, label: _.giftReceiptIncludedTitle, description: _.giftReceiptIncludedText, onChange: a }) }) : null, y.isPrintedCartVisible ? t(ue, { disabled: o, className: "cart-gift-options-view__field-printed-card", children: t(Ve, { id: `printedCardIncluded-${p}`, disabled: o, name: "printedCardIncluded", checked: i.printedCardIncluded, placeholder: _.printedCardIncludedTitle, label: v(_t, { children: [_.printedCardIncludedTitle, j(q)] }), description: _.printedCardIncludedText, onChange: a }) }) : null, y.isGiftWrappingVisible ? v(_t, { children: [t(ue, { disabled: o, className: "cart-gift-options-view__field-gift-wrap", children: t(Ve, { id: `giftOptionsWrap-${p}`, disabled: o, name: "isGiftWrappingSelected", checked: i.isGiftWrappingSelected, placeholder: _.giftOptionsWrapTitle, label: v(_t, { children: [_.giftOptionsWrapTitle, j(Z)] }), description: Q, onChange: a }) }), t(kt, { disabled: o || !m.length, type: "button", "data-testid": `gift-option-customize-${l}`, variant: "tertiary", onClick: () => c(!0), children: _.customize })] }) : null] });
}, oi = ({ view: e, giftOptions: l, disabled: r, errorMessage: i, onInputChange: o, onBlur: u, isGiftMessageVisible: m }) => {
  const c = He(), g = Tt({ formTitle: `Cart.GiftOptions.${e}.formContent.formTitle`, formTo: `Cart.GiftOptions.${e}.formContent.formTo`, formFrom: `Cart.GiftOptions.${e}.formContent.formFrom`, giftMessageTitle: `Cart.GiftOptions.${e}.formContent.giftMessageTitle`, formToPlaceholder: `Cart.GiftOptions.${e}.formContent.formToPlaceholder`, formFromPlaceholder: `Cart.GiftOptions.${e}.formContent.formFromPlaceholder`, formMessagePlaceholder: `Cart.GiftOptions.${e}.formContent.formMessagePlaceholder` });
  return m ? v(_t, { children: [t("span", { children: g.formTitle }), v("div", { children: [t("span", { children: g.formTo }), t(ue, { disabled: r, error: i.recipientName, children: t(ge, { id: `recipientName-${c}`, disabled: r, type: "text", name: "recipientName", value: l.recipientName, placeholder: g.formToPlaceholder, "aria-label": `${g.formTo} ${g.formToPlaceholder}`, onChange: o, onBlur: u }) })] }), v("div", { children: [t("span", { children: g.formFrom }), t(ue, { disabled: r, error: i.senderName, children: t(ge, { id: `senderName-${c}`, disabled: r, type: "text", name: "senderName", value: l.senderName, placeholder: g.formFromPlaceholder, "aria-label": `${g.formFrom} ${g.formFromPlaceholder}`, onChange: o, onBlur: u }) })] }), v("div", { children: [t("span", { children: g.giftMessageTitle }), t(ue, { disabled: r, children: t(Pa, { id: `message-${c}`, errorMessage: i.message, disabled: r, name: "message", value: l.message, label: g.formMessagePlaceholder, onChange: o, onBlur: u }) })] })] }) : null;
}, li = ({ view: e, giftOptions: l, giftWrappingConfig: r, readOnlyFormOrderView: i }) => {
  const o = Tt({ readOnlyProductTitle: "Cart.GiftOptions.product.readOnlyFormView.title", wrapping: "Cart.GiftOptions.product.readOnlyFormView.wrapping", recipient: "Cart.GiftOptions.product.readOnlyFormView.recipient", sender: "Cart.GiftOptions.product.readOnlyFormView.sender", message: "Cart.GiftOptions.product.readOnlyFormView.message", readOnlyOrderTitle: "Cart.GiftOptions.order.readOnlyFormView.title", readOnlyOrderGiftReceiptTitle: "Cart.GiftOptions.order.readOnlyFormView.giftReceipt", readOnlyOrderGiftReceiptText: "Cart.GiftOptions.order.readOnlyFormView.giftReceiptText", readOnlyOrderGiftPrintCardTitle: "Cart.GiftOptions.order.readOnlyFormView.printCard", readOnlyOrderGiftPrintCardText: "Cart.GiftOptions.order.readOnlyFormView.printCardText", readOnlyOrderGiftWrapTitle: "Cart.GiftOptions.order.readOnlyFormView.giftWrap", readOnlyOrderGiftWrapOptionsText: "Cart.GiftOptions.order.readOnlyFormView.giftWrapOptions", readOnlyOrderFormTitle: "Cart.GiftOptions.order.readOnlyFormView.formTitle", readOnlyOrderFormTo: "Cart.GiftOptions.order.readOnlyFormView.formTo", readOnlyOrderFormFrom: "Cart.GiftOptions.order.readOnlyFormView.formFrom", readOnlyOrderFormMessageTitle: "Cart.GiftOptions.order.readOnlyFormView.formMessageTitle" }), { recipientName: u, senderName: m, message: c, giftReceiptIncluded: g, printedCardIncluded: y, isGiftWrappingSelected: E } = l, d = r == null ? void 0 : r.find(({ uid: k }) => k === (l == null ? void 0 : l.giftWrappingId)), w = !!u || !!m || !!c, h = d == null ? void 0 : d.design, p = g || y || (d == null ? void 0 : d.selected), _ = [{ id: 1, title: o.wrapping, message: E ? h : "" }, { id: 2, title: o.recipient, message: u }, { id: 3, title: o.sender, message: m }, { id: 4, title: o.message, message: c }], T = _.every(({ message: k }) => !k);
  if (e === "product" && !T) return t(me, { "data-testid": "gift-options-product", iconClose: Ge, iconOpen: Ce, actionIconPosition: "right", children: t(pe, { title: o.readOnlyProductTitle, showIconLeft: !0, iconLeft: Ue, defaultOpen: !1, renderContentWhenClosed: !1, children: t("div", { children: _.filter((k) => k.message).map((k) => v("p", { children: [k.title, " ", k.message] }, k.id)) }) }) });
  if (e === "order" && (w || p)) {
    const k = v("div", { className: "cart-gift-options-readonly__header", children: [t(Lt, { source: Ue, size: "24" }), t("span", { children: o.readOnlyOrderTitle })] }), a = v(_t, { children: [g ? v("div", { className: "cart-gift-options-readonly__checkboxes cart-gift-options-readonly__checkboxes--gift-receipt", children: [t(Lt, { source: Le, size: "16" }), t("p", { children: o.readOnlyOrderGiftReceiptTitle }), t("p", { children: o.readOnlyOrderGiftReceiptText })] }) : null, y ? v("div", { className: "cart-gift-options-readonly__checkboxes cart-gift-options-readonly__checkboxes--print-card", children: [t(Lt, { source: Le, size: "16" }), t("p", { children: o.readOnlyOrderGiftPrintCardTitle }), t("p", { children: o.readOnlyOrderGiftPrintCardText })] }) : null, d != null && d.selected ? v("div", { className: "cart-gift-options-readonly__checkboxes cart-gift-options-readonly__checkboxes--gift-wrap", children: [t(Lt, { source: Le, size: "16" }), v("p", { children: [o.readOnlyOrderGiftWrapTitle, " (+", t(K, { amount: d.price.value, currency: d.price.currency, weight: "normal" }), ")"] }), t("p", { children: `${o.readOnlyOrderGiftWrapOptionsText} ${d == null ? void 0 : d.design}` })] }) : null] }), S = w ? v("div", { className: "cart-gift-options-readonly__form", children: [t("div", { children: o.readOnlyOrderFormTitle }), v("div", { children: [v("p", { children: [t("span", { children: o.readOnlyOrderFormTo }), t("span", { children: u })] }), v("p", { children: [t("span", { children: o.readOnlyOrderFormFrom }), t("span", { children: m })] })] }), v("div", { children: [t("p", { children: o.readOnlyOrderFormMessageTitle }), t("p", { children: c })] })] }) : null;
    return v(ra, { variant: i, children: [k, a, S] });
  }
  return null;
}, ci = ({ item: e, view: l, loading: r, giftOptions: i, showModal: o, isEditable: u, errorsField: m, updateLoading: c, cartData: g, fieldsDisabled: y, isGiftOptionsApplied: E, giftWrappingConfig: d, readOnlyFormOrderView: w, isGiftMessageVisible: h, areGiftOptionsVisible: p, imageSwatchImageNode: _, onBlur: T, setShowModal: k, updateGiftOptions: a, onInputChange: S, handleFormMouseLeave: A }) => {
  const O = Tt({ accordionHeading: `Cart.GiftOptions.${l}.accordionHeading`, accordionAriaLabel: "Cart.GiftOptions.accordionAriaLabel", giftOptionsApplied: "Cart.GiftOptions.giftOptionsApplied" }), M = e && "name" in e ? ne(e.name) : void 0, b = M ? O.accordionAriaLabel.replace("{title}", O.accordionHeading).replace("{product}", M) : O.accordionHeading, D = It((Q) => t(me, { "data-testid": "gift-options-product", iconClose: Ge, iconOpen: Ce, actionIconPosition: "right", children: t(pe, { title: v("div", { className: "cart-gift-options-view__icon--success", children: [t("span", { children: O.accordionHeading }), E ? t(Lt, { source: Le, size: "16", role: "img", "aria-label": O.giftOptionsApplied }) : null] }), ariaLabelTitle: b, showIconLeft: !0, iconLeft: Ue, defaultOpen: E || Q, renderContentWhenClosed: !1, children: v(_t, { children: [t(ni, { className: "cart-gift-options-view__top", view: l, item: e, giftOptions: i, disabled: y, onInputChange: S, cartData: g, giftWrappingConfig: d, setShowModal: k, areGiftOptionsVisible: p }), t("form", { className: "cart-gift-options-view__footer", onMouseLeave: A, children: t(oi, { view: l, giftOptions: i, disabled: y, errorMessage: m, onInputChange: S, onBlur: T, isGiftMessageVisible: h }) })] }) }) }), [l, e, g, O, b, m, i, y, d, p, E, h, T, k, S, A]);
  return !p.isGiftOptionsVisible && !h ? null : v("div", { id: "cart-gift-options-view", className: H(["cart-gift-options-view", `cart-gift-options-view--${l}`, ["cart-gift-options-view--loading", c]]), children: [c ? t(Qe, { className: "cart-gift-options-view__spinner" }) : null, r ? t(ii, {}) : v(_t, { children: [u ? null : t("div", { className: "cart-gift-options-view--readonly", children: t(li, { view: l, giftOptions: i, giftWrappingConfig: d, readOnlyFormOrderView: w }) }), o ? t(ai, { view: l, productName: e && "name" in e ? e == null ? void 0 : e.name : "", showModal: o, giftWrappingConfig: d, setShowModal: () => k(!1), updateGiftOptions: a, imageSwatchImageNode: _ }) : null, l === "product" && u ? D(!1) : null, l === "order" && u ? t(ra, { variant: "secondary", children: D(!0) }) : null] })] });
}, ze = ({ entries: e, className: l, ...r }) => {
  const i = Tt({ itemLabel: "Cart.CartSummaryTable.item", priceLabel: "Cart.CartSummaryTable.price", qtyLabel: "Cart.CartSummaryTable.qty", subtotalLabel: "Cart.CartSummaryTable.subtotal", mobilePriceLabel: "Cart.CartSummaryTable.mobilePrice", mobileQtyLabel: "Cart.CartSummaryTable.mobileQty", mobileSubtotalLabel: "Cart.CartSummaryTable.mobileSubtotal" });
  return v("div", { ...r, className: H(["cart-cart-summary-table", l]), children: [v("div", { className: "cart-cart-summary-table__header", children: [t("div", { className: "cart-cart-summary-table__header-item", children: i.itemLabel }), t("div", { className: "cart-cart-summary-table__header-price", children: i.priceLabel }), t("div", { className: "cart-cart-summary-table__header-qty", children: i.qtyLabel }), t("div", { className: "cart-cart-summary-table__header-subtotal", children: i.subtotalLabel })] }), t("div", { className: "cart-cart-summary-table__body", children: e.map((o) => o.undoBanner ? t("div", { className: "cart-cart-summary-table__undo-banner", children: t(tt, { node: o.undoBanner }) }, o.uid) : v("div", { className: H(["cart-cart-summary-table__row", ["cart-cart-summary-table__row--updating", o.updating], ["cart-cart-summary-table__row--error", o.hasError]]), children: [t("div", { className: "cart-cart-summary-table__cell-item", children: t(tt, { node: o.item }) }), v("div", { className: "cart-cart-summary-table__cell-price", children: [t("span", { className: "cart-cart-summary-table__mobile-label", children: i.mobilePriceLabel }), t(tt, { node: o.price })] }), v("div", { className: "cart-cart-summary-table__cell-qty", children: [t("span", { className: "cart-cart-summary-table__mobile-label", children: i.mobileQtyLabel }), t(tt, { node: o.quantity })] }), v("div", { className: "cart-cart-summary-table__cell-subtotal", children: [t("span", { className: "cart-cart-summary-table__mobile-label", children: i.mobileSubtotalLabel }), t(tt, { node: o.subtotal })] }), t("div", { className: "cart-cart-summary-table__item-footer", children: t(tt, { className: "cart-cart-summary-table__item-actions", node: o.actions }) })] }, o.uid)) })] });
}, si = () => t(Ae, { className: "cart-free-gift-selection__loader", children: t(Me, { variant: "row", size: "small", fullWidth: !0, lines: 1, multilineGap: "small" }) });
function de(e) {
  if (e == null || typeof e != "object") return null;
  const l = e;
  return l.type && l.type !== "cart" ? null : l;
}
function _e(e, l) {
  return `${e}|${l}`;
}
function Ee(e) {
  return e.position ?? 0;
}
function di(e, l) {
  var r;
  return (r = e.configurableOptions) != null && r.length ? e.configurableOptions.map((i) => l[i.attributeUid]).filter(Boolean) : [];
}
function ui(e) {
  var l;
  return (l = e.configurableOptions) != null && l.length ? e.configurableOptions.reduce((r, i) => {
    var o, u;
    const m = (u = (o = i.values) == null ? void 0 : o[0]) == null ? void 0 : u.uid;
    return m && (r[i.attributeUid] = m), r;
  }, {}) : {};
}
function mi(e) {
  var l;
  return (l = e.bundleItems) != null && l.length ? e.bundleItems.reduce((r, i) => {
    const o = i.values.find((u) => u.isDefault) ?? i.values[0];
    return o != null && o.uid && (r[i.uid] = o.uid), r;
  }, {}) : {};
}
function pi(e) {
  return { ...ui(e), ...mi(e) };
}
function gi(e, l) {
  var r;
  return (r = e.bundleItems) != null && r.length ? [...e.bundleItems].sort((i, o) => Ee(i) - Ee(o)).filter((i) => i.values.length > 0).map((i) => l[i.uid]).filter(Boolean) : [];
}
function fi(e) {
  var l, r;
  return !!((l = e.configurableOptions) != null && l.length || (r = e.bundleItems) != null && r.length);
}
function vi(e) {
  return JSON.stringify(e.map((l) => ({ ruleId: l.ruleId, skus: l.availableSkus, products: l.products.map((r) => r.sku) })));
}
const De = ({ showTrigger: e = !0, cartData: l, ...r }) => {
  var i, o;
  const u = He(), m = Tt({ title: "Cart.FreeGiftSelection.title", empty: "Cart.FreeGiftSelection.empty", error: "Cart.FreeGiftSelection.error", ariaModal: "Cart.FreeGiftSelection.ariaModal", openTrigger: "Cart.FreeGiftSelection.openTrigger", openTriggerHint: "Cart.FreeGiftSelection.openTriggerHint", addedMessagePrefix: "Cart.FreeGiftSelection.addedMessagePrefix", chooseOption: "Cart.FreeGiftSelection.chooseOption", configureRequired: "Cart.FreeGiftSelection.configureRequired", ruleLabelFallback: "Cart.FreeGiftSelection.ruleLabelFallback", selectProduct: "Cart.FreeGiftSelection.selectProduct", addToCart: "Cart.FreeGiftSelection.addToCart" }), [c, g] = F(null), [y, E] = F(!1), [d, w] = F(null), [h, p] = F(null), [_, T] = F(null), [k, a] = F({}), S = Wt(null), A = Wt(!1), O = Wt(null), M = Wt(null), b = oe(() => (c == null ? void 0 : c.availableFreeGifts) ?? [], [c == null ? void 0 : c.availableFreeGifts]), D = oe(() => b.filter((N) => {
    var G;
    return (G = N.products) == null ? void 0 : G.length;
  }), [b]), Q = oe(() => vi(b), [b]);
  ct(() => {
    if (l !== void 0) {
      g(l);
      return;
    }
    const N = [yt.on("cart/data", (G) => g(de(G)), { eager: !0 }), yt.on("cart/updated", (G) => g(de(G)), { eager: !0 }), yt.on("cart/initialized", (G) => g(de(G)), { eager: !0 }), yt.on("checkout/initialized", (G) => g(de(G)), { eager: !0 }), yt.on("checkout/updated", (G) => g(de(G)), { eager: !0 })];
    return () => {
      N.forEach((G) => G == null ? void 0 : G.off());
    };
  }, [l]), ct(() => {
    c != null && c.hasAvailableFreeGifts || (A.current = !1, E(!1), p(null));
  }, [c == null ? void 0 : c.hasAvailableFreeGifts, c == null ? void 0 : c.id]);
  const q = Wt(!1);
  ct(() => {
    var N;
    if (!(c != null && c.id) || !(c != null && c.hasAvailableFreeGifts) || (N = c.availableFreeGifts) != null && N.length || q.current) return;
    const G = c.id;
    q.current = !0, Da().then((at) => {
      g((P) => P && P.id === G ? { ...P, availableFreeGifts: at } : P);
    }).catch(() => {
      p("error");
    }).finally(() => {
      q.current = !1;
    });
  }, [c == null ? void 0 : c.id, c == null ? void 0 : c.hasAvailableFreeGifts, c == null ? void 0 : c.availableFreeGifts]), ct(() => {
    _ && (b.some((N) => N.products.some((G) => _e(N.ruleId, G.sku) === _)) || T(null));
  }, [b, Q, _]);
  const Z = It((N, G, at, P) => {
    const f = _e(N, G);
    a((z) => ({ ...z, [f]: { ...z[f] ?? {}, [at]: P } }));
  }, []), j = It((N) => {
    A.current = !0, p(N != null && N.suppressEmptyError || D.length ? null : "empty"), T(null), E(!0);
  }, [D.length]), W = It(() => {
    E(!1), T(null);
  }, []);
  O.current = j, M.current = W, ct(() => {
    const N = (at) => {
      var P;
      if (A.current) return;
      const f = de(at), z = f;
      if (!((f == null ? void 0 : f.hasAvailableFreeGifts) ?? (z == null ? void 0 : z.has_available_free_gifts))) {
        A.current = !1;
        return;
      }
      (P = O.current) == null || P.call(O, { suppressEmptyError: !0 });
    }, G = [yt.on("checkout/initialized", N, { eager: !0 }), yt.on("checkout/updated", N, { eager: !0 })];
    return () => {
      G.forEach((at) => at == null ? void 0 : at.off());
    };
  }, []), ct(() => {
    y && h === "empty" && D.length && p(null);
  }, [y, h, D.length]);
  const X = It((N, G) => {
    const at = _e(N.ruleId, G.sku);
    p(null), T(at), a((P) => {
      if (P[at] && Object.keys(P[at]).length) return P;
      const f = pi(G);
      return Object.keys(f).length ? { ...P, [at]: f } : P;
    });
  }, []), mt = It(async (N, G) => {
    var at, P, f;
    if (!(c != null && c.id)) return;
    const z = _e(N.ruleId, G.sku);
    w(z), p(null);
    try {
      const U = k[z] ?? {};
      let st;
      if ((at = G.configurableOptions) != null && at.length) {
        if (st = di(G, U), st.length !== G.configurableOptions.length) {
          p("configureRequired");
          return;
        }
      } else if ((P = G.bundleItems) != null && P.length) {
        st = gi(G, U);
        const ht = [...G.bundleItems].sort((bt, Gt) => Ee(bt) - Ee(Gt)).filter((bt) => bt.values.length > 0);
        if (!st.length || st.length !== ht.length) {
          p("configureRequired");
          return;
        }
      }
      await Wa({ ruleId: N.ruleId, sku: G.sku, quantity: N.giftQty, ...st != null && st.length ? { selectedOptions: st } : {} }), (f = M.current) == null || f.call(M);
    } catch (U) {
      const st = U instanceof Error ? U.message : String(U);
      p(st || "error");
    } finally {
      w(null);
    }
  }, [c == null ? void 0 : c.id, k]), et = !!(c != null && c.hasAvailableFreeGifts && (i = c == null ? void 0 : c.availableFreeGifts) != null && i.length), J = ((o = c == null ? void 0 : c.items) == null ? void 0 : o.filter((N) => N.isFreeGift)) ?? [], L = J.length > 0, Ot = J.map((N) => N.name).join(", "), B = h === "empty" ? m.empty : h === "configureRequired" ? m.configureRequired : h === "error" ? m.error : h ?? null;
  return Sa(() => {
    var N;
    !y || !B || (N = S.current) == null || N.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
  }, [y, B]), y ? v(aa, { ...r, "data-testid": "free-gift-selection-modal", "aria-label": m.ariaModal, className: "cart-free-gift-selection__modal", size: "medium", title: t("h2", { children: m.title }), centered: !0, onClose: W, children: [d ? t(Qe, {}) : null, B ? t("div", { ref: S, className: "cart-free-gift-selection__error-anchor", "data-testid": "free-gift-selection-error-alert", children: t(xe, { type: "error", variant: "primary", heading: B }) }) : null, t("div", { className: "cart-free-gift-selection__rules", children: D.map((N) => {
    const G = `free-gift-rule-heading-${N.ruleId}`, at = N.ruleLabel && String(N.ruleLabel).trim() !== "" ? String(N.ruleLabel).trim() : `${m.ruleLabelFallback} (#${N.ruleId})`;
    return v("section", { className: "cart-free-gift-selection__rule", children: [t("div", { className: "cart-free-gift-selection__rule-header", children: t("h3", { id: G, className: "cart-free-gift-selection__rule-title", children: at }) }), t(ia, { emptyGridContent: t(_t, {}), maxColumns: 3, columnWidth: "minmax(220px, 1fr)", className: "cart-free-gift-selection__grid", role: "group", "aria-labelledby": G, children: N.products.map((P) => {
      var f, z, U;
      const st = _e(N.ruleId, P.sku), ht = fi(P), bt = _ === st, Gt = d === st, ft = d !== null, At = (f = P.thumbnail) != null && f.url ? t(Pe, { src: P.thumbnail.url, alt: P.thumbnail.label ?? P.name, width: 200, height: 200, loading: "lazy" }) : t("div", { className: "cart-free-gift-selection__image-placeholder", "aria-hidden": !0 }), Bt = ht && bt ? v("div", { className: "cart-free-gift-selection__config-wrap", children: [(z = P.configurableOptions) == null ? void 0 : z.map((V) => {
        var lt;
        return v("select", { className: "cart-free-gift-selection__config-select", "aria-label": V.label, value: ((lt = k[st]) == null ? void 0 : lt[V.attributeUid]) ?? "", onChange: (Y) => Z(N.ruleId, P.sku, V.attributeUid, Y.target.value), children: [t("option", { value: "", children: m.chooseOption }), V.values.map((Y) => t("option", { value: Y.uid, children: Y.label }, Y.uid))] }, V.uid ?? V.attributeUid);
      }), (U = P.bundleItems) == null ? void 0 : U.map((V) => {
        var lt;
        return v("div", { className: "cart-free-gift-selection__bundle-slot", children: [V.title ? t("span", { className: "cart-free-gift-selection__bundle-slot-title", children: V.title }) : null, v("select", { className: "cart-free-gift-selection__config-select", "aria-label": V.title || m.chooseOption, value: ((lt = k[st]) == null ? void 0 : lt[V.uid]) ?? "", onChange: (Y) => Z(N.ruleId, P.sku, V.uid, Y.target.value), children: [t("option", { value: "", children: m.chooseOption }), V.values.map((Y) => t("option", { value: Y.uid, children: Y.label }, Y.uid))] })] }, V.uid);
      })] }) : void 0, C = ht ? bt ? t(kt, { type: "button", variant: "primary", disabled: ft, "aria-busy": Gt, "data-testid": `free-gift-add-${N.ruleId}-${P.sku}`, onClick: () => void mt(N, P), children: m.addToCart }) : t(kt, { type: "button", variant: "secondary", disabled: ft, "data-testid": `free-gift-expand-${N.ruleId}-${P.sku}`, onClick: () => X(N, P), children: m.selectProduct }) : t(kt, { type: "button", variant: "primary", disabled: ft, "aria-busy": Gt, "data-testid": `free-gift-add-${N.ruleId}-${P.sku}`, onClick: () => void mt(N, P), children: m.addToCart });
      return t("div", { className: "cart-free-gift-selection__card-wrap", children: t(Ga, { initialized: !0, className: H(["cart-free-gift-selection__card", ["cart-free-gift-selection__card--selected", ht && bt]]), image: At, titleNode: t("span", { children: P.name }), sku: t("span", { children: P.sku }), swatches: Bt, actionButton: C }) }, P.sku);
    }) })] }, N.ruleId);
  }) })] }) : v("div", { ...r, "data-testid": "free-gift-selection-root", children: [c ? null : t("div", { className: "cart-free-gift-selection__loading", "aria-live": "polite", children: t(si, {}) }), c && L ? t("p", { className: "cart-free-gift-selection__added-message", "aria-live": "polite", children: m.addedMessagePrefix.replace("{names}", Ot) }) : null, e && c && et ? v("div", { className: "cart-free-gift-selection__trigger", children: [t("p", { id: u, className: "cart-free-gift-selection__trigger-hint", children: m.openTriggerHint }), t(kt, { type: "button", variant: "secondary", "data-testid": "free-gift-selection-open", "aria-describedby": u, onClick: j, children: m.openTrigger })] }) : null] });
};
De.displayName = "FreeGiftSelection";
const yi = ({ className: e, productTitle: l, sku: r, image: i, configurations: o, alert: u, warning: m, ...c }) => v("div", { ...c, className: H(["cart-cart-summary-table__item", e]), children: [i && t(tt, { className: "cart-cart-summary-table__item-image-wrapper", node: i }), v("div", { className: "cart-cart-summary-table__item-details", children: [l && t(tt, { className: "cart-cart-summary-table__item-name", node: l }), r && t(tt, { className: "cart-cart-summary-table__sku", node: r }), u && t(tt, { className: "cart-cart-summary-table__item-quantity-alert-text", node: u }), m && t(tt, { className: "cart-cart-summary-table__item-quantity-warning-text", node: m }), o && t(tt, { className: "cart-cart-summary-table__item-configurations", node: o })] })] });
/*! Copyright 2026 Adobe
All Rights Reserved. */
const hi = () => {
  const [e, l] = F(!1), [r, i] = F([]), [o, u] = F("US"), [m, c] = F(""), [g, y] = F(""), [E, d] = F([]), [w, h] = F(!1), [p, _] = F(), [T, k] = F(), [a, S] = F(""), [A, O] = F(!1), M = () => {
    u("US"), c(""), y(""), _(null), k(null), S(""), O(!1);
  }, b = async (Q) => {
    const { shippingCountry: q, shippingState: Z = "", shippingZip: j = "" } = Q, W = { countryCode: q, postcode: j, region: { region: Z } };
    return l(!0), Ba(W).then((X) => (X && (_({ amount: X.amount.value, currency: X.amount.currency, priceIncludingtax: { amount: X.price_incl_tax.value, currency: X.price_incl_tax.currency }, priceExcludingtax: { amount: X.price_excl_tax.value, currency: X.price_excl_tax.currency } }), k({ carrier_code: X.carrier_code, method_code: X.method_code }), u(q), c(Z), y(j), S(Z || j || q), O(!0)), u(q), c(Z), y(j), S(Z || j || q), X)).finally(() => {
      l(!1);
    });
  }, D = (Q) => {
    Q.preventDefault(), c(""), y("");
    const q = Q.target.value;
    u(q);
  };
  return ct(() => {
    $a().then((Q) => {
      let q = "US";
      const Z = Q.map((j) => (j.isDefaultCountry && (q = j.id), { text: j.label, value: j.id }));
      i(Z), u(q);
    });
  }, []), ct(() => {
    h(!0), Va(o).then((Q) => {
      const q = Q.map((Z) => ({ text: Z.name, value: Z.code }));
      d(q);
    }).finally(() => {
      h(!1);
    });
  }, [o, h]), { loading: e, regionsLoading: w, estimatedDestinationText: a, countries: r, selectedCountry: o, selectedRegion: m, selectedZip: g, regions: E, estimatedShippingPrice: p, estimatedShippingMethod: T, shippingEstimated: A, handleEstimateShipping: b, handleCountrySelected: D, resetValues: M, setPriceSummaryLoading: l };
}, _i = ({ showDefaultEstimatedShippingCost: e }) => {
  var l;
  const [r, i] = F(!1), { loading: o, countries: u, regions: m, selectedCountry: c, estimatedDestinationText: g, estimatedShippingPrice: y, handleCountrySelected: E, handleEstimateShipping: d, regionsLoading: w, selectedRegion: h, selectedZip: p, shippingEstimated: _, resetValues: T } = hi(), k = It((A) => {
    d(A).then(() => {
      Ke(A);
    });
  }, [d]);
  ct(() => {
    const A = yt.on("cart/data", (O) => {
      var M, b, D;
      i((O == null ? void 0 : O.isVirtual) || !1);
      const Q = (b = (M = O == null ? void 0 : O.addresses) == null ? void 0 : M.shipping) == null ? void 0 : b[0];
      if (e && !Q && d({ shippingCountry: ((D = Ct.config) == null ? void 0 : D.defaultCountry) ?? "" }), !Q) return;
      const { countryCode: q, regionCode: Z, zipCode: j } = Q;
      k({ shippingCountry: q, shippingState: Z, shippingZip: j });
    }, { eager: !0 });
    return () => {
      A == null || A.off();
    };
  }, []), ct(() => {
    const A = yt.on("cart/updated", () => {
      _ && d({ shippingCountry: c, shippingState: h, shippingZip: p });
    });
    return () => {
      A == null || A.off();
    };
  }, [_, c, h, p, d]), ct(() => {
    const A = yt.on("cart/reset", () => {
      T(), Ke(null);
    });
    return () => {
      A == null || A.off();
    };
  }, [T]), ct(() => {
    const A = yt.on("cart/merged", () => {
      _ && k({ shippingCountry: c, shippingState: h, shippingZip: p });
    });
    return () => {
      A == null || A.off();
    };
  }, [_, c, h, p, k]);
  const a = Tt({ applyButton: "Cart.PriceSummary.estimatedShippingForm.apply.label", applyButtonAriaLabel: "Cart.PriceSummary.estimatedShippingForm.apply.ariaLabel", countryField: "Cart.PriceSummary.estimatedShippingForm.country.placeholder", freeShipping: "Cart.PriceSummary.freeShipping", stateField: "Cart.PriceSummary.estimatedShippingForm.state.placeholder", taxToBeDetermined: "Cart.PriceSummary.taxToBeDetermined", zipField: "Cart.PriceSummary.estimatedShippingForm.zip.placeholder" });
  if (r) return null;
  const S = (l = Ct.config) == null ? void 0 : l.shoppingCartDisplaySetting;
  return t(Xa, { loading: o, taxIncluded: (S == null ? void 0 : S.shipping) === "INCLUDING_TAX", taxExcluded: (S == null ? void 0 : S.shipping) === "INCLUDING_EXCLUDING_TAX", price: (y == null ? void 0 : y.amount) == 0 ? t("span", { "data-testId": "free-shipping", children: a.freeShipping }) : (S == null ? void 0 : S.shipping) === "INCLUDING_TAX" && y ? t(K, { "data-testid": "shipping", ...y.priceIncludingtax }) : y ? t(K, { ...y }) : t("span", { children: a.taxToBeDetermined }), estimated: !0, priceExcludingTax: y != null && y.priceExcludingtax ? t(K, { "data-testid": "shipping-excluding-tax", ...y.priceExcludingtax }) : t("span", { children: a.taxToBeDetermined }), countryField: t(Xe, { autoComplete: "country-name", name: "shippingCountry", placeholder: a.countryField, value: c, variant: "primary", options: u, handleSelect: E, "data-testid": "estimate-shipping-country-selector" }), stateField: m.length > 0 ? t(Xe, { autoComplete: "address-level1", name: "shippingState", placeholder: a.stateField, variant: "primary", options: m, value: h, "data-testid": "estimate-shipping-state-selector", disabled: w }) : t(ge, { "aria-label": a.stateField, autoComplete: "address-level1", name: "shippingState", placeholder: a.stateField, variant: "primary", value: h, disabled: w, "data-testid": "estimate-shipping-state-input", maxLength: 50 }), zipField: t(ge, { "aria-label": a.zipField, autoComplete: "postal-code", name: "shippingZip", placeholder: a.zipField, floatingLabel: a.zipField, variant: "primary", "data-testid": "estimate-shipping-zip-input", value: p, maxLength: 12 }), estimateButton: t(kt, { variant: "secondary", "data-testid": "estimate-shipping-apply-button", "aria-label": a.applyButtonAriaLabel, children: a.applyButton }), destinationText: g || a.taxToBeDetermined, onEstimate: k });
};
_i.displayName = "EstimateShipping";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const bi = 1e3, je = Na(({ initialData: e = null, hideHeading: l, hideFooter: r, headingLevel: i = 1, itemTitleHeadingLevel: o, routeProduct: u, routeEmptyCartCTA: m, routeCart: c, onItemUpdate: g, onItemRemove: y, maxItems: E, slots: d, attributesToHide: w = [], enableRemoveItem: h, enableUpdateItemQuantity: p, onItemsErrorsChange: _, accordion: T = !1, variant: k = "primary", isLoading: a, showMaxItems: S, showDiscount: A, showSavings: O, quantityType: M, dropdownOptions: b, undo: D = !1, confirmBeforeDelete: Q = !1, includeOutOfStockItems: q = !1, __testRecentlyRemovedItems: Z, ...j }, W) => {
  var X, mt;
  const [et, J] = F(!e), [L, Ot] = F(e), [B, N] = F(/* @__PURE__ */ new Set()), [G, at] = F(/* @__PURE__ */ new Map()), [P, f] = F(/* @__PURE__ */ new Set()), [z, U] = F(Z || []), [st, ht] = F(""), bt = Wt(void 0);
  ct(() => {
  }, [Z, z]);
  const Gt = typeof p == "object" ? p.removeOnZero ?? !1 : !1, ft = (X = Ct.config) == null ? void 0 : X.shoppingCartDisplaySetting, [At, Bt] = F(S ? !0 : !E && !S), C = Tt({ file: "Cart.CartItem.file", files: "Cart.CartItem.files", heading: "Cart.Cart.heading", loadingLabel: "Cart.Cart.loadingLabel", message: "Cart.CartItem.message", recipient: "Cart.CartItem.recipient", regularPrice: "Cart.CartItem.regularPrice", discountedPrice: "Cart.CartItem.discountedPrice", sender: "Cart.CartItem.sender", lowInventory: "Cart.CartItem.lowInventory", insufficientQuantity: "Cart.CartItem.insufficientQuantity", insufficientQuantityGeneral: "Cart.CartItem.insufficientQuantityGeneral", outOfStockHeading: "Cart.OutOfStockMessage.heading", outOfStockDescription: "Cart.OutOfStockMessage.message", outOfStockAlert: "Cart.OutOfStockMessage.alert", removeAction: "Cart.OutOfStockMessage.action", notAvailableMessage: "Cart.CartItem.notAvailableMessage", viewMore: "Cart.Cart.viewMore", viewAll: "Cart.Cart.viewAll", discountPercent: "Cart.CartItem.discountPercentage", savingsAmount: "Cart.CartItem.savingsAmount", itemBeingRemoved: "Cart.CartItem.itemBeingRemoved", itemRemoved: "Cart.CartItem.itemRemoved", itemRemovedDescription: "Cart.CartItem.itemRemovedDescription", undoAction: "Cart.CartItem.undoAction", dismissAction: "Cart.CartItem.dismissAction", confirmDeleteHeading: "Cart.CartItem.confirmDeleteHeading", confirmAction: "Cart.CartItem.confirmAction", cancelAction: "Cart.CartItem.cancelAction", remove: "Dropin.CartItem.remove.label", removeDefault: "Dropin.CartItem.removeDefault.label", quantity: "Dropin.CartItem.quantity.label" }), V = (n, s) => {
    N((x) => (s ? x.add(n) : x.delete(n), new Set(x)));
  }, lt = (n, s) => {
    at((x) => (s ? x.set(n, s) : x.delete(n), new Map(x)));
  }, Y = (n) => {
    Q ? f((s) => new Set(s).add(n.uid)) : gt(n, 0, !0);
  };
  function wt(n) {
    const s = ce(), x = s == null ? void 0 : s.items.find((R) => R.uid === n);
    x && U((R) => {
      const ot = s.items.findIndex((vt) => vt.uid === n);
      return ot !== -1 && !R.some((vt) => vt.item.uid === n) ? (yt.emit("cart/product/removed", { item: x, index: ot }), [...R, { item: x, index: ot, error: void 0, beingRemoved: !0 }]) : R;
    });
  }
  const gt = (n, s, x = !1) => {
    if (V(n.uid, !0), at(/* @__PURE__ */ new Map()), h && s === 0 && (Gt || x)) wt(n.uid), fe([{ uid: n.uid, quantity: s }]).then(() => {
      y == null || y({ item: n });
    }).finally(() => {
      V(n.uid, !1), U((R) => R.map((ot) => ot.item.uid === n.uid ? { ...ot, beingRemoved: !1 } : ot));
    }).catch((R) => {
      console.warn(R);
    });
    else {
      if (s === 0 && !Gt) {
        V(n.uid, !1);
        return;
      }
      p && fe([{ uid: n.uid, quantity: s }]).then(() => {
        g == null || g({ item: n });
      }).finally(() => {
        V(n.uid, !1);
      }).catch((R) => {
        lt(n.uid, R.message);
      });
    }
  }, pt = (n) => {
    U((s) => s.filter((x) => x.item.uid !== n));
  }, xt = It(() => {
    Bt((n) => !n);
  }, []);
  ct(() => {
    const n = yt.on("cart/data", (s) => {
      Ot(s), J(!!a), a && ht("");
    }, { eager: !0 });
    return () => {
      n == null || n.off();
    };
  }, [a]), ct(() => {
    var n;
    const s = L == null ? void 0 : L.totalQuantity;
    if (bt.current === void 0) {
      bt.current = s;
      return;
    }
    if (s !== bt.current && !et) {
      const x = (n = C.heading) == null ? void 0 : n.replace("({count})", s ? `(${s})` : "");
      ht(x ?? ""), bt.current = s;
      const R = setTimeout(() => ht(""), bi);
      return () => clearTimeout(R);
    }
  }, [L == null ? void 0 : L.totalQuantity, et]), ct(() => {
    D || U([]);
  }, [D]), ct(() => {
    _ && _(G);
  }, [G, _]);
  const jt = (n, s) => {
    if (w.includes("image")) return;
    const x = { loading: s < 4 ? "eager" : "lazy", src: n.image.src, alt: n.image.alt, width: "300", height: "300", params: { width: 300 } }, R = t(Pe, { "data-testid": "cart-list-item-image", ...x });
    return t(it, { name: "Thumbnail", slot: d == null ? void 0 : d.Thumbnail, context: { item: n, defaultImageProps: x }, children: u ? t("a", { href: u(n), children: R }) : R });
  }, Xt = (n) => {
    if (w.includes("name")) return;
    const s = ne(n.name), x = n.selectedOptions ? Object.values(n.selectedOptions).join(", ") : "", R = x ? `${s}, ${x}` : s, ot = u ? t("a", { href: u(n), "aria-label": R, children: s }) : s;
    if (o) {
      const vt = `h${o}`;
      return t(vt, { className: "cart-cart-summary-list__item-title", "data-testid": "cart-list-item-title", children: ot });
    }
    return t("span", { className: "cart-cart-summary-list__item-title", "data-testid": "cart-list-item-title", children: ot });
  }, Kt = (n) => {
    if (w.includes("configurations")) return;
    const s = { ...n.bundleOptions, ...n.selectedOptions, ...n.customizableOptions, ...n.recipient ? { [C.recipient]: n.recipient } : null, ...n.recipientEmail && n.recipient ? { [C.recipient]: `${n.recipient} (${n.recipientEmail})` } : null, ...n.sender ? { [C.sender]: n.sender } : null, ...n.senderEmail && n.sender ? { [C.sender]: `${n.sender} (${n.senderEmail})` } : {}, ...n.message ? { [C.message]: n.message } : null, ...n.links && n.links.count ? n.links.count > 1 ? { [C.files.replace("{count}", n.links.count.toString())]: n.links.result } : { [C.file.replace("{count}", n.links.count.toString())]: n.links.result } : null };
    if (Object.keys(s).length !== 0) return s;
  }, Yt = (n) => {
    var s, x, R, ot;
    return (ft == null ? void 0 : ft.price) === "INCLUDING_TAX" ? n.discounted ? { amount: n.regularPrice.value, currency: n.regularPrice.currency, style: { font: "inherit" }, "data-testid": "including-tax-item-price", "aria-label": C.regularPrice } : { amount: (s = n.taxedPrice) == null ? void 0 : s.value, currency: (x = n.taxedPrice) == null ? void 0 : x.currency, style: { font: "inherit" }, "data-testid": "including-tax-item-price", "aria-label": C.regularPrice } : { amount: (R = n.regularPrice) == null ? void 0 : R.value, currency: (ot = n.regularPrice) == null ? void 0 : ot.currency, style: { font: "inherit" }, "data-testid": "regular-item-price", "aria-label": C.regularPrice };
  }, zt = (n) => {
    var s, x;
    return { amount: (s = n.savingsAmount) == null ? void 0 : s.value, currency: (x = n.savingsAmount) == null ? void 0 : x.currency, style: { font: "inherit" }, "data-testid": "item-savings-amount" };
  }, Jt = (n) => (ft == null ? void 0 : ft.price) === "INCLUDING_EXCLUDING_TAX" ? t(K, { amount: n.rowTotal.value, currency: n.rowTotal.currency, "data-testid": "excluding-tax-total", "aria-label": C.regularPrice }) : void 0, te = (n) => {
    var s, x, R, ot, vt, nt, St, Nt, qt, Ft;
    const ut = { "aria-label": C.regularPrice };
    if (n.isFreeGift) {
      const he = ua(n), Ta = ["INCLUDING_TAX", "INCLUDING_EXCLUDING_TAX"].includes(ft == null ? void 0 : ft.price);
      if (ut["data-testid"] = Ta ? "including-tax-item-total" : "regular-item-total", he.value === 0) return ut.amount = 0, ut.currency = he.currency, ut.variant = "default", { totalProps: ut, discountProps: null };
      ut.amount = he.value, ut.currency = he.currency, ut.variant = "strikethrough";
      const ka = { amount: 0, currency: he.currency, sale: !0, "aria-label": C.discountedPrice, "data-testid": "discount-total" };
      return { totalProps: ut, discountProps: ka };
    }
    const Pt = n.discounted ? {} : null;
    return ["INCLUDING_TAX", "INCLUDING_EXCLUDING_TAX"].includes(ft == null ? void 0 : ft.price) ? (ut.amount = (s = n.rowTotalIncludingTax) == null ? void 0 : s.value, ut.currency = (x = n.rowTotalIncludingTax) == null ? void 0 : x.currency, ut.variant = n.discounted ? "strikethrough" : "default", ut["data-testid"] = "including-tax-item-total", Pt && (ut.amount = (R = n.total) == null ? void 0 : R.value, ut.currency = (ot = n.total) == null ? void 0 : ot.currency, Pt.amount = (vt = n.rowTotalIncludingTax) == null ? void 0 : vt.value, Pt.currency = (nt = n.rowTotalIncludingTax) == null ? void 0 : nt.currency, Pt.sale = !0, Pt["aria-label"] = C.discountedPrice, Pt["data-testid"] = "discount-total")) : (ut.amount = (St = n.total) == null ? void 0 : St.value, ut.currency = (Nt = n.total) == null ? void 0 : Nt.currency, ut.variant = n.discounted ? "strikethrough" : "default", ut["data-testid"] = "regular-item-total", Pt && (Pt.amount = (qt = n.discountedTotal) == null ? void 0 : qt.value, Pt.currency = (Ft = n.discountedTotal) == null ? void 0 : Ft.currency, Pt.sale = !0, Pt["aria-label"] = C.regularPrice, Pt["data-testid"] = "discount-total")), { totalProps: ut, discountProps: Pt };
  }, Ut = (n) => {
    var s, x, R;
    if (w.includes("warning")) return;
    const ot = G.get(n.uid), vt = (s = G.get(n.uid)) == null ? void 0 : s.includes("The requested qty is not available"), nt = B.has(n.uid), St = n.insufficientQuantity && n.stockLevel ? n.stockLevel === "noNumber" ? C.insufficientQuantityGeneral : C.insufficientQuantity.replace("{inventory}", (x = n.stockLevel) == null ? void 0 : x.toString()).replace("{count}", n.quantity.toString()) : "", Nt = n.lowInventory && n.onlyXLeftInStock && C.lowInventory.replace("{count}", (R = n.onlyXLeftInStock) == null ? void 0 : R.toString()), qt = ma(n), Ft = !n.outOfStock && ot && vt ? C.notAvailableMessage : ot, ut = !n.outOfStock || w.includes("alert"), Pt = ut ? St || Nt || qt || n.notAvailableMessage : void 0;
    return !nt && (ot || Pt || ut && (n.insufficientQuantity || n.lowInventory)) ? v("span", { "data-testid": "item-warning", children: [t(Lt, { source: ya, size: "16" }), Ft || Pt] }) : void 0;
  }, Rt = (n) => w != null && w.includes("alert") ? void 0 : !B.has(n.uid) && n.outOfStock ? v("span", { "data-testid": "item-alert", children: [t(Lt, { source: Re, size: "16" }), C.outOfStockAlert] }) : void 0, Ht = (n) => t(it, { name: "ProductAttributes", slot: d == null ? void 0 : d.ProductAttributes, context: { item: n } }), I = (n) => {
    if (!w.includes("sku")) return t("span", { "data-testid": "cart-list-item-sku", children: n.sku });
  }, ee = (n) => t(it, { name: "Footer", slot: d == null ? void 0 : d.Footer, context: { item: n, handleItemsLoading: V, handleItemsError: lt, onItemUpdate: g } }), ae = (n) => t(it, { name: "RowTotalFooter", slot: d == null ? void 0 : d.RowTotalFooter, context: { item: n } }), Mt = (n) => {
    var s;
    if (h) return t(it, { name: "ItemRemoveAction", slot: d == null ? void 0 : d.ItemRemoveAction, context: { item: n, enableRemoveItem: h, handleItemQuantityUpdate: gt, handleItemsError: lt, handleItemsLoading: V, onItemUpdate: g, itemsLoading: B }, children: t(kt, { "data-testid": "cart-item-remove-button", className: H(["dropin-cart-item__remove"]), variant: "tertiary", onClick: () => Y(n), disabled: B.has(n.uid), icon: t(Lt, { "data-testid": "cart-item-remove-icon", source: va, size: "24", stroke: "2", viewBox: "0 0 24 24", "aria-label": ((s = C.remove) == null ? void 0 : s.replace("{product}", ne(n.name))) || C.removeDefault }) }) });
  }, Et = (n) => {
    if (!w.includes("quantity") && p) return t(it, { name: "ItemQuantity", slot: d == null ? void 0 : d.ItemQuantity, context: { item: n, enableUpdateItemQuantity: p, handleItemQuantityUpdate: gt, itemsLoading: B, handleItemsError: lt, handleItemsLoading: V, onItemUpdate: g }, children: t(Fa, { value: n.quantity, min: Gt ? 0 : 1, onValue: (s) => gt(n, Number(s)), name: "quantity", disabled: B.has(n.uid) || !!n.isFreeGift, "aria-label": C.quantity }) });
  }, Qt = (n) => L != null && L.totalQuantity ? L.items.filter(n).map((s, x) => {
    var R;
    const { totalProps: ot, discountProps: vt } = te(s), nt = h && !B.has(s.uid) ? () => gt(s, 0) : void 0, St = t(Ma, { updating: B == null ? void 0 : B.has(s.uid), loading: et, "data-testid": `cart-list-item-entry-${s.uid}`, image: jt(s, x), title: t(it, { name: "ItemTitle", slot: d == null ? void 0 : d.ItemTitle, context: { item: s }, children: Xt(s) }), sku: w.includes("sku") ? void 0 : t(it, { name: "ItemSku", slot: d == null ? void 0 : d.ItemSku, context: { item: s }, children: I(s) }), price: w.includes("price") ? void 0 : t(it, { name: "ItemPrice", slot: d == null ? void 0 : d.ItemPrice, context: { item: s }, slotTag: "span", children: s.isFreeGift ? (() => {
      const Nt = da(s);
      return t(K, { amount: Nt.value, currency: Nt.currency, style: { font: "inherit" }, "data-testid": "free-gift-unit-price" });
    })() : t(K, { ...Yt(s) }) }), quantity: w.includes("quantity") ? void 0 : s.quantity, quantityContent: Et(s), total: v(_t, { children: [w.includes("total") ? void 0 : t(it, { name: "ItemTotal", slot: d == null ? void 0 : d.ItemTotal, context: { item: s }, children: t(K, { ...ot }) }), w.includes("totalDiscount") ? void 0 : vt && t(it, { name: "ItemTotal", slot: d == null ? void 0 : d.ItemTotal, context: { item: s }, children: t(K, { ...vt }) })] }), attributes: Ht(s), configurations: Kt(s), totalExcludingTax: w.includes("totalExcludingTax") ? void 0 : Jt(s), taxIncluded: (ft == null ? void 0 : ft.price) === "INCLUDING_TAX", taxExcluded: !w.includes("totalExcludingTax") && (ft == null ? void 0 : ft.price) === "INCLUDING_EXCLUDING_TAX", warning: Ut(s), alert: Rt(s), quantityType: M, dropdownOptions: b, onQuantity: p && !B.has(s.uid) ? (Nt) => {
      gt(s, Nt);
    } : void 0, onRemove: nt, discount: A && s.discounted && s.discountPercentage ? t("div", { "data-testid": "item-discount-percent", children: C.discountPercent.replace("{discount}", ((R = s.discountPercentage) == null ? void 0 : R.toString()) ?? "") }) : void 0, savings: O && s.discounted && s.savingsAmount ? v("div", { children: [t("span", { children: t(K, { ...zt(s) }) }), " ", C.savingsAmount] }) : void 0, rowTotalFooter: ae(s), footer: ee(s), removeContent: Mt(s) }, s.uid);
    return t(it, { name: "CartItem", slot: d == null ? void 0 : d.CartItem, context: { item: s, index: x, enableUpdateItemQuantity: p, enableRemoveItem: h, itemsLoading: B, loading: et, attributesToHide: w, cartTaxesConfig: ft, quantityType: M, dropdownOptions: b, showDiscount: A, showSavings: O, dictionary: C, getImage: jt, getTitle: Xt, getSku: I, getPriceProps: Yt, getTotalPriceProps: te, getProductAttributes: Ht, getConfiguration: Kt, getTotalExcludingTax: Jt, getWarning: Ut, getAlert: Rt, getRowTotalFooter: ae, getFooter: ee, getSavingsAmount: zt }, children: St }, s.uid);
  }) : null, rt = `h${i}`, ve = t(it, { name: "Heading", slot: d == null ? void 0 : d.Heading, context: { count: L == null ? void 0 : L.totalQuantity }, children: t(rt, { "data-testid": "default-cart-heading", className: "cart-cart-summary-list__heading-text", children: C.heading.replace("({count})", L != null && L.totalQuantity ? `(${L == null ? void 0 : L.totalQuantity.toString()})` : "") }) }), We = ve.props.children.props.children, $t = () => {
    const n = L == null ? void 0 : L.items.filter((s) => s.outOfStock);
    n == null || n.forEach((s) => {
      gt(s, 0, !0);
    });
  }, we = Qt((n) => n.outOfStock || n.insufficientQuantity || !1), ye = L != null && L.hasOutOfStockItems ? t(xe, { "data-testid": "cart-out-of-stock-message", icon: t(Lt, { source: Re, size: "16" }), itemList: t(Be, { className: "cart-cart-summary-list__out-of-stock-items", "data-testid": "out-of-stock-cart-items", "aria-hidden": q || void 0, children: we }), type: "warning", heading: C.outOfStockHeading, description: C.outOfStockDescription, variant: "primary", actionButtonPosition: "bottom", additionalActions: L != null && L.hasFullyOutOfStockItems && h ? [{ label: C.removeAction, onClick: $t }] : void 0 }) : void 0, Zt = Qt(q ? () => !0 : (n) => !n.outOfStock && !n.insufficientQuantity), Ie = At ? Math.max(E || 5, 5) : Math.min((L == null ? void 0 : L.totalQuantity) || 5, 5), Te = (L == null ? void 0 : L.totalQuantity) > Ie, se = Te && !At && Ie != E, le = L != null && L.totalQuantity && Zt ? t(it, { name: "Footer", slot: d == null ? void 0 : d.CartSummaryFooter, context: { displayMaxItems: At, routeCart: c }, "data-testid": "cart-cart-summary-footer-slot", className: "cart-cart-summary-footer", children: Te ? se ? t(kt, { className: "cart-cart-summary-list-footer__action", onClick: xt, "data-testid": "view-more-items-button", variant: "tertiary", children: C.viewMore }) : c && t(kt, { className: "cart-cart-summary-list-footer__action", href: c(), variant: "tertiary", "data-testid": "view-cart-or-less-items-button", children: C.viewAll }) : c && t(kt, { className: "cart-cart-summary-list-footer__action", href: c(), variant: "tertiary", "data-testid": "view-cart-button", children: C.viewAll }) }) : null, dt = L && (L.hasAvailableFreeGifts || (mt = L.items) != null && mt.some((n) => n.isFreeGift)) ? t("div", { className: "cart-cart-summary-list__free-gift-footer", children: t(De, { cartData: L }) }) : null, ke = le || dt ? v(_t, { children: [le, dt] }) : null, Se = () => {
    var n;
    if (!(L != null && L.items)) return null;
    const s = [], x = L.items, R = d == null ? void 0 : d.UndoBanner, ot = At ? Math.max(E || (L == null ? void 0 : L.totalQuantity), 5) : Math.min(E ?? 5, 5);
    for (let vt = 0; vt <= ot; vt++) if (D && z.filter((nt) => nt.index === vt).forEach(({ item: nt, error: St, beingRemoved: Nt }) => {
      var qt, Ft;
      const ut = t(xe, { role: "alert", type: St ? "error" : "info", heading: Nt ? (qt = C.itemBeingRemoved) == null ? void 0 : qt.replace("{product}", ne(nt.name)) : (Ft = C.itemRemoved) == null ? void 0 : Ft.replace("{product}", ne(nt.name)), description: St || C.itemRemovedDescription, variant: "primary", actionButtonPosition: "bottom", additionalActions: Nt ? [] : [{ label: C.undoAction, onClick: () => Vt(nt.uid), "aria-label": `${C.undoAction} remove ${ne(nt.name)}` }, { label: C.dismissAction, onClick: () => pt(nt.uid), "aria-label": `${C.dismissAction} undo for ${ne(nt.name)}` }] }, `undo-banner-${nt.uid}`);
      s.push(R ? t(it, { name: "UndoBanner", slot: R, context: { item: nt, loading: et, error: St, onUndo: () => Vt(nt.uid), onDismiss: () => pt(nt.uid) }, className: "cart-summary-list__banner cart-summary-list__banner--undo", children: ut }, `undo-banner-${nt.uid}`) : t("div", { className: "cart-summary-list__banner cart-summary-list__banner--undo", children: ut }, `undo-banner-${nt.uid}`));
    }), vt < ot && vt < x.length) {
      const nt = x[vt];
      if (Q && P.has(nt.uid)) {
        const St = () => {
          f((Ft) => {
            const ut = new Set(Ft);
            return ut.delete(nt.uid), ut;
          }), gt(nt, 0, !0);
        }, Nt = () => {
          f((Ft) => {
            const ut = new Set(Ft);
            return ut.delete(nt.uid), ut;
          });
        }, qt = t(xe, { type: "warning", heading: (n = C.confirmDeleteHeading) == null ? void 0 : n.replace("{product}", ne(nt.name)), variant: "primary", actionButtonPosition: "bottom", additionalActions: [{ label: C.confirmAction, onClick: St }, { label: C.cancelAction, onClick: Nt }] }, `confirm-delete-banner-${nt.uid}`);
        s.push(t(it, { name: "ConfirmDeleteBanner", slot: d == null ? void 0 : d.ConfirmDeleteBanner, context: { item: nt, loading: B.has(nt.uid), onConfirm: St, onCancel: Nt }, className: "cart-summary-list__banner cart-summary-list__banner--confirm-delete", children: qt }, `confirm-delete-banner-${nt.uid}`));
      }
      s.push((Zt == null ? void 0 : Zt[vt]) || null);
    }
    return t(Be, { "data-testid": "cart-list", children: s });
  }, Vt = It(async (n) => {
    U((x) => x.map((R) => R.item.uid === n ? { ...R, loading: !0, error: void 0 } : R));
    const s = z.find((x) => x.item.uid === n);
    if (s) try {
      await oa([{ sku: s.item.sku, parentSku: s.item.topLevelSku, quantity: s.item.quantity, optionsUIDs: ca(s.item), enteredOptions: la(s.item) }]), U((x) => x.filter((R) => R.item.uid !== n));
    } catch (x) {
      U((R) => R.map((ot) => ot.item.uid === n ? { ...ot, error: (x == null ? void 0 : x.message) || "Failed to restore item." } : ot));
    }
  }, [z]);
  Oa(W, () => ({ handleUndo: Vt }), [Vt]);
  const re = t(_t, { children: D && z.length > 0 ? Se() : t(it, { name: "EmptyCart", slot: d == null ? void 0 : d.EmptyCart, context: {}, children: t(Ze, { "data-testid": "empty-cart", ctaLinkURL: m == null ? void 0 : m() }) }) }), $e = t(Be, { "data-testid": "cart-list", children: Zt == null ? void 0 : Zt.slice(0, At ? Math.max(E || (L == null ? void 0 : L.totalQuantity), 5) : Math.min(E ?? 5, 5)) }), Ne = L != null && L.totalQuantity || D && z.length > 0 ? (D || Q) && (z.length > 0 || P.size > 0) ? Se() : $e : null, Oe = t(Fe, { message: et ? C.loadingLabel : st });
  return T ? v(me, { "data-testid": "cart-summary-list-accordion", className: H(["cart-cart-summary-list-accordion", `cart-cart-summary-list__background--${k}`]), iconOpen: Za, iconClose: Ce, children: [Oe, t(pe, { title: We, "data-testid": "cart-summary-list-accordion__section", open: !0, renderContentWhenClosed: !0, children: t(ta, { ...j, "aria-expanded": !0, className: H(["cart-cart-summary-list-accordion__list", ["cart-cart-summary-list--include-out-of-stock", q]]), loading: et, footer: r ? void 0 : ke || (c ? le : void 0), emptyCart: re, products: Ne, outOfStockMessage: ye, variant: k }) })] }) : t(ta, { ...j, className: H([["cart-cart-summary-list--include-out-of-stock", q]]), heading: l ? void 0 : ve, footer: r ? void 0 : ke || (c ? le : void 0), loading: et, emptyCart: re, products: Ne, outOfStockMessage: ye, variant: k, children: Oe });
});
je.getInitialData = async function() {
  return ce();
};
je.displayName = "CartSummaryList";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const xi = 100, Ci = 1e3, _a = ({ initialData: e = null, hideFooter: l = !0, slots: r, routeProduct: i, routeCart: o, routeCheckout: u, routeEmptyCartCTA: m, showDiscount: c, showSavings: g, enableItemRemoval: y = !0, enableQuantityUpdate: E = !1, hideHeading: d = !1, undo: w = !1, confirmBeforeDelete: h = !1, ...p }) => {
  var _, T, k;
  const [a, S] = F(e), [A, O] = F(""), M = Wt(void 0), b = (_ = Ct.config) == null ? void 0 : _.shoppingCartDisplaySetting;
  ct(() => {
    const B = yt.on("cart/data", (N) => {
      S(N);
    }, { eager: !0 });
    return () => {
      B == null || B.off();
    };
  }, []);
  const D = Tt({ cartLink: "Cart.MiniCart.cartLink", checkoutLink: "Cart.MiniCart.checkoutLink", cartUpdated: "Cart.MiniCart.cartUpdated" });
  ct(() => {
    var B;
    const N = a == null ? void 0 : a.totalQuantity;
    if (M.current === void 0) {
      M.current = N;
      return;
    }
    if (N !== M.current) {
      const G = ((B = D.cartUpdated) == null ? void 0 : B.replace("{count}", String(N ?? 0))) ?? "";
      O(G), M.current = N;
      const at = setTimeout(() => O(""), Ci);
      return () => clearTimeout(at);
    }
  }, [a == null ? void 0 : a.totalQuantity]);
  const Q = (B, N) => fe([{ uid: B, quantity: N }]), q = (B) => Q(B, 0), Z = a == null ? void 0 : a.hasOutOfStockItems, j = a != null && a.totalQuantity && u ? u() : void 0, W = Wt(u);
  W.current = u;
  const X = It(() => {
    a && !Z && (sa(a, Ct.locale), setTimeout(() => {
      var B;
      const N = (B = W.current) == null ? void 0 : B.call(W);
      N && (window.location.href = N);
    }, xi));
  }, [a, Z]), mt = { data: a, isDisabled: !!Z, checkoutUrl: j, handleCheckout: X }, et = t(it, { name: "ProductList", slot: r == null ? void 0 : r.ProductList, context: { itemQuantityUpdateHandler: Q, itemRemoveHandler: q, totalQuantity: a == null ? void 0 : a.totalQuantity }, children: t(je, { "data-testid": "default-cart-summary-list", routeProduct: i, routeEmptyCartCTA: m, initialData: a, maxItems: (T = Ct.config) == null ? void 0 : T.miniCartMaxItemsDisplay, showMaxItems: !!((k = Ct.config) != null && k.miniCartMaxItemsDisplay), hideHeading: d || !(a != null && a.totalQuantity), headingLevel: 2, itemTitleHeadingLevel: 3, hideFooter: l, enableRemoveItem: y, enableUpdateItemQuantity: E, showDiscount: c, showSavings: g, undo: w, confirmBeforeDelete: h, slots: { Thumbnail: r == null ? void 0 : r.Thumbnail, Heading: r == null ? void 0 : r.Heading, EmptyCart: r == null ? void 0 : r.EmptyCart, Footer: r == null ? void 0 : r.Footer, RowTotalFooter: r == null ? void 0 : r.RowTotalFooter, ProductAttributes: r == null ? void 0 : r.ProductAttributes, CartSummaryFooter: r == null ? void 0 : r.CartSummaryFooter, CartItem: r == null ? void 0 : r.CartItem, UndoBanner: r == null ? void 0 : r.UndoBanner, ConfirmDeleteBanner: r == null ? void 0 : r.ConfirmDeleteBanner, ItemTitle: r == null ? void 0 : r.ItemTitle, ItemPrice: r == null ? void 0 : r.ItemPrice, ItemQuantity: r == null ? void 0 : r.ItemQuantity, ItemTotal: r == null ? void 0 : r.ItemTotal, ItemSku: r == null ? void 0 : r.ItemSku, ItemRemoveAction: r == null ? void 0 : r.ItemRemoveAction } }) }), J = (B) => t(it, { name: "ProductListFooter", slot: r == null ? void 0 : r.ProductListFooter, context: { data: B } }), L = (B) => t(it, { name: "PreCheckoutSection", slot: r == null ? void 0 : r.PreCheckoutSection, context: { data: B } }), Ot = () => (b == null ? void 0 : b.subtotal) === "INCLUDING_TAX" || (b == null ? void 0 : b.subtotal) === "INCLUDING_EXCLUDING_TAX" ? { amount: a == null ? void 0 : a.subtotal.includingTax.value, currency: a == null ? void 0 : a.subtotal.includingTax.currency, "data-testid": "subtotal-including-tax", style: { font: "inherit" } } : { amount: a == null ? void 0 : a.subtotal.excludingTax.value, currency: a == null ? void 0 : a.subtotal.excludingTax.currency, "data-testid": "subtotal-excluding-tax", style: { font: "inherit" } };
  return t(Ka, { ...p, productListFooter: J(a), subtotal: a != null && a.totalQuantity ? (a == null ? void 0 : a.subtotal) && t(K, { ...Ot() }) : void 0, subtotalExcludingTaxes: a != null && a.totalQuantity ? (a == null ? void 0 : a.subtotal) && ((b == null ? void 0 : b.subtotal) === "INCLUDING_EXCLUDING_TAX" ? t(K, { amount: a == null ? void 0 : a.subtotal.excludingTax.value, currency: a == null ? void 0 : a.subtotal.excludingTax.currency, "data-testid": "subtotal-including-excluding-tax", style: { font: "inherit" } }) : void 0) : void 0, preCheckoutSection: L(a), ctas: a != null && a.totalQuantity ? v("div", { children: [u && t(it, { name: "CheckoutAction", slot: r == null ? void 0 : r.CheckoutAction, context: mt, className: "cart-mini-cart__checkout-action", children: t(kt, { "data-testid": "route-checkout-button", variant: "primary", href: mt.isDisabled ? void 0 : mt.checkoutUrl, disabled: mt.isDisabled, "aria-disabled": mt.isDisabled, onClick: (B) => {
    B.preventDefault(), mt.handleCheckout();
  }, children: D.checkoutLink }) }), o && t(kt, { "data-testid": "route-cart-button", variant: "tertiary", href: o(), children: D.cartLink })] }) : void 0, products: et, liveRegion: t(Fe, { message: A }) });
};
_a.getInitialData = async function() {
  return ce();
};
_a.displayName = "MiniCart";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ba = ({ children: e, initialData: l = null, routeProduct: r, routeEmptyCartCTA: i, slots: o, ...u }) => {
  var m;
  const [c, g] = F(l);
  ct(() => {
    const d = yt.on("cart/data", (w) => {
      g(w);
    }, { eager: !0 });
    return () => {
      d == null || d.off();
    };
  }, []);
  const y = (d, w) => {
    const h = d.selectedOptions ? `${d.name}: ${Object.entries(d.selectedOptions).join("; ")}` : d.name, p = { loading: w < 4 ? "eager" : "lazy", src: d.image.src, alt: d.image.alt }, _ = t(Pe, { "data-testid": "cart-grid-item-image", "aria-label": h, width: "100%", ...p });
    return t("div", { className: "cart-cart-summary-grid__item-container", children: t(it, { name: "Thumbnail", slot: o == null ? void 0 : o.Thumbnail, context: { item: d, defaultImageProps: p }, children: r ? t("a", { href: r(d), children: _ }) : _ }) }, w);
  }, E = c && v(_t, { children: [c.items.map((d, w) => y(d, w)), c.hasAvailableFreeGifts || (m = c.items) != null && m.some((d) => d.isFreeGift) ? t("div", { className: "cart-cart-summary-grid__item-container", children: t(De, { cartData: c }) }) : null] });
  return t(Ya, { ...u, emptyCart: t(Ze, { ctaLinkURL: i ? i() : void 0 }), products: E });
};
ba.getInitialData = async function() {
  return ce();
};
ba.displayName = "CartSummaryGrid";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const wi = () => {
  const [e, l] = F(!1), [r, i] = F();
  return { handleEstimateTotals: (o, u) => {
    l(!0);
    const { shippingCountry: m, shippingState: c = "", shippingStateId: g, shippingZip: y = "" } = o, E = { countryCode: m, postcode: y, region: { region: c, id: g }, shipping_method: { carrier_code: (u == null ? void 0 : u.carrier_code) || "", method_code: (u == null ? void 0 : u.method_code) || "" } };
    za(E).then((d) => {
      var w, h, p, _, T, k, a, S, A, O, M, b, D, Q, q, Z, j, W, X, mt;
      d && i({ estimatedTaxTotal: { amount: (w = d.totalTax) == null ? void 0 : w.value, currency: (h = d.totalTax) == null ? void 0 : h.currency }, estimatedSubTotal: { excludingTax: { amount: (_ = (p = d.subtotal) == null ? void 0 : p.excludingTax) == null ? void 0 : _.value, currency: (k = (T = d.subtotal) == null ? void 0 : T.excludingTax) == null ? void 0 : k.currency }, includingTax: { amount: (S = (a = d.subtotal) == null ? void 0 : a.includingTax) == null ? void 0 : S.value, currency: (O = (A = d.subtotal) == null ? void 0 : A.includingTax) == null ? void 0 : O.currency }, includingDiscountOnly: { amount: (b = (M = d.subtotal) == null ? void 0 : M.includingDiscountOnly) == null ? void 0 : b.value, currency: (Q = (D = d.subtotal) == null ? void 0 : D.includingDiscountOnly) == null ? void 0 : Q.currency } }, estimatedGrandTotalPrice: { includingTax: { amount: (q = d.total) == null ? void 0 : q.includingTax.value, currency: (Z = d.total) == null ? void 0 : Z.includingTax.currency }, excludingTax: { amount: (j = d.total) == null ? void 0 : j.excludingTax.value, currency: (W = d.total) == null ? void 0 : W.excludingTax.currency } }, estimatedAppliedTaxes: { taxes: (X = d.appliedTaxes) == null ? void 0 : X.map((et) => {
        var J, L;
        return { label: et.label, amount: { value: (J = et.amount) == null ? void 0 : J.value, currency: (L = et.amount) == null ? void 0 : L.currency } };
      }) }, estimatedItems: { items: (mt = d.items) == null ? void 0 : mt.map((et) => {
        var J, L, Ot, B, N, G, at, P, f, z;
        return { uid: et.uid, price: { amount: (J = et.price) == null ? void 0 : J.value, currency: (L = et.price) == null ? void 0 : L.currency }, taxedPrice: { amount: (Ot = et.taxedPrice) == null ? void 0 : Ot.value, currency: (B = et.taxedPrice) == null ? void 0 : B.currency }, rowTotal: { amount: (N = et.rowTotal) == null ? void 0 : N.value, currency: (G = et.rowTotal) == null ? void 0 : G.currency }, rowTotalIncludingTax: { amount: (at = et.rowTotalIncludingTax) == null ? void 0 : at.value, currency: (P = et.rowTotalIncludingTax) == null ? void 0 : P.currency }, regularPrice: { amount: (f = et.regularPrice) == null ? void 0 : f.value, currency: (z = et.regularPrice) == null ? void 0 : z.currency } };
      }) } });
    }).finally(() => {
      l(!1);
    });
  }, estimatedTotals: r, setEstimatedTotals: i, loading: e };
}, Ii = 100, xa = ({ children: e, initialData: l = null, routeCheckout: r, slots: i, errors: o, showTotalSaved: u, enableCoupons: m, enableGiftCards: c, updateLineItems: g = (E) => E, ...y }) => {
  var E, d, w, h, p, _, T, k, a, S, A, O, M, b, D, Q, q, Z, j, W, X, mt, et, J, L, Ot, B, N, G, at, P, f, z, U, st, ht, bt, Gt, ft, At, Bt, C, V, lt, Y, wt, gt, pt, xt, jt, Xt, Kt, Yt, zt, Jt, te, Ut, Rt, Ht;
  const [I, ee] = F(l), [ae, Mt] = F(!1), Et = I == null ? void 0 : I.isVirtual;
  m = m ?? !0, c = c ?? !0;
  const { handleEstimateTotals: Qt, estimatedTotals: rt, setEstimatedTotals: ve, loading: We } = wi(), $t = (E = Ct.config) == null ? void 0 : E.shoppingCartDisplaySetting, we = ($t == null ? void 0 : $t.subtotal) === "INCLUDING_TAX", ye = ($t == null ? void 0 : $t.subtotal) === "INCLUDING_EXCLUDING_TAX", Zt = $t == null ? void 0 : $t.zeroTax, Ie = () => (I == null ? void 0 : I.appliedGiftCards.reduce((s, x) => s + x.appliedBalance.value, 0)) ?? 0, Te = (s) => s != null && s.code ? v(_t, { children: [v("span", { className: "cart-order-summary__coupon__code", children: [t(Lt, { source: fa, size: "16" }), t("span", { children: s == null ? void 0 : s.code })] }), v("span", { className: "cart-order-summary__caption", children: [t(ie, { id: "Cart.PriceSummary.giftCard.appliedGiftCards.remainingBalance" }), t(K, { className: "cart-order-summary__caption", weight: "normal", size: "small", amount: s.giftCardBalance.value, currency: s.giftCardBalance.currency })] })] }, s.code) : null, se = (d = Ct.config) == null ? void 0 : d.cartGiftWrapping, le = (w = Ct.config) == null ? void 0 : w.cartPrintedCard, dt = I == null ? void 0 : I.totalGiftOptions;
  ct(() => {
    const s = yt.on("cart/data", (x) => {
      var R, ot, vt;
      ee(x);
      const nt = (R = x == null ? void 0 : x.addresses) == null ? void 0 : R.shipping, St = x == null ? void 0 : x.isVirtual;
      (nt || St) && ve(null), rt == null && ve({ estimatedTaxTotal: { amount: (ot = x == null ? void 0 : x.totalTax) == null ? void 0 : ot.value, currency: (vt = x == null ? void 0 : x.totalTax) == null ? void 0 : vt.currency } });
    }, { eager: !0 });
    return () => {
      s == null || s.off();
    };
  }, []), ct(() => {
    Mt(o);
  }, [o]), ct(() => {
    const s = yt.on("shipping/estimate", (x) => {
      var R, ot, vt, nt, St, Nt;
      const qt = { shippingCountry: (R = x == null ? void 0 : x.address) == null ? void 0 : R.countryCode, shippingState: (ot = x == null ? void 0 : x.address) == null ? void 0 : ot.region, shippingStateId: (vt = x == null ? void 0 : x.address) == null ? void 0 : vt.regionId, shippingZip: (nt = x == null ? void 0 : x.address) == null ? void 0 : nt.postCode }, Ft = { carrier_code: ((St = x == null ? void 0 : x.shippingMethod) == null ? void 0 : St.carrierCode) || "", method_code: ((Nt = x == null ? void 0 : x.shippingMethod) == null ? void 0 : Nt.methodCode) || "" };
      Qt(qt, Ft);
    });
    return () => {
      s == null || s.off();
    };
  }, [Qt]);
  const [ke, Se] = F(!1);
  ct(() => {
    const s = yt.on("checkout/initialized", (x) => {
      !x || (x == null ? void 0 : x.type) === "quote" || Se(!0);
    });
    return () => {
      s == null || s.off();
    };
  }, []);
  const Vt = Tt({ checkout: "Cart.PriceSummary.checkout", free: "Cart.PriceSummary.total.free", orderSummary: "Cart.PriceSummary.orderSummary", taxToBeDetermined: "Cart.PriceSummary.taxToBeDetermined" }), re = (I == null ? void 0 : I.hasOutOfStockItems) || ae, $e = It((s) => {
    !re && I && (s.preventDefault(), sa(I, Ct.locale), setTimeout(() => {
      const x = r == null ? void 0 : r({ cartId: I.id });
      x && (window.location.href = x);
    }, Ii));
  }, [re, I, r]), Ne = !Et && i != null && i.EstimateShipping ? t(it, { name: "EstimateShipping", slot: i.EstimateShipping }, "estimateShippingId") : void 0;
  if (!Object.keys(I ?? {}).length || (I == null ? void 0 : I.totalQuantity) === 0) return null;
  const Oe = m && i != null && i.Coupons ? t(it, { name: "Coupons", slot: i.Coupons }, "couponsId") : void 0, n = c && i != null && i.GiftCards ? t(it, { name: "GiftCards", slot: i.GiftCards }, "giftCardId") : void 0;
  return t(ti, { ...y, "data-testid": "cart-order-summary", heading: t("div", { children: Vt.orderSummary }), shipping: Ne, coupons: Oe, giftCards: n, loading: We, updateLineItems: g, appliedGiftCards: (h = I == null ? void 0 : I.appliedGiftCards) != null && h.length ? { label: t(ie, { id: "Cart.PriceSummary.giftCard.appliedGiftCards.label", plural: (p = I == null ? void 0 : I.appliedGiftCards) == null ? void 0 : p.length, fields: { count: (_ = I == null ? void 0 : I.appliedGiftCards) == null ? void 0 : _.length } }), price: t(K, { className: "cart-order-summary__price", amount: -Ie(), currency: (k = (T = I == null ? void 0 : I.appliedGiftCards) == null ? void 0 : T[0]) == null ? void 0 : k.appliedBalance.currency }), content: (a = I == null ? void 0 : I.appliedGiftCards) == null ? void 0 : a.map(Te).filter(Boolean) } : void 0, printedCard: { renderContent: !!((S = dt == null ? void 0 : dt.printedCard) != null && S.value), taxIncluded: le === "INCLUDING_TAX", taxInclAndExcl: le === "INCLUDING_EXCLUDING_TAX", priceExclTax: t(K, { "data-testid": "printed-card", amount: (A = dt == null ? void 0 : dt.printedCard) == null ? void 0 : A.value, currency: (O = dt == null ? void 0 : dt.printedCard) == null ? void 0 : O.currency }), priceInclTax: t(K, { amount: (M = dt == null ? void 0 : dt.printedCardInclTax) == null ? void 0 : M.value, currency: (b = dt == null ? void 0 : dt.printedCardInclTax) == null ? void 0 : b.currency }) }, itemsGiftWrapping: { renderContent: !!((D = dt == null ? void 0 : dt.giftWrappingForItems) != null && D.value), taxIncluded: se === "INCLUDING_TAX", taxInclAndExcl: se === "INCLUDING_EXCLUDING_TAX", priceExclTax: t(K, { amount: (Q = dt == null ? void 0 : dt.giftWrappingForItems) == null ? void 0 : Q.value, currency: (q = dt == null ? void 0 : dt.giftWrappingForItems) == null ? void 0 : q.currency }), priceInclTax: t(K, { amount: (Z = dt == null ? void 0 : dt.giftWrappingForItemsInclTax) == null ? void 0 : Z.value, currency: (j = dt == null ? void 0 : dt.giftWrappingForItemsInclTax) == null ? void 0 : j.currency }) }, orderGiftWrapping: { renderContent: !!((W = dt == null ? void 0 : dt.giftWrappingForOrder) != null && W.value), taxIncluded: se === "INCLUDING_TAX", taxInclAndExcl: se === "INCLUDING_EXCLUDING_TAX", priceExclTax: t(K, { amount: (X = dt == null ? void 0 : dt.giftWrappingForOrder) == null ? void 0 : X.value, currency: (mt = dt == null ? void 0 : dt.giftWrappingForOrder) == null ? void 0 : mt.currency }), priceInclTax: t(K, { amount: (et = dt == null ? void 0 : dt.giftWrappingForOrderInclTax) == null ? void 0 : et.value, currency: (J = dt == null ? void 0 : dt.giftWrappingForOrderInclTax) == null ? void 0 : J.currency }) }, subTotal: { taxIncluded: we && !Zt, taxExcluded: ye, zeroTaxSubtotal: Zt, priceExcludingTax: (L = rt == null ? void 0 : rt.estimatedSubTotal) != null && L.excludingTax ? t(K, { "data-testid": "subtotal", ...(Ot = rt == null ? void 0 : rt.estimatedSubTotal) == null ? void 0 : Ot.excludingTax }) : t(K, { "data-testid": "subtotal", amount: (N = (B = I == null ? void 0 : I.subtotal) == null ? void 0 : B.excludingTax) == null ? void 0 : N.value, currency: (at = (G = I == null ? void 0 : I.subtotal) == null ? void 0 : G.excludingTax) == null ? void 0 : at.currency }), price: !Zt && we || !Zt && ye ? (P = rt == null ? void 0 : rt.estimatedSubTotal) != null && P.includingTax ? t(K, { "data-testid": "subtotal", ...(f = rt == null ? void 0 : rt.estimatedSubTotal) == null ? void 0 : f.includingTax }) : t(K, { "data-testid": "subtotal", amount: (z = I == null ? void 0 : I.subtotal.includingTax) == null ? void 0 : z.value, currency: (U = I == null ? void 0 : I.subtotal.includingTax) == null ? void 0 : U.currency }) : t(K, { "data-testid": "subtotal", amount: (ht = (st = I == null ? void 0 : I.subtotal) == null ? void 0 : st.excludingTax) == null ? void 0 : ht.value, currency: (Gt = (bt = I == null ? void 0 : I.subtotal) == null ? void 0 : bt.excludingTax) == null ? void 0 : Gt.currency }) }, discounts: (ft = I == null ? void 0 : I.appliedDiscounts) == null ? void 0 : ft.map((s) => {
    var x;
    return { label: s.label, price: t(K, { "data-testid": "summary-discount-total", amount: -s.amount.value, currency: s.amount.currency, sale: !0 }), coupon: s != null && s.coupon ? v("span", { children: [t(Lt, { source: ga, size: "16" }), (x = s == null ? void 0 : s.coupon) == null ? void 0 : x.code] }) : void 0 };
  }), taxTotal: Et && !(I != null && I.appliedTaxes.length) && !ke || rt && rt.estimatedTaxTotal == null ? { price: t("span", { "data-testid": "tax-total-tbd", children: Vt.taxToBeDetermined }) } : { price: rt != null && rt.estimatedTaxTotal ? t(K, { "data-testid": "tax-total-estimated", ...rt == null ? void 0 : rt.estimatedTaxTotal }) : t(K, { "data-testid": "tax-total-actual", amount: (At = I == null ? void 0 : I.totalTax) == null ? void 0 : At.value, currency: (Bt = I == null ? void 0 : I.totalTax) == null ? void 0 : Bt.currency }), estimated: (!rt || !rt.estimatedTaxTotal) && !((C = I == null ? void 0 : I.addresses) != null && C.shipping) }, taxesApplied: Et ? void 0 : $t != null && $t.fullSummary ? (lt = ((V = rt == null ? void 0 : rt.estimatedAppliedTaxes) == null ? void 0 : V.taxes) || (I == null ? void 0 : I.appliedTaxes)) == null ? void 0 : lt.map((s) => ({ label: s.label, price: t(K, { "data-testid": "applied-taxes", amount: s.amount.value, currency: s.amount.currency }) })) : void 0, total: { price: rt != null && rt.estimatedGrandTotalPrice ? ((wt = (Y = rt == null ? void 0 : rt.estimatedGrandTotalPrice) == null ? void 0 : Y.includingTax) == null ? void 0 : wt.amount) === 0 ? t("span", { "data-testid": "total-including-tax", children: Vt.free }) : t(K, { "data-testid": "total-including-tax-estimated", ...(gt = rt == null ? void 0 : rt.estimatedGrandTotalPrice) == null ? void 0 : gt.includingTax }) : ((pt = I == null ? void 0 : I.total) == null ? void 0 : pt.includingTax.value) === 0 ? t("span", { "data-testid": "total-including-tax", children: Vt.free }) : t(K, { "data-testid": "total-including-tax-actual", amount: (xt = I == null ? void 0 : I.total) == null ? void 0 : xt.includingTax.value, currency: (jt = I == null ? void 0 : I.total) == null ? void 0 : jt.includingTax.currency }), estimated: (!rt || !!(rt != null && rt.estimatedTaxTotal)) && !((Xt = I == null ? void 0 : I.addresses) != null && Xt.shipping), priceWithoutTax: $t != null && $t.grandTotal ? rt != null && rt.estimatedAppliedTaxes ? ((Yt = (Kt = rt == null ? void 0 : rt.estimatedGrandTotalPrice) == null ? void 0 : Kt.excludingTax) == null ? void 0 : Yt.amount) === 0 ? t("span", { "data-testid": "total-excluding-tax", children: Vt.free }) : t(K, { "data-testid": "total-excluding-tax", ...(zt = rt == null ? void 0 : rt.estimatedGrandTotalPrice) == null ? void 0 : zt.excludingTax }) : ((Jt = I == null ? void 0 : I.total) == null ? void 0 : Jt.excludingTax.value) === 0 ? t("span", { "data-testid": "total-excluding-tax", children: Vt.free }) : t(K, { "data-testid": "total-excluding-tax", amount: (te = I == null ? void 0 : I.total) == null ? void 0 : te.excludingTax.value, currency: (Ut = I == null ? void 0 : I.total) == null ? void 0 : Ut.excludingTax.currency }) : void 0 }, primaryAction: r && t(kt, { "data-testid": "checkout-button", variant: "primary", disabled: re, "aria-disabled": re, href: re ? void 0 : r({ cartId: I.id }), onClick: $e, children: Vt.checkout }), totalSaved: u ? t(K, { amount: (Rt = I == null ? void 0 : I.discount) == null ? void 0 : Rt.value, currency: (Ht = I == null ? void 0 : I.total) == null ? void 0 : Ht.includingTax.currency }) : void 0 });
};
xa.getInitialData = async function() {
  return ce();
};
xa.displayName = "OrderSummary";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Ca = ({ routeCTA: e }) => t(Ze, { ctaLinkURL: e == null ? void 0 : e() });
Ca.displayName = "EmptyCart";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Ti = ({ children: e, ...l }) => {
  const [r, i] = F(/* @__PURE__ */ new Set()), [o, u] = F([]), [m, c] = F(/* @__PURE__ */ new Set()), g = Tt({ applyButton: "Cart.PriceSummary.coupon.applyAction", applyButtonAriaLabel: "Cart.PriceSummary.coupon.applyActionAriaLabel", placeholder: "Cart.PriceSummary.coupon.placeholder", ariaLabelRemove: "Cart.PriceSummary.coupon.ariaLabelRemove" }), y = async (h) => {
    const p = h.coupon, _ = new Set(r);
    _.add(p), c(/* @__PURE__ */ new Set());
    const T = Array.from(_);
    Ye(T, Je.REPLACE).then((k) => {
      if (k === null) throw new Error("Error adding coupon code");
      i(_);
    }).catch((k) => {
      console.warn(k), c(/* @__PURE__ */ new Set([k.message]));
    });
  }, E = (h) => {
    const p = new Set(r);
    p.delete(h), c(/* @__PURE__ */ new Set());
    const _ = Array.from(p);
    Ye(_, Je.REPLACE).then((T) => {
      if (T === null) throw new Error("Error removing coupon code");
      i(p);
    }).catch((T) => {
      console.warn(T), c(/* @__PURE__ */ new Set([T.message]));
    });
  };
  ct(() => {
    const h = yt.on("cart/data", (p) => {
      const _ = p == null ? void 0 : p.appliedCoupons;
      if (!_) {
        u([]), c(/* @__PURE__ */ new Set());
        return;
      }
      const T = _.map((k) => k.code);
      u(T), c(/* @__PURE__ */ new Set());
    }, { eager: !0 });
    return () => {
      h == null || h.off();
    };
  }, []), ct(() => {
    i(new Set(o));
  }, [o]), ct(() => {
    const h = yt.on("shipping/estimate", () => {
      c(/* @__PURE__ */ new Set());
    }, { eager: !0 });
    return () => {
      h == null || h.off();
    };
  }, []);
  const d = o.map((h, p) => v(na, { className: "coupon-code-form__applied-item", children: [t("span", { children: h }), t("button", { "aria-label": `${g.ariaLabelRemove} ${h}`, onClick: () => E(h), "data-testid": `remove-coupon-${p + 1}`, children: t(Lt, { source: pa, size: "16" }) })] }, h)), w = m.size > 0 ? t("div", { "data-testid": "coupon-code-error", role: "status", "aria-live": "polite", children: Array.from(m)[0] }) : void 0;
  return t(ha, { ...l, couponCodeField: t(ge, { "aria-label": g.placeholder, type: "text", placeholder: g.placeholder, name: "coupon", variant: "primary", value: "", "data-testid": "coupon-code-input", maxLength: 50, error: m.size > 0 }), applyCouponsButton: t(kt, { variant: "secondary", "aria-label": g.applyButtonAriaLabel, children: g.applyButton }), error: w, appliedCoupons: t("div", { children: d }), onApplyCoupon: y });
};
Ti.displayName = "Coupons";
/*! Copyright 2026 Adobe
All Rights Reserved. */
Dt.displayName = "OrderSummaryLine";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ki = ({ children: e, ...l }) => {
  const [r, i] = F(/* @__PURE__ */ new Set()), [o, u] = F([]), [m, c] = F(/* @__PURE__ */ new Set()), g = Tt({ giftCardTitle: "Cart.PriceSummary.giftCard.title", applyButton: "Cart.PriceSummary.giftCard.applyAction", applyButtonAriaLabel: "Cart.PriceSummary.giftCard.applyActionAriaLabel", placeholder: "Cart.PriceSummary.giftCard.placeholder", ariaLabel: "Cart.PriceSummary.giftCard.ariaLabel", ariaLabelRemove: "Cart.PriceSummary.giftCard.ariaLabelRemove", empty: "Cart.PriceSummary.giftCard.errors.empty" }), y = async (h) => {
    const p = h == null ? void 0 : h.giftCardCode;
    if (p === "") return c(/* @__PURE__ */ new Set([g.empty])), !0;
    const _ = new Set(r);
    _.add(p), c(/* @__PURE__ */ new Set()), Ua(p).then((T) => {
      if (T === null) throw new Error("Error adding gift card code");
      i(_);
    }).catch((T) => {
      console.warn(T), c(/* @__PURE__ */ new Set([T.message]));
    });
  }, E = (h) => {
    const p = new Set(r);
    p.delete(h), c(/* @__PURE__ */ new Set()), qa(h).then((_) => {
      if (_ === null) throw new Error("Error removing gift card code");
      i(p);
    }).catch((_) => {
      console.warn(_), c(/* @__PURE__ */ new Set([_.message]));
    });
  };
  ct(() => {
    const h = yt.on("cart/data", (p) => {
      const _ = p == null ? void 0 : p.appliedGiftCards;
      if (!_) {
        u([]), c(/* @__PURE__ */ new Set());
        return;
      }
      const T = _.map(({ code: k }) => k);
      u(T), c(/* @__PURE__ */ new Set());
    }, { eager: !0 });
    return () => {
      h == null || h.off();
    };
  }, []), ct(() => {
    i(new Set(o));
  }, [o]);
  const d = o.map((h, p) => v(na, { className: "coupon-code-form__applied-item", children: [t("span", { children: h }), t("button", { "aria-label": `${g.ariaLabelRemove} ${h}`, onClick: () => E(h), "data-testid": `remove-giftcard-${p + 1}`, children: t(Lt, { source: pa, size: "16" }) })] }, h)), w = m.size > 0 ? t("div", { "data-testid": "giftcard-code-error", role: "status", "aria-live": "polite", children: Array.from(m)[0] }) : void 0;
  return t(ha, { ...l, className: "cart-gift-cards", accordionSectionTitle: g.giftCardTitle, accordionSectionIcon: fa, couponCodeField: t(ge, { "aria-label": g.ariaLabel, type: "text", placeholder: g.placeholder, name: "giftCardCode", variant: "primary", value: "", "data-testid": "giftcard-code-input", maxLength: 50, error: m.size > 0 }), applyCouponsButton: t(kt, { variant: "secondary", "aria-label": g.applyButtonAriaLabel, children: g.applyButton }), error: w, appliedCoupons: t("div", { children: d }), onApplyCoupon: y });
};
ki.displayName = "GiftCards";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const be = { recipientName: "", senderName: "", message: "" }, Si = { giftReceiptIncluded: !1, printedCardIncluded: !1, isGiftWrappingSelected: !1 }, wa = (e, l) => {
  var r, i;
  if (!l) return !!((r = Ct.config) != null && r.allowGiftMessageOnOrder);
  const o = ((i = Ct.config) == null ? void 0 : i.allowGiftMessageOnOrderItems) ?? !1;
  return typeof (e == null ? void 0 : e.giftMessageAvailable) == "boolean" ? e == null ? void 0 : e.giftMessageAvailable : o;
}, Ni = (e, l) => {
  const { allowGiftWrappingOnOrder: r, allowGiftWrappingOnOrderItems: i, allowGiftMessageOnOrder: o, allowGiftMessageOnOrderItems: u, allowGiftReceipt: m, allowPrintedCard: c } = Ct.config || {}, g = !u && !i && !wa(l, !0);
  return !!(e === "product" && g || e === "order" && (!r && !o && !m && !c));
}, Oi = ["recipientName", "senderName", "message"], Li = (e) => ({ recipientName: e.recipientName, senderName: e.senderName, message: e.message }), Gi = ({ item: e, view: l, dataSource: r, initialLoading: i, handleItemsLoading: o, handleItemsError: u, onItemUpdate: m, onGiftOptionsChange: c }) => {
  var g, y, E, d, w, h;
  const p = l === "product", _ = Tt({ requiredFieldError: "Cart.GiftOptions.formText.requiredFieldError" }), [T, k] = F(() => i), [a, S] = F({ isGiftReceiptVisible: !0, isPrintedCartVisible: !0, isGiftWrappingVisible: !0, isGiftOptionsVisible: !0 }), [A, O] = F(!0), [M, b] = F(!1), [D, Q] = F(!1), [q, Z] = F(!1), [j, W] = F(!1), [X, mt] = F(!1), [et, J] = F([]), [L, Ot] = F(null), [B, N] = F(be), [G, at] = F(() => ({ giftWrappingId: "", ...be, ...Si })), P = Wt({ ...be }), f = ((g = G.recipientName) == null ? void 0 : g.trim()) && ((y = G.senderName) == null ? void 0 : y.trim()) && ((E = G.message) == null ? void 0 : E.trim()), z = !((d = G.recipientName) != null && d.trim()) && !((w = G.senderName) != null && w.trim()) && !((h = G.message) != null && h.trim()), U = It(async (C) => {
    switch (b(l === "order"), Q(!0), l) {
      case "product":
        {
          "uid" in e && (o == null || o(e.uid, !0), u == null || u(e.uid));
          const { recipientName: V, senderName: lt, message: Y, giftWrappingId: wt, isGiftWrappingSelected: gt } = C, pt = { gift_message: { to: V ?? "", from: lt ?? "", message: Y ?? "" }, gift_wrapping_id: gt ? wt : "" };
          "uid" in e && "quantity" in e && await fe([{ uid: e.uid, quantity: e.quantity, giftOptions: pt }]).then(() => {
            m == null || m({ item: e });
          }).finally(() => {
            o == null || o(e.uid, !1), Q(!1), Z(!1), b(!1);
          }).catch((xt) => {
            console.warn(xt);
          });
        }
        break;
      case "order":
        await Ra(C).finally(() => {
          Q(!1), Z(!1), b(!1);
        });
        break;
      default:
        console.error('Incorrect "view" prop value provided for GiftOptions container (storefront-cart)');
        break;
    }
  }, [u, o, e, m, l]), st = It((C, V, lt = {}) => {
    at((Y) => {
      const wt = (xt) => xt in Y, gt = (xt) => wt(xt) ? Y[xt] : void 0;
      if (!(gt(C) !== V || Object.keys(lt).some((xt) => gt(xt) !== lt[xt]))) return c == null || c(Y), Y;
      const pt = { ...Y, [C]: V, ...lt };
      return !pt.recipientName && !pt.senderName && !pt.message && W(!0), (typeof V == "boolean" || ["giftWrappingId", "giftReceiptIncluded", "printedCardIncluded"].includes(C)) && (W(!1), typeof c == "function" ? c(pt) : U(pt)), Z(!0), c == null || c(pt), pt;
    });
  }, [U, c]), ht = It(async () => {
    D || typeof c != "function" && (z && j && (N(be), W(!1), await U(G)), q && f && (W(!0), await U(G)));
  }, [U, G, q, z, j, D, c, f]), bt = It(async (C) => {
    if (D || typeof c == "function") return;
    const { name: V, value: lt } = C.target;
    N((Y) => ({ ...Y, [V]: lt.trim() ? "" : _.requiredFieldError })), z && j && (N(be), W(!1), await U(G)), q && f && await U(G);
  }, [D, z, j, q, f, _, U, G, c]), Gt = It((C) => {
    const V = C.target, lt = V.name, Y = V.type === "checkbox" ? V.checked : V.value;
    st(lt, Y);
  }, [st]);
  ct(() => {
    if (p) return;
    const C = yt.on(r === "cart" ? "cart/data" : "order/data", (V) => {
      var lt, Y;
      Ot(V);
      const wt = (lt = V == null ? void 0 : V.items) == null ? void 0 : lt.some(({ giftWrappingAvailable: pt }) => pt), gt = (Y = V == null ? void 0 : V.cartGiftWrapping) == null ? void 0 : Y.some((pt) => pt.selected);
      !wt && gt && U({ ...G, giftWrappingId: "", isGiftWrappingSelected: !1 });
    }, { eager: !0 });
    return () => {
      C == null || C.off();
    };
  }, [Ot, U, r, G, p]);
  const ft = oe(() => {
    var C, V, lt, Y, wt, gt;
    if (!L && !e) return null;
    const pt = p ? (C = e == null ? void 0 : e.productGiftWrapping) == null ? void 0 : C.map((Et) => {
      var Qt;
      return { ...Et, price: e != null && e.giftWrappingPrice && ((Qt = e == null ? void 0 : e.giftWrappingPrice) == null ? void 0 : Qt.value) > 0 ? e.giftWrappingPrice : Et.price };
    }) : (L == null ? void 0 : L.cartGiftWrapping) || [], xt = pt == null ? void 0 : pt.find((Et) => Et.selected), jt = (xt == null ? void 0 : xt.uid) ?? ((V = pt == null ? void 0 : pt[0]) == null ? void 0 : V.uid), Xt = !!xt, Kt = p ? e.giftMessage : L == null ? void 0 : L.giftMessage, Yt = L == null ? void 0 : L.printedCardIncluded, zt = L == null ? void 0 : L.giftReceiptIncluded, Jt = wa(e, p), te = (lt = Ct.config) == null ? void 0 : lt.allowGiftWrappingOnOrder, Ut = (Y = Ct.config) == null ? void 0 : Y.allowGiftReceipt, Rt = (wt = Ct.config) == null ? void 0 : wt.allowPrintedCard, Ht = (gt = L == null ? void 0 : L.items) == null ? void 0 : gt.some((Et) => Et.giftWrappingAvailable), I = e == null ? void 0 : e.giftWrappingAvailable, ee = p ? !1 : !!Ut, ae = p ? !1 : !!Rt, Mt = p ? !!I && !!pt.length : !!te && !!pt.length && !!Ht;
    return S({ isGiftReceiptVisible: ee, isPrintedCartVisible: ae, isGiftWrappingVisible: Mt, isGiftOptionsVisible: !(!ee && !ae && !Mt) }), O(Jt), { ...e && "uid" in e ? { itemId: e.uid } : {}, ...p ? {} : { printedCardIncluded: Yt, giftReceiptIncluded: zt }, ...Kt, giftWrappingId: jt, isGiftWrappingSelected: Xt, giftWrappingOptions: pt };
  }, [L, e, p]);
  ct(() => {
    if (!ft) return;
    const { giftWrappingOptions: C, ...V } = ft, lt = P.current;
    P.current = Li(V), at((Y) => {
      const wt = { ...V };
      return Oi.forEach((gt) => {
        Y[gt] !== lt[gt] && (wt[gt] = Y[gt]);
      }), wt;
    }), C != null && C.length && J(C), k(!1);
  }, [ft]);
  const At = oe(() => Object.entries(G).filter(([C]) => C !== "itemId" && C !== "giftWrappingId").some(([, C]) => !!C), [G]), Bt = oe(() => {
    var C;
    return !T && !!((C = Ct) != null && C.config) && Ni(l, e);
  }, [e, T, l]);
  return { loading: T, giftOptions: G, showModal: X, errorsField: B, updateLoading: M, cartData: L, fieldsDisabled: D, isGiftOptionsApplied: At, giftWrappingConfig: et, setFieldsDisabled: Q, handleFormMouseLeave: ht, onInputChange: Gt, updateGiftOptions: st, setShowModal: mt, handleBlur: bt, isGiftMessageVisible: A, areGiftOptionsVisible: a, isGiftOptionsHidden: Bt };
}, Ei = ({ item: e, view: l = "order", readOnlyFormOrderView: r = "primary", dataSource: i = "cart", isEditable: o = !0, initialLoading: u = !0, slots: m, handleItemsLoading: c, handleItemsError: g, onItemUpdate: y, onGiftOptionsChange: E }) => {
  const { isGiftMessageVisible: d, areGiftOptionsVisible: w, loading: h, giftOptions: p, showModal: _, errorsField: T, updateLoading: k, cartData: a, isGiftOptionsApplied: S, fieldsDisabled: A, giftWrappingConfig: O, handleFormMouseLeave: M, updateGiftOptions: b, setShowModal: D, onInputChange: Q, handleBlur: q, isGiftOptionsHidden: Z } = Gi({ item: e, view: l, dataSource: i, initialLoading: u, handleItemsLoading: c, handleItemsError: g, onItemUpdate: y, onGiftOptionsChange: E });
  return Z ? null : t(ci, { item: e, view: l, loading: h, onBlur: q, giftOptions: p, showModal: _, isEditable: o, errorsField: T, setShowModal: D, updateLoading: k, updateGiftOptions: b, cartData: a, isGiftOptionsApplied: S, fieldsDisabled: A, giftWrappingConfig: O, handleFormMouseLeave: M, readOnlyFormOrderView: r, onInputChange: Q, isGiftMessageVisible: d, areGiftOptionsVisible: w, imageSwatchImageNode: m != null && m.SwatchImage ? ({ imageSwatchContext: j, ...W }) => t(it, { name: "SwatchImage", slotTag: "span", contentTag: "span", slot: m.SwatchImage, context: { item: e, imageSwatchContext: j, defaultImageProps: W } }) : void 0 });
};
Ei.displayName = "GiftOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Pi = ({ dictionary: e, onQuantityUpdate: l, onItemRemove: r }) => {
  var i, o;
  const [u, m] = F(/* @__PURE__ */ new Map()), [c, g] = F(/* @__PURE__ */ new Map()), y = (o = (i = Ct) == null ? void 0 : i.config) == null ? void 0 : o.shoppingCartDisplaySetting, E = (y == null ? void 0 : y.price) === "INCLUDING_TAX", d = (y == null ? void 0 : y.price) === "INCLUDING_EXCLUDING_TAX", w = ({ item: a }) => {
    const S = { ...a.bundleOptions, ...a.selectedOptions, ...a.customizableOptions, ...a.recipient ? { [e.recipient]: a.recipient } : null, ...a.recipientEmail && a.recipient ? { [e.recipient]: `${a.recipient} (${a.recipientEmail})` } : null, ...a.sender ? { [e.sender]: a.sender } : null, ...a.senderEmail && a.sender ? { [e.sender]: `${a.sender} (${a.senderEmail})` } : {}, ...a.message ? { [e.message]: a.message } : null, ...a.links && a.links.count ? a.links.count > 1 ? { [e.files.replace("{count}", a.links.count.toString())]: a.links.result } : { [e.file.replace("{count}", a.links.count.toString())]: a.links.result } : null };
    if (Object.keys(S).length !== 0) return S;
  }, h = (a) => {
    var S, A, O, M;
    return E ? a.discounted ? { amount: a.regularPrice.value, currency: a.regularPrice.currency, "data-testid": "discounted-regular-item-price" } : { amount: (S = a.taxedPrice) == null ? void 0 : S.value, currency: (A = a.taxedPrice) == null ? void 0 : A.currency, "data-testid": "taxed-item-price" } : { amount: (O = a.regularPrice) == null ? void 0 : O.value, currency: (M = a.regularPrice) == null ? void 0 : M.currency, "data-testid": "regular-item-price" };
  }, p = (a) => {
    var S, A, O, M, b, D, Q, q, Z, j;
    const W = { "aria-label": e.regularPrice };
    if (a.isFreeGift) {
      const mt = ua(a), et = ["INCLUDING_TAX", "INCLUDING_EXCLUDING_TAX"].includes(y == null ? void 0 : y.price);
      if (W["data-testid"] = et ? "including-tax-item-total" : "regular-item-total", mt.value === 0) return W.amount = 0, W.currency = mt.currency, W.variant = "default", { subtotalProps: W, subtotalDiscountProps: null };
      W.amount = mt.value, W.currency = mt.currency, W.variant = "strikethrough";
      const J = { amount: 0, currency: mt.currency, sale: !0, "aria-label": e.discountedPrice, "data-testid": "discount-total" };
      return { subtotalProps: W, subtotalDiscountProps: J };
    }
    const X = a.discounted ? {} : null;
    return ["INCLUDING_TAX", "INCLUDING_EXCLUDING_TAX"].includes(y == null ? void 0 : y.price) ? (W.amount = (S = a.rowTotalIncludingTax) == null ? void 0 : S.value, W.currency = (A = a.rowTotalIncludingTax) == null ? void 0 : A.currency, W.variant = a.discounted ? "strikethrough" : "default", W["data-testid"] = "including-tax-item-total", X && (W.amount = (O = a.total) == null ? void 0 : O.value, W.currency = (M = a.total) == null ? void 0 : M.currency, X.amount = (b = a.rowTotalIncludingTax) == null ? void 0 : b.value, X.currency = (D = a.rowTotalIncludingTax) == null ? void 0 : D.currency, X.sale = !0, X["aria-label"] = e.discountedPrice, X["data-testid"] = "discount-total")) : (W.amount = (Q = a.total) == null ? void 0 : Q.value, W.currency = (q = a.total) == null ? void 0 : q.currency, W.variant = a.discounted ? "strikethrough" : "default", W["data-testid"] = "regular-item-total", X && (X.amount = (Z = a.discountedTotal) == null ? void 0 : Z.value, X.currency = (j = a.discountedTotal) == null ? void 0 : j.currency, X.sale = !0, X["aria-label"] = e.regularPrice, X["data-testid"] = "discount-total")), { subtotalProps: W, subtotalDiscountProps: X };
  }, _ = (a) => {
    var S, A;
    const O = c.get(a.uid), M = a.insufficientQuantity && a.stockLevel ? a.stockLevel === "noNumber" ? e.insufficientQuantityGeneral : e.insufficientQuantity.replace("{inventory}", (S = a.stockLevel) == null ? void 0 : S.toString()).replace("{count}", a.quantity.toString()) : void 0, b = ma(a), D = a.lowInventory && a.onlyXLeftInStock && e.lowInventory.replace("{count}", (A = a.onlyXLeftInStock) == null ? void 0 : A.toString());
    return O || !a.outOfStock && (M || b || D || a.notAvailableMessage) || void 0;
  }, T = It(async (a, S) => {
    const A = (O, M) => fe([{ uid: O.uid, quantity: M }]);
    if (!(isNaN(S) || a.quantity === S)) {
      g(/* @__PURE__ */ new Map());
      try {
        m((O) => {
          const M = new Map(O);
          return M.set(a.uid, { isUpdating: !0, updatedValue: S }), M;
        }), await A(a, S), S === 0 ? r == null || r(a) : l == null || l(a, S);
      } catch (O) {
        m((M) => {
          const b = new Map(M);
          return b.delete(a.uid), b;
        }), g((M) => {
          const b = new Map(M);
          return b.set(a.uid, O.message), b;
        });
      }
    }
  }, [r, l]), k = oe(() => La(T, 500), [T]);
  return { showIncludedTaxPrice: E, showExcludingTaxPrice: d, itemsUpdating: u, itemUpdateErrors: c, getConfiguration: w, getPriceProps: h, getSubtotalProps: p, processQuantityChange: T, debouncedQuantityChange: k, setItemsUpdating: m, getWarningMessage: _, setItemUpdateError: (a, S) => {
    g((A) => {
      const O = new Map(A);
      return S ? O.set(a, S) : O.delete(a), O;
    });
  }, handleRemoveItem: (a) => (m((S) => {
    const A = new Map(S);
    return A.set(a.uid, { isUpdating: !0, updatedValue: 0 }), A;
  }), fe([{ uid: a.uid, quantity: 0 }]).then((S) => (r == null || r(a), Promise.resolve(S)))), setItemUpdating: (a, S) => {
    m((A) => {
      const O = new Map(A);
      return O.set(a, { isUpdating: S, updatedValue: S }), O;
    });
  } };
}, Ai = () => t(Ae, { "data-testid": "cart-summary-table-skeleton", className: "cart-cart-summary-table__skeleton", rowGap: "medium", children: t(Me, { variant: "row", size: "xlarge", fullWidth: !0, lines: 4, multilineGap: "small" }) }), Ia = ({ initialData: e = null, routeProduct: l, routeEmptyCartCTA: r, slots: i, className: o, allowQuantityUpdates: u = !0, allowRemoveItems: m = !0, onQuantityUpdate: c, onItemRemove: g, undo: y = !1, ...E }) => {
  var d;
  const [w, h] = F(!e), [p, _] = F(e), [T, k] = F([]), a = Tt({ file: "Cart.CartItem.file", files: "Cart.CartItem.files", heading: "Cart.Cart.heading", message: "Cart.CartItem.message", recipient: "Cart.CartItem.recipient", regularPrice: "Cart.CartItem.regularPrice", discountedPrice: "Cart.CartItem.discountedPrice", sender: "Cart.CartItem.sender", lowInventory: "Cart.CartItem.lowInventory", insufficientQuantity: "Cart.CartItem.insufficientQuantity", insufficientQuantityGeneral: "Cart.CartItem.insufficientQuantityGeneral", outOfStockHeading: "Cart.OutOfStockMessage.heading", outOfStockDescription: "Cart.OutOfStockMessage.message", outOfStockAlert: "Cart.OutOfStockMessage.alert", removeAction: "Cart.OutOfStockMessage.action", notAvailableMessage: "Cart.CartItem.notAvailableMessage", viewMore: "Cart.Cart.viewMore", viewAll: "Cart.Cart.viewAll", discountPercent: "Cart.CartItem.discountPercentage", savingsAmount: "Cart.CartItem.savingsAmount", includingTax: "Cart.CartItem.includingTax", excludingTax: "Cart.CartItem.excludingTax", remove: "Dropin.CartItem.remove.label", removeDefault: "Dropin.CartItem.removeDefault.label", quantity: "Dropin.CartItem.quantity.label", itemBeingRemoved: "Cart.CartItem.itemBeingRemoved", itemRemoved: "Cart.CartItem.itemRemoved", itemRemovedDescription: "Cart.CartItem.itemRemovedDescription", undoAction: "Cart.CartItem.undoAction", dismissAction: "Cart.CartItem.dismissAction" }), { showIncludedTaxPrice: S, showExcludingTaxPrice: A, itemsUpdating: O, itemUpdateErrors: M, getConfiguration: b, getPriceProps: D, getSubtotalProps: Q, debouncedQuantityChange: q, setItemsUpdating: Z, getWarningMessage: j, handleRemoveItem: W, setItemUpdating: X, setItemUpdateError: mt } = Pi({ dictionary: a, onQuantityUpdate: c, onItemRemove: g });
  function et(P) {
    const f = ce(), z = f == null ? void 0 : f.items.find((U) => U.uid === P);
    z && k((U) => {
      const st = f.items.findIndex((ht) => ht.uid === P);
      return st !== -1 && !U.some((ht) => ht.item.uid === P) ? (yt.emit("cart/product/removed", { item: z, index: st }), [...U, { item: z, index: st, loading: !1, error: void 0 }]) : U;
    });
  }
  const J = Mi(T, k), L = Fi(k), Ot = It((P) => {
    y && et(P.uid), W(P);
  }, [y, W]);
  ct(() => {
    const P = yt.on("cart/data", (f) => {
      h(!0), _(f), Z(/* @__PURE__ */ new Map()), h(!1);
    }, { eager: !0 });
    return () => {
      P == null || P.off();
    };
  }, [h, _, Z]);
  const B = oe(() => {
    var P;
    return ((P = p == null ? void 0 : p.items) == null ? void 0 : P.sort((f, z) => M.has(f.uid) && !M.has(z.uid) ? -1 : !M.has(f.uid) && M.has(z.uid) ? 1 : f.outOfStock && !z.outOfStock ? -1 : !f.outOfStock && z.outOfStock ? 1 : 0).map((f, z) => {
      var U, st, ht, bt, Gt, ft, At, Bt, C, V, lt;
      const Y = O.has(f.uid), wt = j(f), gt = t(it, { name: "ProductTitle", slot: i == null ? void 0 : i.ProductTitle, context: { item: f }, children: l ? t("a", { href: l(f), children: f.name }) : f.name }), pt = { src: f.image.src, alt: f.image.alt, width: "300", height: "300", params: { width: 300 } }, xt = t(Pe, { "data-testid": `cart-table-item-image-${f.sku}`, loading: z < 4 ? "eager" : "lazy", ...pt }), jt = t(it, { name: "Thumbnail", slot: i == null ? void 0 : i.Thumbnail, className: "cart-cart-summary-table__item-image-wrapper", context: { item: f, defaultImageProps: { ...pt, loading: z < 4 ? "eager" : "lazy" }, index: z }, children: l ? t("a", { href: l(f), children: xt }) : xt }), Xt = t(it, { name: "Sku", slot: i == null ? void 0 : i.Sku, context: { item: f }, children: f.sku }), Kt = f.outOfStock || i != null && i.ItemAlert ? t(it, { name: "ItemAlert", slot: i == null ? void 0 : i.ItemAlert, context: { item: f }, children: f.outOfStock && v("div", { className: "cart-cart-summary-table__item-quantity-alert-wrapper", "data-testid": `cart-table-item-quantity-alert-${f.uid}`, children: [t(Lt, { className: "cart-cart-summary-table__item-quantity-alert-icon", source: Re, size: "16" }), t("span", { className: "cart-cart-summary-table__item-quantity-alert-text", children: a.outOfStockAlert })] }) }) : void 0, Yt = wt || i != null && i.ItemWarning ? t(it, { name: "ItemWarning", slot: i == null ? void 0 : i.ItemWarning, context: { item: f }, children: wt && v("div", { className: "cart-cart-summary-table__item-quantity-warning-wrapper", "data-testid": `cart-table-item-quantity-warning-${f.uid}`, children: [t(Lt, { className: "cart-cart-summary-table__item-quantity-warning-icon", source: ya, size: "16" }), t("span", { className: "cart-cart-summary-table__item-quantity-warning-text", children: wt })] }) }) : void 0, zt = b({ item: f }), Jt = zt || i != null && i.Configurations ? t(it, { name: "Configurations", slot: i == null ? void 0 : i.Configurations, context: { item: f }, children: zt && t("ul", { className: "cart-cart-summary-table__item-configurations", "data-testid": `cart-table-item-configurations-${f.sku}`, children: Object.entries(zt).map(([Mt, Et]) => v("li", { className: "cart-cart-summary-table__item-configuration", "data-testid": `cart-table-item-configuration-${Mt}`, children: [v("span", { className: "cart-cart-summary-table__item-configuration-label", children: [Mt, ":"] }), t("span", { className: "cart-cart-summary-table__item-configuration-value", children: Et })] }, Mt)) }) }) : void 0, { subtotalProps: te, subtotalDiscountProps: Ut } = Q(f), Rt = (U = O.get(f.uid)) == null ? void 0 : U.updatedValue, Ht = Y && !isNaN(Rt) ? Rt : f.quantity, I = (Mt) => {
        const Et = Mt.target, Qt = parseInt(Et.value, 10);
        q(f, Qt);
      }, ee = O.has(f.uid) && ((st = O.get(f.uid)) == null ? void 0 : st.updatedValue) === 0, ae = t(it, { name: "Actions", slot: i == null ? void 0 : i.Actions, context: { item: f, itemsUpdating: O, setItemUpdating: X, setItemUpdateError: mt }, children: m && !ee && t(kt, { variant: "tertiary", size: "medium", className: "cart-cart-summary-table__item-remove-button", "data-testid": `cart-table-item-remove-${f.uid}`, icon: t(Lt, { source: va, size: "32" }), onClick: () => Ot(f), "aria-label": ((ht = a.remove) == null ? void 0 : ht.replace("{product}", f.name)) || a.removeDefault }) });
      return { key: f.uid, uid: f.uid, updating: Y, hasError: f.outOfStock || M.has(f.uid), item: t(it, { name: "Item", slot: i == null ? void 0 : i.Item, context: { item: f }, children: t(yi, { productTitle: gt, image: jt, sku: Xt, configurations: Jt, alert: Kt, warning: Yt }) }), price: v(it, { name: "Price", className: "cart-cart-summary-table__item-price", slot: i == null ? void 0 : i.Price, context: { item: f }, children: [f.isFreeGift ? (() => {
        const Mt = da(f);
        return t(K, { amount: Mt.value, currency: Mt.currency, style: { font: "inherit" }, "data-testid": "free-gift-unit-price" });
      })() : t(K, { ...D(f) }), S && v("span", { className: "cart-cart-summary-table__item-price-tax-label", children: [a.includingTax, ": ", t(K, { amount: (bt = f.taxedPrice) == null ? void 0 : bt.value, currency: (Gt = f.taxedPrice) == null ? void 0 : Gt.currency })] }), A && v("span", { className: "cart-cart-summary-table__item-price-tax-label", children: [a.excludingTax, ": ", t(K, { amount: (ft = f.regularPrice) == null ? void 0 : ft.value, currency: (At = f.regularPrice) == null ? void 0 : At.currency })] })] }), quantity: t(it, { name: "Quantity", className: "cart-cart-summary-table__item-qty", slot: i == null ? void 0 : i.Quantity, context: { item: f, isUpdating: Y, quantityInputValue: Ht, handleInputChange: I, itemUpdateErrors: M }, children: u && !f.isFreeGift ? t("input", { id: `cart-table-item-quantity-${f.uid}`, "data-testid": `cart-table-item-quantity-${f.uid}`, type: "number", min: "1", value: Ht, disabled: Y, "aria-label": a.quantity, className: H(["cart-cart-summary-table__cell-qty-input", "cart-cart-summary-table__cell-qty-updater", ["cart-cart-summary-table__cell-qty-updater--disabled", Y], ["cart-cart-summary-table__cell-qty-updater--error", M.has(f.uid)]]), onChange: I }) : t("span", { children: f.quantity }) }), subtotal: v(it, { name: "Subtotal", className: "cart-cart-summary-table__item-subtotal", slot: i == null ? void 0 : i.Subtotal, context: { item: f }, children: [t(K, { ...te }), Ut && t(K, { ...Ut }), S && v("span", { className: "cart-cart-summary-table__item-subtotal-tax-label", children: [a.includingTax, ": ", t(K, { amount: (Bt = f.rowTotalIncludingTax) == null ? void 0 : Bt.value, currency: (C = f.rowTotalIncludingTax) == null ? void 0 : C.currency })] }), A && v("span", { className: "cart-cart-summary-table__item-subtotal-tax-label", children: [a.excludingTax, ": ", t(K, { amount: (V = f.rowTotal) == null ? void 0 : V.value, currency: (lt = f.rowTotal) == null ? void 0 : lt.currency })] })] }), actions: ae };
    })) || [];
  }, [p, O, u, l, i, M, a, b, m, q, j, D, Q, X, mt, S, A, Ot]);
  if (w) return t(Ai, {});
  const N = () => {
    if (!(p != null && p.items)) return null;
    const P = [], f = p.items;
    for (let z = 0; z <= B.length; z++) y && T.filter((U) => U.index === z).forEach(({ item: U, error: st }) => {
      const ht = Di(U.uid, O), bt = Bi({ item: U, error: st }, U, ht, a, J, L, i);
      P.push({ uid: `undo-banner-${U.uid}`, updating: !1, hasError: !1, item: t("div", {}), price: t("div", {}), quantity: t("div", {}), subtotal: t("div", {}), actions: t("div", {}), undoBanner: bt });
    }), z < B.length && z < f.length && P.push(B[z]);
    return at && P.push(at), t(ze, { entries: P, className: o, ...E });
  }, G = t(it, { name: "EmptyCart", slot: i == null ? void 0 : i.EmptyCart, context: {}, children: t(Ca, { ctaLinkURL: r == null ? void 0 : r() }) }), at = p && (p.hasAvailableFreeGifts || (d = p.items) != null && d.some((P) => P.isFreeGift)) ? { uid: "free-gift-selection-banner", updating: !1, hasError: !1, item: t("div", {}), price: t("div", {}), quantity: t("div", {}), subtotal: t("div", {}), actions: t("div", {}), undoBanner: t("div", { className: "cart-cart-summary-table__free-gift-footer", children: t(De, { cartData: p }) }) } : null;
  return p != null && p.totalQuantity || y && T.length > 0 ? y ? T.length > 0 ? N() : t(ze, { entries: at ? [...B, at] : B, className: o, ...E }) : t(ze, { entries: at ? [...B, at] : B, className: o, ...E }) : G;
};
Ia.getInitialData = async function() {
  return ce();
};
const Mi = (e, l) => async (r) => {
  l((o) => o.map((u) => u.item.uid === r ? { ...u, error: void 0 } : u));
  const i = e.find((o) => o.item.uid === r);
  if (i) try {
    await oa([{ sku: i.item.sku, parentSku: i.item.topLevelSku, quantity: i.item.quantity, optionsUIDs: ca(i.item), enteredOptions: la(i.item) }]), l((o) => o.filter((u) => u.item.uid !== r));
  } catch (o) {
    l((u) => u.map((m) => m.item.uid === r ? { ...m, error: (o == null ? void 0 : o.message) || "Failed to restore item." } : m));
  }
}, Fi = (e) => (l) => {
  e((r) => r.filter((i) => i.item.uid !== l));
}, Di = (e, l) => {
  var r;
  return l.has(e) && ((r = l.get(e)) == null ? void 0 : r.updatedValue) === 0;
}, Wi = (e, l, r, i, o, u) => e ? [] : [{ label: l.undoAction, onClick: () => {
  r(o);
}, "aria-label": `${l.undoAction} remove ${u}` }, { label: l.dismissAction, onClick: () => {
  i(o);
}, "aria-label": `${l.dismissAction} undo for ${u}` }], $i = (e, l) => () => e(l), Vi = (e, l) => () => e(l), Bi = (e, l, r, i, o, u, m) => {
  var c, g;
  const y = Wi(r, i, o, u, e.item.uid, e.item.name), E = $i(o, e.item.uid), d = Vi(u, e.item.uid);
  return t(it, { name: "UndoBanner", slot: m == null ? void 0 : m.UndoBanner, context: { item: e.item, loading: r, error: e.error, onUndo: E, onDismiss: d }, children: t(xe, { type: e.error ? "error" : "info", heading: r ? (c = i.itemBeingRemoved) == null ? void 0 : c.replace("{product}", l.name) : (g = i.itemRemoved) == null ? void 0 : g.replace("{product}", e.item.name), description: e.error || i.itemRemovedDescription, variant: "primary", actionButtonPosition: "bottom", additionalActions: y }, `undo-banner-${e.item.uid}`) }, `undo-banner-${e.item.uid}`);
};
Ia.displayName = "CartSummaryTable";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(e, l) {
  try {
    if (typeof document < "u") {
      const r = l.styleId;
      if (document.querySelector(`style[data-dropin="${r}"]`)) return;
      const i = document.createElement("style");
      for (const u in l.attributes) i.setAttribute(u, l.attributes[u]);
      i.setAttribute("data-dropin", r), i.appendChild(document.createTextNode(e));
      const o = document.querySelector('style[data-dropin="sdk"]');
      if (o) o.after(i);
      else {
        const u = document.querySelector('link[rel="stylesheet"], style');
        u ? u.before(i) : document.head.append(i);
      }
    }
  } catch (r) {
    console.error("dropin-styles (injectCodeFunction)", r);
  }
})('.cart-empty-cart{container-type:inline-size;container-name:cart}.cart-empty-cart__wrapper .dropin-card--secondary{display:grid;grid-auto-rows:min-content;justify-content:center;text-align:center}@container cart (width < 737px){.cart-empty-cart__wrapper .dropin-card{border:unset;border-style:hidden}}.cart-estimate-shipping{display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-xsmall);align-items:flex-end;color:var(--color-neutral-800)}.cart-estimate-shipping__label,.cart-estimate-shipping__price{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.cart-estimate-shipping__label--muted{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing);color:var(--color-neutral-700)}.cart-estimate-shipping__price--muted{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.cart-estimate-shipping__price{text-align:right}a.cart-estimate-shippingLink{text-decoration:underline}.cart-estimate-shipping__label--bold,.cart-estimate-shipping__price--bold{font:var(--type-body-1-emphasized-font);letter-spacing:var(--type-body-1-emphasized-letter-spacing)}.cart-estimate-shipping__caption{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);grid-column:span 2;color:var(--color-neutral-700)}.cart-estimate-shipping--zip,.cart-estimate-shipping--state{background-color:var(--color-neutral-50)}.cart-estimate-shipping--edit{display:grid;grid-column:1 / span 2;gap:var(--spacing-small);padding-top:var(--spacing-small)}a.cart-estimate-shipping__link{text-decoration:underline}.cart-estimate-shipping--hide{display:none!important}.cart-estimate-shipping--edit button{width:var(--spacing-huge);justify-self:end}.cart-estimate-shipping--edit :is(button,input,select):focus-visible{scroll-margin:var(--spacing-medium)}.cart-estimate-shipping--loading{opacity:.4;pointer-events:none}.cart-mini-cart{display:flex;flex-direction:column;height:100%;padding:var(--spacing-small) var(--spacing-small) var(--spacing-medium);box-sizing:border-box}.cart-mini-cart__empty-cart{width:100%;max-width:800px;height:100%;display:flex;flex-direction:column;justify-content:center;align-self:center}.cart-mini-cart__heading{display:grid;row-gap:var(--spacing-xsmall);font:var(--type-headline-2-default-font);letter-spacing:var(--type-headline-2-default-letter-spacing)}.cart-mini-cart__heading-divider{width:100%;margin:var(--spacing-xxsmall) 0 0 0}.cart-mini-cart__products{flex:1;min-height:0;overflow-y:auto;max-height:100%;padding-bottom:var(--spacing-medium)}.cart-mini-cart__products .cart-cart-summary-list__heading{padding:0}.cart-mini-cart__products .dropin-cart-item__configurations li{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.cart-mini-cart__products .dropin-cart-item__wrapper{grid-template-columns:repeat(4,minmax(0,1fr))}.cart-mini-cart__products .dropin-cart-item__image:is(img),.cart-mini-cart__products .dropin-cart-item__image img{aspect-ratio:1 / 1;object-fit:contain}.cart-mini-cart__footer{display:grid;grid-auto-flow:row;gap:var(--spacing-small);padding-top:var(--spacing-small);row-gap:var(--spacing-xsmall)}.cart-mini-cart__footer__estimated-total{font:var(--type-body-1-emphasized-font);letter-spacing:var(--type-body-1-emphasized-letter-spacing);display:grid;grid-template:max-content / 1fr auto;gap:var(--spacing-xsmall)}.cart-mini-cart__footer__estimated-total-excluding-taxes{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing);display:grid;grid-template:max-content / 1fr auto;gap:var(--spacing-xsmall);color:var(--color-neutral-700)}.cart-mini-cart__productListFooter,.cart-mini-cart__preCheckoutSection{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing);color:var(--color-neutral-800)}.cart-mini-cart__footer__ctas{display:grid;grid-auto-flow:row;gap:var(--spacing-xsmall);padding-top:var(--spacing-small)}.cart-mini-cart__checkout-action{display:grid;gap:var(--spacing-xsmall)}.cart-cart-summary-grid{container-type:inline-size;container-name:cart-summary-grid;max-width:inherit}.cart-cart-summary-grid__content{display:grid;flex-wrap:wrap;gap:var(--spacing-small);grid-template-columns:repeat(6,1fr);margin:auto}.cart-cart-summary-grid__item-container{aspect-ratio:auto 3/4;display:inline-block}.cart-cart-summary-grid__item-container img{height:auto;max-width:100%}.cart-cart-summary-grid__item-container a:focus{display:block}.cart-cart-summary-grid__content--empty{grid-template-columns:repeat(1,1fr)}.cart-cart-summary-grid__empty-cart{align-self:center;justify-self:center;max-width:800px;width:100%}@container cart-summary-grid (width < 360px){.cart-cart-summary-grid__content{grid-template-columns:repeat(4,1fr);gap:var(--spacing-xsmall)}.cart-cart-summary-grid__content--empty{grid-template-columns:repeat(1,1fr)}}.cart-cart-summary-list{container-type:inline-size;container-name:cart-summary-list}.cart-cart-summary-list__background--secondary{background-color:var(--color-neutral-200)}.cart-cart-summary-list__heading{display:grid;row-gap:var(--spacing-xsmall);padding:var(--spacing-medium) 0 0 0;font:var(--type-headline-1-font);letter-spacing:var(--type-headline-1-letter-spacing);color:var(--color-neutral-800)}.cart-cart-summary-list__heading--full-width{width:100%}.cart-cart-summary-list__heading-text{margin:0;font:inherit;font-weight:inherit}.dropin-cart-item__title{margin:0}.cart-cart-summary-list__item-title{margin:0;font:inherit;font-weight:inherit}.cart-cart-summary-list__heading-divider{width:100%;margin:var(--spacing-xxsmall) 0 var(--spacing-medium) 0}.cart-cart-summary-list__content{display:grid;grid-template-columns:1fr;padding:0}.cart-cart-summary-list__out-of-stock-message{margin:calc(-1 * var(--spacing-xsmall)) 0 var(--spacing-medium) 0}.cart-cart-summary-list--include-out-of-stock .cart-cart-summary-list__out-of-stock-items{display:none}.cart-cart-summary-list__empty-cart{justify-self:center;align-self:center;width:100%;max-width:800px}.cart-cart-summary-list-footer__action,.cart-cart-summary-list-footer__action:focus .cart-cart-summary-list-footer__action:active,.cart-cart-summary-list-footer__action:link{font:var(--type-body-2-strong-font);margin:0 auto;width:auto;margin-top:var(--spacing-medium);margin-bottom:var(--spacing-medium)}.cart-cart-summary-list-footer__action:hover{text-decoration:underline;text-underline-offset:var(--spacing-xxsmall);background:transparent;color:var(--color-brand-700)}.cart-cart-summary-list-footer__action:visited{background-color:none}.cart-cart-summary-list-accordion{border-left:var(--shape-border-width-2) solid var(--color-neutral-400);border-right:var(--shape-border-width-2) solid var(--color-neutral-400)}.cart-cart-summary-list-accordion__section{margin:var(--spacing-medium)}.dropin-cart-item__quantity{width:fit-content}.cart-cart-summary-list .dropin-cart-list__item:has(.cart-summary-list__banner):after{border:unset}@container cart-summary-list (width >= 768px){.cart-cart-summary-list__out-of-stock-message{margin:calc(-1 * var(--spacing-small)) 0 var(--spacing-xxbig) 0}}@container cart-summary-list (width >= 1024px){.cart-cart-summary-list__content,.cart-cart-summary-list__heading{grid-column:1 / span 8}.cart-cart-summary-list__heading--full-width,.cart-cart-summary-list__content--empty{grid-column:1 / span 12}.cart-cart-summary-list__content{padding:0}}.cart-order-summary{display:grid;position:relative;grid-auto-flow:row;padding:var(--spacing-medium)}.cart-order-summary__primary{background-color:var(--color-neutral-200)}.cart-order-summary__secondary{background-color:var(--color-neutral-50)}.cart-order-summary__content{display:grid;gap:var(--spacing-xsmall);margin-top:var(--spacing-small)}.cart-order-summary__heading{display:grid;font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing);color:var(--color-neutral-800);gap:var(--spacing-small)}.cart-order-summary__discount .cart-order-summary__label,.cart-order-summary__discount .cart-order-summary__price,.cart-order-summary__applied-gift-cards .cart-order-summary__price{color:var(--color-warning-800)}.cart-order-summary__coupon__code{display:flex;align-items:center;font:var(--type-details-overline-font);letter-spacing:var(--type-details-overline-letter-spacing);color:var(--color-neutral-700);gap:var(--spacing-xsmall);grid-column:span 2}.cart-order-summary__taxes .dropin-divider:last-child{margin-bottom:0}.cart-order-summary__total{margin-top:var(--spacing-medium)}.cart-order-summary__divider-primary,.cart-order-summary__divider-secondary{width:100%;margin:0}.cart-order-summary__divider-secondary{margin:0}.cart-order-summary__taxEntry.cart-order-summary__entry{margin-top:0}.cart-order-summary__entry,.cart-order-summary__taxEntry{display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-xxsmall);align-items:center;color:var(--color-neutral-800)}.cart-order-summary__caption{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);grid-column:span 2;color:var(--color-neutral-700)}.cart-order-summary__primaryAction{margin-top:var(--spacing-small);grid-template-columns:1fr}.cart-order-summary__shipping--edit{display:grid;grid-column:1 / span 2;gap:var(--spacing-small);padding-top:var(--spacing-small);padding-left:var(--spacing-small)}a.cart-order-summary__shippingLink{text-decoration:underline}.cart-order-summary__shipping--hide{display:none!important}.cart-order-summary__shipping--edit button{width:var(--spacing-huge);justify-self:end}.cart-order-summary__shipping--zip,.cart-order-summary__shipping--state{background-color:var(--color-neutral-50)}.cart-order-summary__taxes .dropin-accordion-section__content-container{gap:var(--spacing-small);margin:var(--spacing-small) 0}.cart-order-summary--loading{opacity:.4;pointer-events:none}.cart-order-summary__spinner{margin:0 auto;position:absolute;z-index:999;left:0;right:0;top:calc(50% - (var(--size) / 2));bottom:0}.cart-order-summary__content:has(.cart-order-summary__coupons .dropin-accordion):has(.cart-order-summary__gift-cards .dropin-accordion):has(.cart-order-summary__coupons+.cart-order-summary__gift-cards) .cart-order-summary__coupons .dropin-accordion hr:last-child{opacity:0;margin-bottom:0}.cart-order-summary__content:has(.cart-order-summary__coupons .dropin-accordion):has(.cart-order-summary__gift-cards .dropin-accordion):has(.cart-order-summary__coupons+.cart-order-summary__gift-cards) .cart-order-summary__gift-cards .dropin-accordion hr:first-child{margin-top:calc(var(--spacing-xsmall) * -1)}.cart-order-summary__applied-gift-cards .cart-order-summary__coupon__code,.cart-order-summary__applied-gift-cards .cart-order-summary__caption{display:flex;justify-content:flex-start;align-items:end;gap:0 var(--spacing-xsmall)}.coupon-code-form__action{display:flex}.coupon-code-form__action .dropin-input-container{flex-grow:1;margin-right:var(--spacing-small)}.cart-coupons__accordion-section .dropin-accordion-section__content-container{gap:var(--spacing-small)}.coupon-code-form__codes{background-color:var(--color-neutral-50)}.coupon-code-form__error{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);color:var(--color-alert-800);margin-top:calc(var(--spacing-xsmall) * -1)}.coupon-code-form__applied{display:flex;align-items:center;justify-content:flex-start;flex-wrap:wrap;gap:var(--spacing-small)}.coupon-code-form__applied-item{box-sizing:border-box;display:grid;grid-template-columns:1fr auto;gap:0 var(--spacing-small)}.coupon-code-form__applied-item button{all:unset;margin:0;padding:0;display:flex;justify-content:center;align-items:center;background-color:transparent;border-color:transparent;cursor:pointer}.coupon-code-form__applied .dropin-tag-container{background-color:var(--color-neutral-400);color:var(--color-neutral-800);font:var(--type-button-2-font);letter-spacing:var(--type-button-2-letter-spacing)}.cart-gift-cards .dropin-accordion-section__title-container svg:first-of-type path{transform-box:fill-box;transform-origin:center;transform:translateY(4px)}.cart-order-summary__label,.cart-order-summary__price{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.cart-order-summary__price{text-align:right;text-transform:uppercase}.cart-order-summary__label--muted{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing);color:var(--color-neutral-700)}.cart-order-summary__price--muted{font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.cart-order-summary__label--bold,.cart-order-summary__price--bold{font:var(--type-body-1-emphasized-font);letter-spacing:var(--type-body-1-emphasized-letter-spacing)}.cart-gift-options-view{position:relative}.cart-gift-options-view textarea{border:var(--shape-border-width-1) solid var(--color-neutral-600)}.cart-gift-options-view.cart-gift-options-view--product .dropin-accordion-section__heading{grid-template-columns:auto 1fr}.cart-gift-options-view.cart-gift-options-view--product .dropin-accordion-section__flex,.cart-gift-options-view.cart-gift-options-view--product .dropin-accordion-section__heading,.cart-gift-options-view.cart-gift-options-view--product .dropin-accordion-section__title-container,.cart-gift-options-view.cart-gift-options-view--product .cart-gift-options-view__icon--success{margin-top:0}.cart-gift-options-view.cart-gift-options-view--order .dropin-accordion-section__title-container,.cart-gift-options-view.cart-gift-options-view--order .dropin-accordion-section__title-container .dropin-accordion-section__title{width:100%}.cart-gift-options-view.cart-gift-options-view--order .dropin-accordion-section__title-container svg{min-width:24px}#cart-gift-options-view.cart-gift-options-view .dropin-accordion-section__content-container{display:block!important;margin-bottom:0;gap:0}.cart-gift-options-view .dropin-accordion-section__heading{align-items:flex-end}.cart-gift-options-view .cart-gift-options-view__top{display:grid;grid-template-columns:1fr;gap:var(--grid-1-gutters) 0;width:100%;align-items:start;margin-top:var(--spacing-small);margin-bottom:var(--spacing-medium)}.cart-gift-options-view .cart-gift-options-view__top.cart-gift-options-view__top--hidden{display:none}.cart-gift-options-view .cart-gift-options-view__field-gift-wrap{margin-top:0;grid-column:1 / -1}.cart-gift-options-view .cart-gift-options-view__top .dropin-field:nth-child(3){grid-column:1 / -1}.cart-gift-options-view .cart-gift-options-view__top .dropin-checkbox__label.dropin-checkbox__label--medium{margin-right:var(--spacing-xsmall)}@media (max-width: 768px){.cart-gift-options-view .cart-gift-options-view__top{display:flex;flex-direction:column}}.cart-gift-options-view .cart-gift-options-view__top .dropin-field:nth-child(2){grid-column:1;margin-top:0}.cart-gift-options-view .cart-gift-options-view__top .dropin-field div{margin-top:0}.cart-gift-options-view .cart-gift-options-view__top button{font:var(--type-body-2-strong-font);padding:0;margin:0;text-decoration:underline;grid-column:2;align-self:start}.cart-gift-options-view .cart-gift-options-view__footer{display:grid;grid-template-columns:1fr 1fr;gap:var(--grid-1-gutters);margin-top:var(--spacing-xsmall)}.cart-gift-options-view .cart-gift-options-view__footer>:first-child{grid-column:span 2;font:var(--type-body-2-strong-font);color:var(--color-neutral-800)}.cart-gift-options-view .cart-gift-options-view__footer>:nth-child(4){grid-column:span 2}.cart-gift-options-view .cart-gift-options-view__footer div>span{font:var(--type-details-caption-1-font);color:var(--color-neutral-800);display:inline-block;margin-bottom:var(--spacing-xsmall)}.cart-gift-options-view .cart-gift-options-view__footer .dropin-textarea__label--floating.dropin-textarea__label--floating--error{padding-top:0;color:var(--color-neutral-700);font:var(--type-body-2-default-font)}.cart-gift-options-view .dropin-textarea__label--floating--text.dropin-textarea__label--floating--error{color:var(--color-alert-800);font:var(--type-details-caption-2-font)}.cart-gift-options-view .dropin-textarea.dropin-textarea--error{border:var(--shape-border-width-2) solid var(--color-alert-500)}.cart-gift-options-view .cart-gift-options-view__modal{width:100%;max-width:735px;margin:auto}.cart-gift-options-view.cart-gift-options-view--product .dropin-modal.dropin-modal--dim{margin:0}.cart-gift-options-view.cart-gift-options-view--product .dropin-modal.dropin-modal--dim .cart-gift-options-view__modal{margin-top:var(--spacing-huge)}.cart-gift-options-view.cart-gift-options-view--product .dropin-modal__header.dropin-modal__header-title{display:grid;grid-template-columns:1fr auto}.cart-gift-options-view__modal .dropin-modal__header-title-content{display:block}.cart-gift-options-view__modal .dropin-modal__header-title-content span,.cart-gift-options-view__modal .dropin-modal__header-title-content h2{display:block;word-wrap:break-word;overflow-wrap:break-word}.cart-gift-options-view__modal .dropin-modal__header-title-content h2:first-child{margin:0;font:var(--type-headline-1-font);letter-spacing:var(--type-headline-1-letter-spacing)}.cart-gift-options-view__modal .dropin-modal__header-title-content .dropin-price{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing)}.cart-gift-options-view__modal .dropin-iconButton{text-align:right}.cart-gift-options-view__modal .dropin-modal__content.dropin-modal__body--centered{margin:0}.cart-gift-options-view__modal .cart-gift-options-view__modal-content span{display:block;text-align:left;font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing)}.cart-gift-options-view__modal .cart-gift-options-view__modal-content span:last-child{margin-top:var(--spacing-xsmall);font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing)}.cart-gift-options-view__modal .dropin-content-grid.cart-gift-options-view__modal-grid{margin-top:0;overflow:auto}.cart-gift-options-view__modal .dropin-content-grid__content{margin-top:0;padding:var(--spacing-xsmall);gap:var(--spacing-xsmall)}.cart-gift-options-view__modal .cart-gift-options-view__modal-content{margin-bottom:var(--spacing-big)}.cart-gift-options-view__modal .dropin-button{width:100%;text-align:center}.cart-gift-options-view__modal button:nth-child(2){margin-bottom:var(--spacing-xsmall)}.cart-gift-options-view .dropin-divider{display:none}.cart-gift-options-view .cart-gift-options-view__footer div{margin:0}.cart-gift-options-view .cart-gift-options-view__icon--success{display:grid;grid-template-columns:auto 1fr;gap:0 var(--spacing-xsmall);align-items:center}.cart-gift-options-view .cart-gift-options-view__icon--success svg{fill:var(--color-informational-800);margin-left:auto}.cart-gift-options-view .cart-gift-options-view__icon--success svg path:first-of-type{stroke:var(--color-informational-800)}.cart-gift-options-view .cart-gift-options-view__icon--success svg path:last-of-type{stroke:var(--color-neutral-50)}.cart-gift-options-view .dropin-textarea{padding:var(--spacing-xxsmall) var(--spacing-small);min-height:40px;height:40px}.cart-gift-options-view textarea:focus::placeholder{color:transparent}.cart-gift-options-view .dropin-textarea:not(:placeholder-shown)+.dropin-textarea__label--floating,.cart-gift-options-view .dropin-textarea:focus+.dropin-textarea__label--floating{display:none;opacity:0;z-index:-1}.cart-gift-options-view .dropin-textarea__label--floating{top:10px}.cart-gift-options-view__spinner{position:absolute;margin:0 auto;z-index:999;left:0;right:0;top:calc(50% - (var(--size) / 2));bottom:0}.cart-gift-options-view--loading{opacity:.4;pointer-events:none}.cart-gift-options-view .cart-gift-options-view--readonly .dropin-card.dropin-card--primary{border-radius:0}.cart-gift-options-view .cart-gift-options-view--readonly .cart-gift-options-readonly__header>span{color:var(--color-neutral-800);font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);cursor:pointer}.cart-gift-options-view.cart-gift-options-view--product .cart-gift-options-view--readonly p{margin:var(--spacing-xxsmall) 0;font:var(--type-body-2-strong-font);color:var(--color-neutral-800)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .dropin-card__content{gap:var(--spacing-small)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__header{display:flex;align-items:center;gap:var(--spacing-xsmall)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__checkboxes{display:grid;grid-template-columns:auto 1fr;gap:0 var(--spacing-xsmall);align-items:center}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly p{margin:0;padding:0}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__checkboxes svg{grid-column:1;grid-row:1;fill:var(--color-positive-800);color:var(--color-neutral-50)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__checkboxes svg>path:first-of-type{stroke:var(--color-positive-800)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__checkboxes p{grid-column:2;grid-row:1;color:var(--color-neutral-800);font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__checkboxes p:last-child{grid-column:2;grid-row:2;color:var(--color-neutral-700);font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__form{display:flex;flex-direction:column;gap:var(--spacing-small) 0;font:var(--type-body-2-strong-font);letter-spacing:var(--type-body-2-strong-letter-spacing);color:var(--color-neutral-800)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__form div:nth-child(2){display:grid;grid-template-columns:repeat(2,1fr);gap:var(--grid-1-gutters);justify-content:start}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__form div:nth-child(2) p span{display:block;margin-bottom:var(--spacing-xsmall)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__form div:nth-child(2) p span:first-child{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing)}.cart-gift-options-view.cart-gift-options-view--order .cart-gift-options-view--readonly .cart-gift-options-readonly__form div:last-child p:first-child{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);margin-bottom:var(--spacing-xsmall)}.cart-cart-summary-table{container-type:inline-size;container-name:cart-summary-table;width:100%}.cart-cart-summary-table__header{display:grid;grid-template-columns:3fr 1fr 1fr 1fr;gap:var(--spacing-small);padding:var(--spacing-small);border-bottom:var(--shape-border-width-1) solid var(--color-neutral-300);font:var(--type-body-1-emphasized-font);letter-spacing:var(--type-body-1-emphasized-letter-spacing);color:var(--color-neutral-800)}.cart-cart-summary-table__header-price,.cart-cart-summary-table__header-qty,.cart-cart-summary-table__header-subtotal{text-align:right}.cart-cart-summary-table__body{display:grid}.cart-cart-summary-table__row{display:grid;grid-template-columns:3fr 1fr 1fr 1fr;gap:var(--spacing-small);padding:var(--spacing-small);align-items:start;border-top:solid 1px var(--color-neutral-500)}.cart-cart-summary-table__row--updating{opacity:.4;pointer-events:none;position:relative}.cart-cart-summary-table__row--updating .cart-cart-summary-table__cell-qty-updater input{pointer-events:none}.cart-cart-summary-table__row--error{background-color:var(--color-alert-200)}.cart-cart-summary-table__cell-price,.cart-cart-summary-table__cell-qty,.cart-cart-summary-table__cell-subtotal{text-align:right;justify-self:end}.cart-cart-summary-table__cell-item{container-type:inline-size;container-name:cart-summary-table-item}.cart-cart-summary-table__mobile-label{display:none;font:var(--type-body-2-emphasized-font);margin-right:var(--spacing-small)}.cart-cart-summary-table__item-price{display:flex;flex-direction:column}.cart-cart-summary-table__item-price-tax-label{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);display:inline-block;color:var(--color-neutral-800)}.cart-cart-summary-table__item-subtotal{display:flex;flex-direction:column}.cart-cart-summary-table__item-subtotal-tax-label{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);display:inline-block;color:var(--color-neutral-800)}.cart-cart-summary-table__item-footer{display:grid;grid-template-columns:repeat(12,1fr);grid-column:1 / -1;align-items:start}.cart-cart-summary-table__item-actions{grid-column:11 / -1;justify-self:end}@container cart-summary-table (width < 768px){.cart-cart-summary-table__header{display:none}.cart-cart-summary-table__row{grid-template-columns:repeat(3,1fr);grid-template-areas:"item item item" "price qty subtotal";border-bottom:var(--shape-border-width-1) solid var(--color-neutral-300)}.cart-cart-summary-table__cell-item{grid-area:item}.cart-cart-summary-table__cell-price{grid-area:price;display:grid;text-align:left}.cart-cart-summary-table__cell-qty{grid-area:qty;display:grid;text-align:left}.cart-cart-summary-table__cell-subtotal{grid-area:subtotal;display:grid;text-align:left}.cart-cart-summary-table__mobile-label{display:inline}.cart-cart-summary-table__cell-price,.cart-cart-summary-table__cell-qty,.cart-cart-summary-table__cell-subtotal{justify-self:start;grid-template-rows:auto 1fr;gap:var(--spacing-xsmall);align-items:start}}.cart-cart-summary-table__skeleton{padding:var(--spacing-small)}.cart-cart-summary-table__skeleton .elsie-skeleton-row{margin-bottom:var(--spacing-small)}.cart-cart-summary-table__cell-qty-input{width:60px;padding:8px;border:1px solid var(--color-border, #ccc);border-radius:4px;text-align:center;font-size:var(--font-size-base, 14px);-webkit-appearance:textfield;-moz-appearance:textfield;appearance:textfield}.cart-cart-summary-table__cell-qty-input::-webkit-outer-spin-button,.cart-cart-summary-table__cell-qty-input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.cart-cart-summary-table__cell-qty-updater--disabled{opacity:.5;cursor:not-allowed;background-color:var(--color-disabled-background, #f5f5f5)}.cart-cart-summary-table__cell-qty-updater--error{border:1px solid var(--color-alert-800)}.cart-free-gift-selection__modal{width:min(960px,calc(100vw - 2rem));max-height:90vh;border-radius:12px;background:#fff}.cart-free-gift-selection__modal .dropin-modal__header{padding:1rem 1.5rem;border-bottom:1px solid #eee;font-size:2rem;font-weight:600}.cart-free-gift-selection__error-anchor{scroll-margin-top:.75rem;scroll-margin-bottom:.5rem}.cart-free-gift-selection__modal .dropin-modal__content{padding:1.25rem 1.5rem;max-height:calc(90vh - 120px);overflow-y:auto;overflow-x:hidden}.cart-free-gift-selection__rule{margin-bottom:1.5rem;border:1px solid #e5e7eb;border-radius:10px;padding:.875rem;background:#fcfcfd}.cart-free-gift-selection__rule:last-child{margin-bottom:0}.cart-free-gift-selection__rule-title{font:var( --type-body-1-strong-font, 600 1.125rem/1.4 var(--type-base-font-family, system-ui, sans-serif) );letter-spacing:var(--type-body-1-strong-letter-spacing, .04em);margin:0;color:var(--color-neutral-800, #1a1a1a)}.cart-free-gift-selection__rule-header{margin-bottom:.75rem;display:flex;flex-direction:column;gap:.25rem}.cart-free-gift-selection__rule-meta{margin:0;font-size:.8rem;color:#4b5563}.cart-free-gift-selection__rule-skus{margin:0;font-size:.75rem;color:#6b7280;word-break:break-word}.cart-free-gift-selection__grid{max-width:100%}.cart-free-gift-selection__grid.dropin-content-grid{overflow:visible}.cart-free-gift-selection__grid .dropin-content-grid__content{gap:var(--spacing-small, .75rem)}.cart-free-gift-selection__card-wrap{box-sizing:border-box;min-width:0;width:100%}.cart-free-gift-selection__card.dropin-product-item-card{height:100%;width:100%;min-width:0;border:1px solid #e5e7eb;border-radius:10px;padding:.75rem;background:#fafafa;transition:border-color .2s ease,box-shadow .2s ease;box-sizing:border-box;overflow:hidden}.cart-free-gift-selection__card.dropin-product-item-card:hover{border-color:#93c5fd}.cart-free-gift-selection__card--selected.dropin-product-item-card{border-color:#2563eb;background:#f0f7ff;box-shadow:0 0 0 1px #2563eb}.cart-free-gift-selection__card .dropin-product-item-card__image img{max-width:100%;height:auto}.cart-free-gift-selection__card .dropin-product-item-card__title,.cart-free-gift-selection__card .dropin-product-item-card__sku{min-width:0}.cart-free-gift-selection__card .dropin-product-item-card__action button{width:100%;min-width:0;box-sizing:border-box}.cart-free-gift-selection__image-placeholder{width:100%;aspect-ratio:1;max-width:200px;margin:auto;border-radius:8px;background:linear-gradient(135deg,#f3f4f6,#e5e7eb)}.cart-free-gift-selection__config-wrap{display:flex;flex-direction:column;gap:.5rem;width:100%}.cart-free-gift-selection__config-select{width:100%;border:1px solid #d1d5db;border-radius:6px;padding:.4rem .6rem;font-size:1.5rem;background:#fff}.cart-free-gift-selection__bundle-slot{display:flex;flex-direction:column;gap:.25rem;width:100%}.cart-free-gift-selection__bundle-slot-title{font-size:.8rem;font-weight:600;color:#374151}.cart-free-gift-selection__actions{display:flex;justify-content:flex-end;gap:.75rem;padding:1rem 1.5rem;border-top:1px solid #eee}.cart-free-gift-selection__actions--footer-only{justify-content:flex-end}.cart-free-gift-selection__actions button{background:transparent;border:1px solid #ccc;padding:.6rem 1.2rem;border-radius:999px}@media (max-width: 768px){.cart-free-gift-selection__modal{width:100vw;max-width:100vw;max-height:100vh;border-radius:0}.cart-free-gift-selection__modal .dropin-modal__header{padding:.875rem 1rem}.cart-free-gift-selection__modal .dropin-modal__content{padding:1rem;padding-bottom:max(5rem,calc(env(safe-area-inset-bottom,0px) + 3rem));max-height:calc(100vh - 104px);box-sizing:border-box;overscroll-behavior-y:contain}.cart-free-gift-selection__rules{padding-bottom:.5rem}.cart-free-gift-selection__grid .dropin-content-grid__content{grid-template-columns:1fr!important}.cart-free-gift-selection__card.dropin-product-item-card{padding:.625rem}}.cart-free-gift-selection__trigger{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem}.cart-free-gift-selection__trigger-hint{margin:0;max-width:28rem;color:var(--color-neutral-700, #4a4a4a);font:var( --type-body-2-default-font, 400 .875rem/1.4 var(--type-base-font-family, system-ui, sans-serif) )}.cart-free-gift-selection__added-message{margin-bottom:.75rem;padding:.6rem .75rem;border-radius:6px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}@keyframes fadeInScale{0%{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}.cart-cart-summary-table__item{display:grid;grid-template-columns:repeat(3,1fr);align-items:start;gap:var(--spacing-small)}.cart-cart-summary-table__item-details{display:flex;flex-direction:column;gap:var(--spacing-xsmall);grid-column:2 / span 2}.cart-cart-summary-table__item-image-wrapper{grid-column:1 / span 1}.cart-cart-summary-table__item-image-wrapper img{width:100%;height:auto;object-fit:cover}.cart-cart-summary-table__item-name{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing);color:var(--color-neutral-800)}.cart-cart-summary-table__item-name a{text-decoration:none;color:inherit}.cart-cart-summary-table__item-name a:hover{text-decoration:underline}.cart-cart-summary-table__sku{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);color:var(--color-neutral-700)}.cart-cart-summary-table__item-configurations{padding:0;margin:0;list-style:none;font:var(--type-body-2-strong-font);letter-spacing:var(--type-body-2-strong-letter-spacing)}.cart-cart-summary-table__item-configuration{display:flex;gap:var(--spacing-xsmall)}.cart-cart-summary-table__item-configuration-label{font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing);color:var(--color-neutral-700)}.cart-cart-summary-table__item-configuration-value{font:var(--type-details-caption-2-font);font-weight:var(--type-details-caption-2-font-weight);letter-spacing:var(--type-details-caption-2-letter-spacing);color:var(--color-neutral-800)}.cart-cart-summary-table__item-quantity-alert-text,.cart-cart-summary-table__item-quantity-warning-text{text-align:left;color:var(--color-alert-800);font:var(--type-details-caption-2-font);letter-spacing:var(--type-details-caption-2-letter-spacing)}.cart-cart-summary-table__item-qty{display:flex;flex-direction:column;gap:var(--spacing-xsmall);align-items:end}@container cart-summary-table (width < 768px){.cart-cart-summary-table__item-qty{align-items:start}}.cart-cart-summary-table__item-quantity-alert-wrapper,.cart-cart-summary-table__item-quantity-warning-wrapper{display:flex;align-items:center;gap:var(--spacing-xsmall);color:var(--color-alert-800)}.cart-cart-summary-table__item-quantity-alert-icon,.cart-cart-summary-table__item-quantity-warning-icon{fill:var(--color-warning-800);color:var(--color-neutral-50);flex-basis:16px}.cart-cart-summary-table__item-remove-button{display:flex;align-items:center;justify-content:center}', { styleId: "Cart" });
export {
  ba as CartSummaryGrid,
  je as CartSummaryList,
  Ia as CartSummaryTable,
  Ti as Coupons,
  Ca as EmptyCart,
  _i as EstimateShipping,
  De as FreeGiftSelection,
  si as FreeGiftSelectionLoader,
  ki as GiftCards,
  Ei as GiftOptions,
  _a as MiniCart,
  xa as OrderSummary,
  Dt as OrderSummaryLine,
  Vi as createDismissCallback,
  Fi as createDismissHandler,
  Bi as createUndoBanner,
  Wi as createUndoBannerActions,
  $i as createUndoCallback,
  Mi as createUndoHandler,
  Di as getIsUndoBeingRemoved
};
//# sourceMappingURL=containers.js.map
