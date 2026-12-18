/*! Copyright 2026 Adobe
All Rights Reserved. */
import { Slot as Ve, classes as q, debounce as yt } from "@dropins/tools/lib.js";
import { useText as J, Text as $a } from "@dropins/tools/i18n.js";
import * as H from "@dropins/tools/preact-bundle.js";
import { memo as Ta, useMemo as ye, jsx as n, Fragment as pe, forwardRef as _t, useImperativeHandle as At, jsxs as S, useRef as Te, useState as y, useCallback as D, useEffect as W, useId as ga } from "@dropins/tools/preact-bundle.js";
import { Checkbox as Da, Pagination as Xe, Card as Le, Header as Ue, LiveRegion as rt, InLineAlert as $e, Field as Ze, TextArea as Ct, InputDate as Bt, Picker as Ma, Input as nt, Skeleton as Ke, SkeletonRow as ce, Icon as na, Button as ve, Tag as ea, Modal as it, ProgressSpinner as st, IllustratedMessage as ra, InputPassword as da, Table as Lt, ToggleButton as xt, Image as Ra, Price as St, ContentGrid as Pt, StarRating as Ca } from "@dropins/tools/components.js";
import { events as Ba } from "@dropins/tools/event-bus.js";
import { c as ot, b as kt, getCompanyAddressBook as Nt, getAttributesForm as ca, i as It, getCustomerAddress as Et, deleteCompanyAddress as Vt, removeCustomerAddress as Tt, a as dt, getCustomerCompanyContext as Dt, g as wa, getCustomerRolePermissions as Mt, updateCustomerAddress as La, getCountries as Ft, setDefaultCompanyAddress as ba, updateCompanyAddress as Ot, createCompanyAddress as $t, createCustomerAddress as Rt, getStoreConfig as lt, updateCustomerPassword as Ht, getOrderHistoryList as zt, O as Zt, getCustomerPaymentTokens as Ut, deletePaymentToken as qt, d as jt, getCustomerReviews as Gt, getCustomer as ct, updateCustomer as xa, updateCustomerEmail as Wt, t as Yt, getAdminAssistanceActions as Jt } from "./api.js";
import { Fragment as Ha } from "@dropins/tools/preact.js";
import "@dropins/tools/fetch-graphql.js";
import "./fragments.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Xt = (e) => e.reduce((t, a) => ({ ...t, [a.name]: a.value }), {}), Kt = (e) => /^\d+$/.test(e), Qt = (e) => /^[a-zA-Z0-9\s]+$/.test(e), er = (e) => /^[a-zA-Z0-9]+$/.test(e), ar = (e) => /^[a-zA-Z]+$/.test(e), tr = (e) => /^[a-z0-9,!\#\$%&'\*\+\/=\?\^_`\{\|\}~-]+(\.[a-z0-9,!\#\$%&'\*\+\/=\?\^_`\{\|\}~-]+)*@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(e), rr = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && !isNaN(Date.parse(e)), nr = (e, t, a) => {
  const r = new Date(e).getTime() / 1e3;
  return !(isNaN(r) || r < 0 || t !== void 0 && r < t || a !== void 0 && r > a);
}, za = (e) => !e || isNaN(Number(e)) ? "" : new Date(parseInt(e, 10) * 1e3).toISOString().split("T")[0], ir = (e) => /^(https?|ftp):\/\/(([A-Z0-9]([A-Z0-9_-]*[A-Z0-9]|))(\.[A-Z0-9]([A-Z0-9_-]*[A-Z0-9]|))*)(:(\d+))?(\/[A-Z0-9~](([A-Z0-9_~-]|\.)*[A-Z0-9~]|))*\/?(.*)?$/i.test(e), sr = (e, t, a) => {
  const r = e.length;
  return r >= t && r <= a;
}, ya = (e, t, a, r) => {
  var i, s;
  const { requiredFieldError: l, lengthTextError: o, numericError: u, alphaNumWithSpacesError: m, alphaNumericError: c, alphaError: p, emailError: B, dateError: _, urlError: g, dateLengthError: w } = a, v = t == null ? void 0 : t.customUpperCode, f = { [v]: "" };
  if (r[v] && delete r[v], t != null && t.required && (!e || e === "false")) return { [v]: l };
  if (!(t != null && t.required) && !e || !((i = t == null ? void 0 : t.validateRules) != null && i.length)) return f;
  const A = Xt(t == null ? void 0 : t.validateRules), C = A.MIN_TEXT_LENGTH ?? 1, b = A.MAX_TEXT_LENGTH ?? 255, E = A.DATE_RANGE_MIN, d = A.DATE_RANGE_MAX;
  if (!sr(e, +C, +b) && !(E || d)) return { [v]: o.replace("{min}", C).replace("{max}", b) };
  if (!nr(e, +E, +d) && (E || d)) return { [v]: w.replace("{min}", za(E)).replace("{max}", za(d)) };
  const L = { numeric: { validate: Kt, error: u }, "alphanum-with-spaces": { validate: Qt, error: m }, alphanumeric: { validate: er, error: c }, alpha: { validate: ar, error: p }, email: { validate: tr, error: B }, date: { validate: rr, error: _ }, url: { validate: ir, error: g } }[A.INPUT_VALIDATION];
  return L && !L.validate(e) && !((s = r[v]) != null && s.length) ? { [v]: L.error } : f;
}, ut = (e) => {
  switch (e) {
    case "on":
    case "true":
    case 1:
    case "1":
      return !0;
    case "0":
    case "off":
    case "false":
    case 0:
      return !1;
    default:
      return !1;
  }
}, or = ["true", "false", "yes", "on", "off"], dr = { firstName: "", lastName: "", nickname: "", city: "", company: "", countryCode: "", addressType: "", addressTypeShipping: "", addressTypeBilling: "", isDefault: "", region: "", regionCode: "", regionId: "", id: "", telephone: "", vatId: "", postcode: "", defaultShipping: "", defaultBilling: "", street: "", saveAddressBook: "", prefix: "", middleName: "", fax: "", suffix: "", uid: "" }, lr = (e) => {
  const t = {}, a = {};
  for (const r in e) if (Object.prototype.hasOwnProperty.call(e, r)) {
    const i = e[r], s = r.match(/^(.*)Multiline_(\d+)$/);
    if (s) {
      const l = s[1], o = parseInt(s[2], 10);
      a[l] || (a[l] = []), a[l].push({ index: o, value: i });
    } else Object.keys(e).filter((l) => l.startsWith(`${r}Multiline_`)).length > 0 ? a[r] = [{ index: 1, value: i }] : t[r] = i;
  }
  for (const r in a) if (Object.prototype.hasOwnProperty.call(a, r)) {
    const i = a[r];
    i.sort((s, l) => s.index - l.index), t[r] = i.map((s) => s.value);
  }
  return t;
}, cr = (e) => {
  const t = {}, a = [];
  for (const r in e) {
    const i = or.includes(e[r]) ? ut(e[r]) : e[r];
    Object.prototype.hasOwnProperty.call(e, r) && (Object.prototype.hasOwnProperty.call(dr, r) ? t[r] = i : a.push({ code: dt(r), value: i }));
  }
  return { ...t, customAttributes: a };
}, ua = (e, t = !1) => {
  const a = ot(e, "camelCase", { firstname: "firstName", lastname: "lastName", middlename: "middleName" }), r = cr(lr(a));
  if (!t) return r;
  const [i, s] = r.region ? r.region.split(",") : [];
  return { ...r, region: { regionCode: i, ...s && { regionId: +s } } };
}, la = (e) => {
  if (!e.current) return {};
  const t = e.current.elements;
  return Array.from(t).reduce((a, r) => (r.name && (a[r.name] = r.type === "checkbox" ? r.checked : r.value), a), {});
}, Za = (e, t) => Object.keys(e).length ? Object.keys(e).every((a) => a in t && t[a] !== "") : !1, ha = (e) => typeof e == "function", ur = (e) => e.reduce((t, { customUpperCode: a, required: r, defaultValue: i }) => (r && a && (t.initialData[a] = i || "", t.errorList[a] = ""), t), { initialData: {}, errorList: {} }), Ua = (e) => Object.keys(e).length > 0, pr = ({ fieldsConfig: e, onSubmit: t, onChange: a, setInputChange: r, formName: i }) => {
  const s = J({ requiredFieldError: "Account.FormText.requiredFieldError", lengthTextError: "Account.FormText.lengthTextError", numericError: "Account.FormText.numericError", alphaNumWithSpacesError: "Account.FormText.alphaNumWithSpacesError", alphaNumericError: "Account.FormText.alphaNumericError", alphaError: "Account.FormText.alphaError", emailError: "Account.FormText.emailError", dateError: "Account.FormText.dateError", dateLengthError: "Account.FormText.dateLengthError", urlError: "Account.FormText.urlError" }), l = Te(null), [o, u] = y({}), [m, c] = y({}), [p, B] = y({}), [_, g] = y(!0), [w, v] = y(!1), [f, A] = y(!1), [C, b] = y(!0), [E, d] = y(!1), L = D((N = !1) => {
    let P = !0;
    const h = { ...m };
    let I = null;
    for (const [$, F] of Object.entries(o)) {
      const U = e == null ? void 0 : e.find((X) => X.customUpperCode.includes($)), de = ya(F.toString(), U, s, h);
      de[$] && (Object.assign(h, de), P = !1), I || (I = Object.keys(h).find((X) => h[X]) || null);
    }
    if (N || c(h), I && l.current && !N) {
      const $ = l.current.elements.namedItem(I);
      $ == null || $.focus();
    }
    return P;
  }, [m, e, o, s]), x = D((N, P, h, I, $) => {
    const F = { ...la(l), ...$ || {}, [P]: N, ...P.includes("countryCode") ? { region: "" } : {} }, U = { data: ua(F, !0), isDataValid: Za(h, F) };
    d(U.isDataValid), L(!0), ["selectedShippingAddress", "selectedBillingAddress"].includes(i) && sessionStorage.setItem(`${i}_addressData`, JSON.stringify(U)), a == null || a(U, {}, I);
  }, [L, i, a]);
  W(() => {
    if (e != null && e.length) {
      const { initialData: N, errorList: P } = ur(e);
      u((h) => ({ ...N, ...h })), c(P), B(P);
    }
  }, [JSON.stringify(e)]), W(() => {
    if (f) return;
    const N = la(l), P = sessionStorage.getItem(`${i}_addressData`);
    if (Ua(o) && Ua(p)) {
      let h = {};
      const I = Za(p, o);
      P ? h = JSON.parse(P).data : h = ua(N, !0) ?? {}, a == null || a({ data: h, isDataValid: I }, {}, null), d(I), A(!0);
    }
  }, [o, p]), W(() => {
    var N;
    if (!C) return;
    const P = la(l), h = !!(P != null && P.countryCode), I = !!((N = P == null ? void 0 : P.region) != null && N.length);
    P && h && !I && ha(a) && x(P == null ? void 0 : P.region, "region", p, null);
  }, [C, _, e, l, a, x, p, w]);
  const T = D((N, P) => {
    const { name: h, value: I, type: $, checked: F } = N == null ? void 0 : N.target, U = $ === "checkbox" ? F : I, de = $ === "checkbox" && h === "addressTypeShipping" && F ? { addressTypeBilling: !1 } : $ === "checkbox" && h === "addressTypeBilling" && F ? { addressTypeShipping: !1 } : {};
    u((z) => {
      const K = { ...z, ...de, [h]: U };
      return h === "countryCode" && (K.region = "", g(!0), v(!1)), K;
    }), r == null || r({ ...de, [h]: U }), A(!0);
    const X = e == null ? void 0 : e.find((z) => z.customUpperCode.includes(h)), V = P ? { ...P } : { ...m };
    if (X) {
      const z = ya(U.toString(), X, s, V);
      z && Object.assign(V, z), c(V);
    }
    x(U, h, p, N, de);
  }, [r, e, m, s, x, p, _]), O = D((N) => {
    const { name: P } = N == null ? void 0 : N.target, h = e == null ? void 0 : e.find((I) => I.customUpperCode === P);
    P === "region" && h != null && h.options.length && b(!1), b(P === "countryCode");
  }, []), k = D((N, P) => {
    const { name: h, value: I, type: $, checked: F } = N == null ? void 0 : N.target, U = $ === "checkbox" ? F : I, de = e == null ? void 0 : e.find((X) => X.customUpperCode === h);
    if (de) {
      const X = P ? { ...P } : { ...m }, V = ya(U.toString(), de, s, X);
      V && Object.assign(X, V), c(X);
    }
  }, [m, e, s]), Z = D((N) => {
    N.preventDefault();
    const P = L();
    t == null || t(N, P);
  }, [L, t]);
  return { isDataValid: E, formData: o, errors: m, formRef: l, handleInputChange: T, onFocus: O, handleBlur: k, handleSubmit: Z, handleValidationSubmit: L };
};
var Oe = ((e) => (e.BOOLEAN = "BOOLEAN", e.DATE = "DATE", e.DATETIME = "DATETIME", e.DROPDOWN = "DROPDOWN", e.FILE = "FILE", e.GALLERY = "GALLERY", e.HIDDEN = "HIDDEN", e.IMAGE = "IMAGE", e.MEDIA_IMAGE = "MEDIA_IMAGE", e.MULTILINE = "MULTILINE", e.MULTISELECT = "MULTISELECT", e.PRICE = "PRICE", e.SELECT = "SELECT", e.TEXT = "TEXT", e.TEXTAREA = "TEXTAREA", e.UNDEFINED = "UNDEFINED", e.VISUAL = "VISUAL", e.WEIGHT = "WEIGHT", e.EMPTY = "", e))(Oe || {});
const mr = { firstname: "given-name", middlename: "additional-name", lastname: "family-name", email: "email" }, gr = (e) => mr[e], hr = Ta(({ loading: e, values: t, fields: a = [], errors: r, className: i = "", onChange: s, onBlur: l, onFocus: o, slots: u, fieldIdPrefix: m }) => {
  const c = `${i}__field`, p = ye(() => Object.fromEntries(a.flatMap((d) => [[`${d.code}.label`, `Account.AddressForm.fields.${d.code}.label`], [`${d.code}.placeholder`, `Account.AddressForm.fields.${d.code}.placeholder`]])), [a]), B = J(p), _ = (d) => d.forceLabel ? d.label : B[`${d.code}.label`] || d.label, g = (d) => `${_(d)} ${d.required ? "*" : ""}`, w = (d) => B[`${d.code}.placeholder`] || d.label, v = (d, L) => {
    if (!(u != null && u[`AddressFormInput_${d.code}`])) return;
    const x = { inputName: d.customUpperCode, handleOnChange: s, handleOnBlur: l, handleOnFocus: o, errorMessage: L, errors: r, config: d };
    return n(Ve, { "data-testid": `addressFormInput_${d.code}`, name: `AddressFormInput_${d.code}`, slot: u[`AddressFormInput_${d.code}`], context: x }, d.id);
  }, f = (d, L, x) => {
    var T;
    const O = d.defaultValue ?? ((T = d.options.find((k) => k.isDefault)) == null ? void 0 : T.value) ?? L ?? d.defaultValue;
    return n(pe, { children: v(d, x) ?? n(Ze, { error: x, className: q([c, `${c}--${d.id}`, [`${c}--${d.id}-hidden`, d.isHidden], d.className]), "data-testid": `${i}--${d.id}`, disabled: e || d.disabled, children: n(Ma, { "aria-label": _(d), "aria-required": d.required ? "true" : "false", id: m ? `${m}_${d.code}` : d.code, required: d == null ? void 0 : d.required, name: d.customUpperCode, floatingLabel: g(d), placeholder: w(d), options: d.options, onBlur: l, onFocus: o, handleSelect: s, defaultValue: O, value: O, disabled: e || d.disabled }) }, d.id) });
  }, A = (d, L, x) => n(pe, { children: v(d, x) ?? n(Ze, { error: x, className: q([c, `${c}--${d.id}`, [`${c}--${d.id}-hidden`, d.isHidden], d.className]), "data-testid": `${i}--${d.id}`, disabled: e || d.disabled, children: n(nt, { "aria-label": _(d), "aria-required": d.required ? "true" : "false", id: m ? `${m}_${d.code}` : d.code, type: "text", name: d.customUpperCode, autoComplete: gr(d.code), value: L ?? d.defaultValue, placeholder: w(d), floatingLabel: g(d), onBlur: l, onFocus: o, onChange: s, disabled: e || d.disabled }) }, d.id) }), C = (d, L, x) => n(pe, { children: v(d, x) ?? n(Ze, { error: x, className: q([c, `${c}--${d.id}`, [`${c}--${d.id}-hidden`, d.isHidden], d.className]), "data-testid": `${i}--${d.id}`, disabled: e || d.disabled, children: n(Bt, { "aria-label": _(d), "aria-required": d.required ? "true" : "false", id: m ? `${m}_${d.code}` : d.code, type: "text", name: d.customUpperCode, value: L || d.defaultValue, placeholder: w(d), floatingLabel: g(d), onBlur: l, onChange: s, disabled: e || d.disabled }) }, d.id) }), b = (d, L, x) => n(pe, { children: v(d, x) ?? n(Ze, { error: x, className: q([c, `${c}--${d.id}`, [`${c}--${d.id}-hidden`, d.isHidden], d.className]), "data-testid": `${i}--${d.id}`, disabled: e || d.disabled || (d == null ? void 0 : d.isHidden), children: n(Da, { "aria-label": _(d), "aria-required": d.required ? "true" : "false", "aria-hidden": d.isHidden, tabindex: d != null && d.isHidden ? -1 : 0, id: m ? `${m}_${d.code}` : d.code, name: d.customUpperCode, checked: typeof L == "boolean" ? L : !!d.defaultValue, placeholder: w(d), label: g(d), onBlur: l, onChange: s, disabled: e || d.disabled || (d == null ? void 0 : d.isHidden) }) }, d.id) }), E = (d, L, x) => n(pe, { children: v(d, x) ?? n(Ze, { error: x, className: q([c, `${c}--${d.id}`, [`${c}--${d.id}-hidden`, d.isHidden], d.className]), "data-testid": `${i}--${d.id}`, disabled: e || d.disabled, children: n(Ct, { "aria-label": _(d), "aria-required": d.required ? "true" : "false", id: m ? `${m}_${d.code}` : d.code, type: "text", name: d.customUpperCode, value: L ?? d.defaultValue, label: g(d), onBlur: l, onChange: s, disabled: e || d.disabled }) }, d.id) });
  return a.length ? n(pe, { children: a.map((d) => {
    const L = r == null ? void 0 : r[d.customUpperCode], x = t == null ? void 0 : t[d.customUpperCode];
    switch (d.fieldType) {
      case Oe.TEXT:
        return d.options.length ? f(d, x, L) : A(d, x, L);
      case Oe.MULTILINE:
        return A(d, x, L);
      case Oe.SELECT:
        return f(d, x, L);
      case Oe.DATE:
        return C(d, x, L);
      case Oe.BOOLEAN:
        return b(d, x, L);
      case Oe.TEXTAREA:
        return E(d, x, L);
      default:
        return null;
    }
  }) }) : null;
}), ia = ({ testId: e, withCard: t = !0 }) => {
  const a = S(Ke, { "data-testid": e || "skeletonLoader", children: [n(ce, { variant: "heading", size: "xlarge", fullWidth: !1, lines: 1 }), n(ce, { variant: "heading", size: "xlarge", fullWidth: !0, lines: 1 }), n(ce, { variant: "heading", size: "xlarge", fullWidth: !0, lines: 1 })] });
  return t ? a : n(Le, { variant: "secondary", className: q(["account-account-loaders", "account-account-loaders--card-loader"]), children: a });
}, fr = () => S(Ke, { "data-testid": "addressFormLoader", children: [n(ce, { variant: "heading", size: "medium" }), n(ce, { variant: "empty", size: "medium" }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large", fullWidth: !0 }), n(ce, { size: "large", fullWidth: !0, lines: 3 }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large" }), n(ce, { size: "large", fullWidth: !0 })] }), vr = () => n(Ke, { "data-testid": "addressActionsLoader", className: "account-account-loaders--address-actions-loader", children: n(ce, { size: "medium" }) }), pt = Ta(_t(({ setInputChange: e, showFormLoader: t, slots: a, name: r, loading: i, children: s, className: l = "defaultForm", fieldsConfig: o, onSubmit: u, onChange: m, forwardFormRef: c, regionOptions: p, showSaveCheckBox: B, handleSaveCheckBoxAddress: _, saveCheckBoxAddress: g, fieldIdPrefix: w }) => {
  const v = J({ saveAddressBook: "Account.AddressForm.formText.saveAddressBook" }), { isDataValid: f, formData: A, errors: C, formRef: b, handleInputChange: E, handleBlur: d, handleSubmit: L, handleValidationSubmit: x, onFocus: T } = pr({ fieldsConfig: o, onSubmit: u, onChange: m, setInputChange: e, formName: r });
  return At(c, () => {
    const O = la(b);
    return { handleValidationSubmit: x, requestSubmit: () => {
      var k;
      (k = b.current) == null || k.requestSubmit();
    }, formData: ua(O, !0), isDataValid: f };
  }), t || !(o != null && o.length) ? n(fr, {}) : S("form", { className: q(["account-form", l]), onSubmit: L, name: r, ref: b, children: [n(hr, { className: l, loading: i, fields: o, onChange: E, onBlur: d, errors: C, values: A, onFocus: T, slots: a, fieldIdPrefix: w }), a != null && a.AddressFormInputs ? n(Ve, { "data-testid": "addressFormInputs", name: "AddressFormInputs", slot: a.AddressFormInputs, context: { formActions: { handleChange: E } } }) : null, B ? n("div", { className: "account-address-form--saveAddressBook", children: n(Da, { "data-testid": "testSaveAddressBook", name: "saveAddressBook", label: v.saveAddressBook, checked: g, onChange: (O) => {
    E(O), _ == null || _(O);
  } }) }) : null, s] });
})), qa = (e, t, a = {}, r = "editButton") => {
  const i = r === "removeButton", s = { shippingAndBilling: { edit: a.editAddressAriaLabelShippingAndBilling, remove: a.removeAddressAriaLabelShippingAndBilling }, shipping: { edit: a.editAddressAriaLabelShipping, remove: a.removeAddressAriaLabelShipping }, billing: { edit: a.editAddressAriaLabelBilling, remove: a.removeAddressAriaLabelBilling }, default: { edit: a.editAddressAriaLabelDefault, remove: a.removeAddressAriaLabelDefault } };
  let l = "default";
  return e && t ? l = "shippingAndBilling" : e ? l = "shipping" : t && (l = "billing"), i ? s[l].remove : s[l].edit;
}, Sa = ({ slots: e, selectable: t, selectShipping: a, selectBilling: r, variant: i = "secondary", minifiedView: s, keysSortOrder: l, addressData: o, loading: u, setAddressId: m, handleRenderModal: c, handleRenderForm: p, isB2BFlow: B, permissions: _ }) => {
  const g = ga(), w = s ? "minifiedView" : "fullSizeView", v = J({ actionRemove: `Account.${w}.Addresses.addressCard.actionRemove`, actionEdit: `Account.${w}.Addresses.addressCard.actionEdit`, cardLabelShipping: `Account.${w}.Addresses.addressCard.cardLabelShipping`, cardLabelBilling: `Account.${w}.Addresses.addressCard.cardLabelBilling`, cardLabelDefaultShipping: `Account.${w}.Addresses.addressCard.cardLabelDefaultShipping`, cardLabelDefaultBilling: `Account.${w}.Addresses.addressCard.cardLabelDefaultBilling`, defaultLabelText: `Account.${w}.Addresses.addressCard.defaultLabelText`, editAddressAriaLabelDefault: `Account.${w}.Addresses.addressCard.ariaLabel.editButton.default`, editAddressAriaLabelShipping: `Account.${w}.Addresses.addressCard.ariaLabel.editButton.shipping`, editAddressAriaLabelBilling: `Account.${w}.Addresses.addressCard.ariaLabel.editButton.billing`, editAddressAriaLabelShippingAndBilling: `Account.${w}.Addresses.addressCard.ariaLabel.editButton.shippingAndBilling`, removeAddressAriaLabelDefault: `Account.${w}.Addresses.addressCard.ariaLabel.removeButton.default`, removeAddressAriaLabelShipping: `Account.${w}.Addresses.addressCard.ariaLabel.removeButton.shipping`, removeAddressAriaLabelBilling: `Account.${w}.Addresses.addressCard.ariaLabel.removeButton.billing`, removeAddressAriaLabelShippingAndBilling: `Account.${w}.Addresses.addressCard.ariaLabel.removeButton.shippingAndBilling` }), f = v.cardLabelBilling.toLocaleUpperCase(), A = v.cardLabelShipping.toLocaleUpperCase(), C = v.defaultLabelText.toLocaleUpperCase(), b = B ? v.cardLabelDefaultShipping.toLocaleUpperCase() : A, E = B ? v.cardLabelDefaultBilling.toLocaleUpperCase() : f, d = ye(() => {
    const P = { shippingLabel: A, billingLabel: f, hideShipping: !1, hideBilling: !1 };
    return t ? a && !r ? { shippingLabel: C, billingLabel: C, hideShipping: !1, hideBilling: !0 } : r && !a ? { shippingLabel: C, billingLabel: C, hideShipping: !0, hideBilling: !1 } : P : P;
  }, [f, C, A, r, a, t]), L = D(() => {
    m == null || m(o == null ? void 0 : o.id), c == null || c();
  }, [c, o == null ? void 0 : o.id, m]), x = D(() => {
    m == null || m(o == null ? void 0 : o.id), p == null || p();
  }, [p, o == null ? void 0 : o.id, m]), T = ye(() => {
    if (!l || !o) return [];
    const { region: P, ...h } = o, I = { ...h, ...P || {} }, $ = l.filter(({ name: F }) => I[F]).map((F) => ({ name: F.name, orderNumber: F.orderNumber, value: I[F.name], label: F.label }));
    return I.nickname && !$.some(({ name: F }) => F === "nickname") && $.push({ name: "nickname", orderNumber: Number.MAX_SAFE_INTEGER, value: I.nickname, label: null }), $;
  }, [o, l]), { shippingLabel: O, billingLabel: k, hideShipping: Z, hideBilling: N } = d;
  return n(Le, { variant: i, className: "account-address-card", "data-testid": "addressCard", children: u ? n(ia, {}) : S(pe, { children: [S("div", { className: "account-address-card__action", children: [c && (!B || _ != null && _.canDeleteAddress) ? n(ve, { type: "button", variant: "tertiary", onClick: L, "data-testid": "removeButton", "aria-label": qa(o == null ? void 0 : o.defaultShipping, o == null ? void 0 : o.defaultBilling, v, "removeButton"), "aria-describedby": g, children: v.actionRemove }) : null, p && (!B || _ != null && _.canEditAddress || _ != null && _.canSetDefaultAddress) ? n(ve, { type: "button", variant: "tertiary", onClick: x, className: "account-address-card__action--editbutton", "data-testid": "editButton", "aria-label": qa(o == null ? void 0 : o.defaultShipping, o == null ? void 0 : o.defaultBilling, v, "editButton"), "aria-describedby": g, children: v.actionEdit }) : null] }), n("div", { className: "account-address-card__description", id: g, children: e != null && e.AddressCard ? n(Ve, { name: "AddressCard", slot: e == null ? void 0 : e.AddressCard, context: { addressData: T } }) : n(pe, { children: T.map((P, h) => {
    const I = P.label ? `${P.label}: ${P == null ? void 0 : P.value}` : P == null ? void 0 : P.value;
    return n("p", { "data-testid": `${P.name}_${h}`, children: I }, h);
  }) }) }), (o != null && o.defaultShipping || o != null && o.defaultBilling) && !t ? S("div", { className: "account-address-card__labels", children: [o != null && o.defaultShipping ? n(ea, { label: b }) : null, o != null && o.defaultBilling ? n(ea, { label: E }) : null] }) : null, t ? S("div", { className: "account-address-card__labels", children: [!Z && o != null && o.defaultShipping ? n(ea, { label: O }) : null, !N && o != null && o.defaultBilling ? n(ea, { label: k }) : null] }) : null] }) });
}, wr = (e) => H.createElement("svg", { id: "Icon_Add_Base", "data-name": "Icon \\u2013 Add \\u2013 Base", xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", ...e }, H.createElement("g", { id: "Large" }, H.createElement("rect", { id: "Placement_area", "data-name": "Placement area", width: 24, height: 24, fill: "#fff", opacity: 0 }), H.createElement("g", { id: "Add_icon", "data-name": "Add icon", transform: "translate(9.734 9.737)" }, H.createElement("line", { vectorEffect: "non-scaling-stroke", id: "Line_579", "data-name": "Line 579", y2: 12.7, transform: "translate(2.216 -4.087)", fill: "none", stroke: "currentColor" }), H.createElement("line", { vectorEffect: "non-scaling-stroke", id: "Line_580", "data-name": "Line 580", x2: 12.7, transform: "translate(-4.079 2.263)", fill: "none", stroke: "currentColor" })))), br = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { d: "M3.375 7.38672C3.09886 7.38672 2.875 7.61058 2.875 7.88672C2.875 8.16286 3.09886 8.38672 3.375 8.38672V7.38672ZM5.88409 8.38672C6.16023 8.38672 6.38409 8.16286 6.38409 7.88672C6.38409 7.61058 6.16023 7.38672 5.88409 7.38672V8.38672ZM3.375 11.1836C3.09886 11.1836 2.875 11.4075 2.875 11.6836C2.875 11.9597 3.09886 12.1836 3.375 12.1836V11.1836ZM5.88409 12.1836C6.16023 12.1836 6.38409 11.9597 6.38409 11.6836C6.38409 11.4075 6.16023 11.1836 5.88409 11.1836V12.1836ZM3.375 15.6133C3.09886 15.6133 2.875 15.8371 2.875 16.1133C2.875 16.3894 3.09886 16.6133 3.375 16.6133V15.6133ZM5.88409 16.6133C6.16023 16.6133 6.38409 16.3894 6.38409 16.1133C6.38409 15.8371 6.16023 15.6133 5.88409 15.6133V16.6133ZM8.52059 16.4182C8.51422 16.6942 8.73286 16.9232 9.00893 16.9296C9.285 16.9359 9.51396 16.7173 9.52032 16.4412L8.52059 16.4182ZM9.19302 14.8261L8.70612 14.7124C8.70434 14.72 8.70274 14.7277 8.70132 14.7354L9.19302 14.8261ZM11.2762 13.3887L11.4404 13.8611L11.4499 13.8576L11.2762 13.3887ZM12.3195 13.1013C12.4035 12.8382 12.2583 12.5569 11.9953 12.4729C11.7322 12.3889 11.4509 12.5341 11.3669 12.7971L12.3195 13.1013ZM15.7342 16.4412C15.7406 16.7173 15.9695 16.9359 16.2456 16.9296C16.5217 16.9232 16.7403 16.6942 16.734 16.4182L15.7342 16.4412ZM16.0615 14.8261L16.5532 14.7354C16.5518 14.7277 16.5502 14.72 16.5484 14.7124L16.0615 14.8261ZM13.9784 13.3887L13.8046 13.8577L13.8142 13.861L13.9784 13.3887ZM13.8877 12.7971C13.8037 12.5341 13.5223 12.3889 13.2593 12.4729C12.9962 12.5569 12.8511 12.8382 12.9351 13.1013L13.8877 12.7971ZM10.9023 10.418L11.4023 10.418V10.418H10.9023ZM11.2309 8.60993L11.6861 8.81678L11.6861 8.81678L11.2309 8.60993ZM12.0518 12.7684L11.7218 13.1441L11.7682 13.1848L11.823 13.213L12.0518 12.7684ZM13.202 12.7684L13.4308 13.213L13.4787 13.1884L13.5203 13.1541L13.202 12.7684ZM3.375 8.38672H5.88409V7.38672H3.375V8.38672ZM3.375 12.1836H5.88409V11.1836H3.375V12.1836ZM3.375 16.6133H5.88409V15.6133H3.375V16.6133ZM6.41058 2.375H18.844V1.375H6.41058V2.375ZM18.844 2.375C19.4866 2.375 20.125 2.99614 20.125 3.9225H21.125C21.125 2.57636 20.1627 1.375 18.844 1.375V2.375ZM20.125 3.9225V20.0775H21.125V3.9225H20.125ZM20.125 20.0775C20.125 20.9945 19.485 21.625 18.844 21.625V22.625C20.1643 22.625 21.125 21.4105 21.125 20.0775H20.125ZM18.844 21.625H6.41058V22.625H18.844V21.625ZM6.41058 21.625C5.76792 21.625 5.12955 21.0039 5.12955 20.0775H4.12955C4.12955 21.4236 5.09185 22.625 6.41058 22.625V21.625ZM5.12955 20.0775V3.9225H4.12955V20.0775H5.12955ZM5.12955 3.9225C5.12955 3.0055 5.76956 2.375 6.41058 2.375V1.375C5.0902 1.375 4.12955 2.5895 4.12955 3.9225H5.12955ZM9.52032 16.4412C9.53194 15.9373 9.59014 15.4295 9.68473 14.9168L8.70132 14.7354C8.59869 15.2917 8.53362 15.853 8.52059 16.4182L9.52032 16.4412ZM9.67993 14.9397C9.69157 14.8899 9.78099 14.7261 10.1128 14.496C10.4223 14.2813 10.8711 14.0589 11.4404 13.861L11.112 12.9165C10.4856 13.1343 9.94827 13.3931 9.54284 13.6743C9.15974 13.94 8.80542 14.2871 8.70612 14.7124L9.67993 14.9397ZM11.4499 13.8576C11.5852 13.8074 11.7547 13.7102 11.8933 13.6105C11.9656 13.5584 12.0441 13.4954 12.1133 13.4247C12.1723 13.3646 12.2709 13.2534 12.3195 13.1013L11.3669 12.7971C11.3809 12.7532 11.3985 12.7277 11.4022 12.7225C11.407 12.7157 11.4073 12.7164 11.3993 12.7246C11.3827 12.7416 11.3525 12.7676 11.3092 12.7988C11.2674 12.8288 11.222 12.8575 11.1805 12.8808C11.1363 12.9057 11.1089 12.9175 11.1024 12.9199L11.4499 13.8576ZM16.734 16.4182C16.7209 15.853 16.6559 15.2917 16.5532 14.7354L15.5698 14.9168C15.6644 15.4295 15.7226 15.9373 15.7342 16.4412L16.734 16.4182ZM16.5484 14.7124C16.4491 14.2871 16.0948 13.94 15.7117 13.6743C15.3063 13.3931 14.769 13.1343 14.1426 12.9165L13.8142 13.861C14.3834 14.0589 14.8322 14.2813 15.1417 14.496C15.4736 14.7261 15.563 14.8899 15.5746 14.9397L16.5484 14.7124ZM14.1521 12.9199C14.1456 12.9175 14.1183 12.9057 14.074 12.8808C14.0325 12.8575 13.9871 12.8288 13.9453 12.7988C13.9021 12.7676 13.8719 12.7416 13.8552 12.7246C13.8472 12.7164 13.8476 12.7157 13.8524 12.7225C13.856 12.7277 13.8736 12.7532 13.8877 12.7971L12.9351 13.1013C12.9836 13.2534 13.0823 13.3646 13.1412 13.4247C13.2105 13.4954 13.2889 13.5584 13.3612 13.6105C13.4999 13.7102 13.6694 13.8074 13.8046 13.8576L14.1521 12.9199ZM11.4023 10.418C11.4023 9.83385 11.4811 9.26803 11.6861 8.81678L10.7757 8.40309C10.4878 9.03666 10.4023 9.76284 10.4023 10.418H11.4023ZM11.6861 8.81678C11.8053 8.55448 12.0796 8.38672 12.5813 8.38672V7.38672C11.8704 7.38672 11.1213 7.6426 10.7757 8.40309L11.6861 8.81678ZM12.5813 8.38672C13.087 8.38672 13.4614 8.60522 13.5777 8.83539L14.4703 8.38448C14.1169 7.685 13.2884 7.38672 12.5813 7.38672V8.38672ZM13.5777 8.83539C13.7606 9.19738 13.8523 9.72518 13.8523 10.418H14.8523C14.8523 9.66433 14.757 8.95213 14.4703 8.38448L13.5777 8.83539ZM12.5813 12.4492C12.5364 12.4492 12.5158 12.4464 12.5087 12.4451C12.5046 12.4444 12.5042 12.4442 12.5008 12.4428C12.4922 12.4391 12.4782 12.4321 12.438 12.4096C12.4018 12.3893 12.3471 12.358 12.2805 12.3238L11.823 13.213C11.8698 13.2371 11.9055 13.2576 11.9494 13.2821C11.9893 13.3045 12.0449 13.3354 12.1079 13.3623C12.2569 13.426 12.403 13.4492 12.5813 13.4492V12.4492ZM12.3817 12.3927C11.8273 11.9058 11.4022 11.3083 11.4023 10.418L10.4023 10.4179C10.4022 11.6973 11.0412 12.5462 11.7218 13.1441L12.3817 12.3927ZM13.8523 10.418C13.8523 11.3319 13.4575 11.9093 12.8838 12.3828L13.5203 13.1541C14.2611 12.5427 14.8523 11.7035 14.8523 10.418H13.8523ZM12.9733 12.3238C12.7638 12.4316 12.717 12.4492 12.5813 12.4492V13.4492C12.9639 13.4492 13.1869 13.3385 13.4308 13.213L12.9733 12.3238Z", fill: "currentColor" })), yr = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M2.00718 5H22.1507C22.7047 5 23.1579 5.45323 23.1579 6.00718V7.51794C23.1579 7.51794 1.01007 7.58844 1 7.55823V6.00718C1 5.45323 1.45323 5 2.00718 5Z", stroke: "currentColor", strokeWidth: 1 }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M23.1579 9.78409V18.3451C23.1579 18.899 22.7047 19.3523 22.1507 19.3523H2.00718C1.45323 19.3523 1 18.899 1 18.3451V9.78409H23.1579Z", stroke: "currentColor", strokeWidth: 1 }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M3.01465 15.9682H8.40305", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "round" }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M17.6192 17.5897C18.4535 17.5897 19.1299 16.9133 19.1299 16.0789C19.1299 15.2446 18.4535 14.5682 17.6192 14.5682C16.7848 14.5682 16.1084 15.2446 16.1084 16.0789C16.1084 16.9133 16.7848 17.5897 17.6192 17.5897Z", stroke: "currentColor", strokeWidth: 1 }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M19.8848 17.5897C20.7192 17.5897 21.3956 16.9133 21.3956 16.0789C21.3956 15.2446 20.7192 14.5682 19.8848 14.5682C19.0504 14.5682 18.374 15.2446 18.374 16.0789C18.374 16.9133 19.0504 17.5897 19.8848 17.5897Z", stroke: "currentColor", strokeWidth: 1 })), _r = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M0.75 12C0.75 5.78421 5.78421 0.75 12 0.75C18.2158 0.75 23.25 5.78421 23.25 12C23.25 18.2158 18.2158 23.25 12 23.25C5.78421 23.25 0.75 18.2158 0.75 12Z", stroke: "currentColor" }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M6.75 12.762L10.2385 15.75L17.25 9", stroke: "currentColor" })), pa = (e) => H.createElement("svg", { id: "Icon_Chevron_right_Base", "data-name": "Icon \\u2013 Chevron right \\u2013 Base", xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", ...e }, H.createElement("g", { id: "Large" }, H.createElement("rect", { id: "Placement_area", "data-name": "Placement area", width: 24, height: 24, fill: "#fff", opacity: 0 }), H.createElement("g", { id: "Chevron_right_icon", "data-name": "Chevron right icon" }, H.createElement("path", { vectorEffect: "non-scaling-stroke", id: "chevron", d: "M199.75,367.5l4.255,-4.255-4.255,-4.255", transform: "translate(-189.25 -351.0)", fill: "none", stroke: "currentColor" })))), Ar = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M18.3599 5.64001L5.62988 18.37", stroke: "currentColor" }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M18.3599 18.37L5.62988 5.64001", stroke: "currentColor" })), Cr = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { d: "M12.002 21L11.8275 21.4686C11.981 21.5257 12.1528 21.5041 12.2873 21.4106C12.4218 21.3172 12.502 21.1638 12.502 21H12.002ZM3.89502 17.9823H3.39502C3.39502 18.1912 3.52485 18.378 3.72059 18.4509L3.89502 17.9823ZM3.89502 8.06421L4.07193 7.59655C3.91831 7.53844 3.74595 7.55948 3.61082 7.65284C3.47568 7.74619 3.39502 7.89997 3.39502 8.06421H3.89502ZM12.0007 21H11.5007C11.5007 21.1638 11.5809 21.3172 11.7154 21.4106C11.8499 21.5041 12.0216 21.5257 12.1751 21.4686L12.0007 21ZM20.1076 17.9823L20.282 18.4509C20.4778 18.378 20.6076 18.1912 20.6076 17.9823H20.1076ZM20.1076 8.06421H20.6076C20.6076 7.89997 20.527 7.74619 20.3918 7.65284C20.2567 7.55948 20.0843 7.53844 19.9307 7.59655L20.1076 8.06421ZM12.0007 11.1311L11.8238 10.6634C11.6293 10.737 11.5007 10.9232 11.5007 11.1311H12.0007ZM20.2858 8.53191C20.5441 8.43421 20.6743 8.14562 20.5766 7.88734C20.4789 7.62906 20.1903 7.49889 19.932 7.5966L20.2858 8.53191ZM12.002 4.94826L12.1775 4.48008C12.0605 4.43623 11.9314 4.43775 11.8154 4.48436L12.002 4.94826ZM5.87955 6.87106C5.62334 6.97407 5.49915 7.26528 5.60217 7.52149C5.70518 7.77769 5.99639 7.90188 6.2526 7.79887L5.87955 6.87106ZM18.1932 7.80315C18.4518 7.90008 18.74 7.76904 18.8369 7.51047C18.9338 7.2519 18.8028 6.96371 18.5442 6.86678L18.1932 7.80315ZM12 4.94827L11.5879 5.23148C11.6812 5.36719 11.8353 5.44827 12 5.44827C12.1647 5.44827 12.3188 5.36719 12.4121 5.23148L12 4.94827ZM14.0263 2L14.2028 1.53218C13.9875 1.45097 13.7446 1.52717 13.6143 1.71679L14.0263 2ZM21.8421 4.94827L22.2673 5.2113C22.3459 5.08422 22.3636 4.92863 22.3154 4.78717C22.2673 4.64571 22.1584 4.53319 22.0186 4.48045L21.8421 4.94827ZM9.97368 2L10.3857 1.71679C10.2554 1.52717 10.0125 1.45097 9.79721 1.53218L9.97368 2ZM2.15789 4.94827L1.98142 4.48045C1.84161 4.53319 1.73271 4.64571 1.68456 4.78717C1.63641 4.92863 1.65406 5.08422 1.73267 5.2113L2.15789 4.94827ZM12 11.1256L11.6702 11.5014C11.8589 11.667 12.1411 11.667 12.3298 11.5014L12 11.1256ZM15.0395 8.45812L14.8732 7.98659C14.8131 8.00779 14.7576 8.04028 14.7097 8.08232L15.0395 8.45812ZM23 5.65024L23.3288 6.0269C23.5095 5.86916 23.5527 5.60532 23.4318 5.39817C23.3109 5.19102 23.0599 5.09893 22.8337 5.17871L23 5.65024ZM8.96053 8.45812L9.29034 8.08232C9.24244 8.04028 9.18695 8.00779 9.12685 7.98659L8.96053 8.45812ZM1 5.65024L1.16632 5.17871C0.940115 5.09893 0.689119 5.19102 0.568192 5.39817C0.447264 5.60532 0.49048 5.86916 0.671176 6.0269L1 5.65024ZM12.1764 20.5314L4.06945 17.5137L3.72059 18.4509L11.8275 21.4686L12.1764 20.5314ZM4.39502 17.9823V8.06421H3.39502V17.9823H4.39502ZM3.71811 8.53187L11.8251 11.5987L12.1789 10.6634L4.07193 7.59655L3.71811 8.53187ZM11.502 11.1311V21H12.502V11.1311H11.502ZM12.1751 21.4686L20.282 18.4509L19.9332 17.5137L11.8262 20.5314L12.1751 21.4686ZM20.6076 17.9823V8.06421H19.6076V17.9823H20.6076ZM19.9307 7.59655L11.8238 10.6634L12.1776 11.5987L20.2845 8.53187L19.9307 7.59655ZM11.5007 11.1311V21H12.5007V11.1311H11.5007ZM19.932 7.5966L11.8251 10.6634L12.1789 11.5987L20.2858 8.53191L19.932 7.5966ZM11.8154 4.48436L5.87955 6.87106L6.2526 7.79887L12.1885 5.41217L11.8154 4.48436ZM11.8265 5.41645L18.1932 7.80315L18.5442 6.86678L12.1775 4.48008L11.8265 5.41645ZM11.502 4.94826V11.1311H12.502V4.94826H11.502ZM12.4121 5.23148L14.4384 2.28321L13.6143 1.71679L11.5879 4.66507L12.4121 5.23148ZM13.8498 2.46782L21.6656 5.4161L22.0186 4.48045L14.2028 1.53218L13.8498 2.46782ZM21.4169 4.68525L20.5485 6.08919L21.3989 6.61524L22.2673 5.2113L21.4169 4.68525ZM12.4121 4.66507L10.3857 1.71679L9.56162 2.28321L11.5879 5.23148L12.4121 4.66507ZM9.79721 1.53218L1.98142 4.48045L2.33437 5.4161L10.1502 2.46782L9.79721 1.53218ZM1.73267 5.2113L2.60109 6.61524L3.45154 6.08919L2.58312 4.68525L1.73267 5.2113ZM12.3298 11.5014L15.3693 8.83392L14.7097 8.08232L11.6702 10.7498L12.3298 11.5014ZM15.2058 8.92965L23.1663 6.12177L22.8337 5.17871L14.8732 7.98659L15.2058 8.92965ZM22.6712 5.27358L19.7764 7.80067L20.4341 8.554L23.3288 6.0269L22.6712 5.27358ZM12.3298 10.7498L9.29034 8.08232L8.63072 8.83392L11.6702 11.5014L12.3298 10.7498ZM9.12685 7.98659L1.16632 5.17871L0.83368 6.12177L8.79421 8.92965L9.12685 7.98659ZM0.671176 6.0269L3.56591 8.554L4.22356 7.80067L1.32882 5.27358L0.671176 6.0269Z", fill: "currentColor" })), Br = (e) => H.createElement("svg", { id: "Icon_Search_Base", "data-name": "Icon \\u2013 Search \\u2013 Base", xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, fill: "none", viewBox: "0 0 24 24", ...e }, H.createElement("g", { id: "Large" }, H.createElement("rect", { id: "Placement_area", "data-name": "Placement area", width: 24, height: 24, fill: "#fff", opacity: 0 }), H.createElement("g", { id: "Search_icon", "data-name": "Search icon", transform: "translate(3.75 3.75)" }, H.createElement("circle", { vectorEffect: "non-scaling-stroke", id: "Ellipse_186", "data-name": "Ellipse 186", cx: 6, cy: 6, r: 6, fill: "none", stroke: "currentColor" }), H.createElement("line", { vectorEffect: "non-scaling-stroke", id: "Line_556", "data-name": "Line 556", x2: 6, y2: 6, transform: "translate(10.5 10.5)", fill: "none", stroke: "currentColor" })))), Lr = (e) => H.createElement("svg", { id: "Icon_Warning_Base", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("g", { clipPath: "url(#clip0_841_1324)" }, H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M11.9949 2.30237L0.802734 21.6977H23.1977L11.9949 2.30237Z", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round" }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M12.4336 10.5504L12.3373 14.4766H11.6632L11.5669 10.5504V9.51273H12.4336V10.5504ZM11.5883 18.2636V17.2687H12.4229V18.2636H11.5883Z", stroke: "currentColor", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round" })), H.createElement("defs", null, H.createElement("clipPath", { id: "clip0_841_1324" }, H.createElement("rect", { width: 24, height: 21, fill: "white", transform: "translate(0 1.5)", strokeWidth: 1 })))), Pa = (e) => H.createElement("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e }, H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M0.75 12C0.75 5.78421 5.78421 0.75 12 0.75C18.2158 0.75 23.25 5.78421 23.25 12C23.25 18.2158 18.2158 23.25 12 23.25C5.78421 23.25 0.75 18.2158 0.75 12Z", stroke: "currentColor" }), H.createElement("path", { vectorEffect: "non-scaling-stroke", d: "M11.75 5.88423V4.75H12.25V5.88423L12.0485 13.0713H11.9515L11.75 5.88423ZM11.7994 18.25V16.9868H12.2253V18.25H11.7994Z", stroke: "currentColor" })), ja = ({ selectable: e, className: t, addNewAddress: a, minifiedView: r, routeAddressesPage: i, isB2BFlow: s, permissions: l, loading: o }) => {
  const u = r ? "minifiedView" : "fullSizeView", m = J({ viewAllAddressesButton: `Account.${u}.Addresses.viewAllAddressesButton`, addNewAddressButton: `Account.${u}.Addresses.addNewAddressButton`, differentAddressButton: `Account.${u}.Addresses.differentAddressButton`, noPermissionCreateAddresses: "Account.AddressForm.notifications.noPermissionCreateAddresses" }), c = e ? "span" : "button", p = e ? {} : { AriaRole: "button", type: "button" }, B = r && !a ? m.viewAllAddressesButton : m.addNewAddressButton, _ = e ? m.differentAddressButton : B;
  return o ? n("div", { className: q(["account-actions-address", "account-actions-address--loading", t]), "data-testid": "addressActionsLoaderWrapper", children: n(vr, {}) }) : s && !(l != null && l.canCreateAddress) ? n("div", { className: q(["account-actions-address", "account-actions-address--no-permission", t]), "data-testid": "noPermissionMessage", children: n("span", { className: "account-actions-address__title", children: m.noPermissionCreateAddresses }) }) : S(c, { ...p, className: q(["account-actions-address", ["account-actions-address--viewall", r], ["account-actions-address--address", !r], ["account-actions-address--selectable", e], t]), "data-testid": "showRouteFullAddress", onClick: i, children: [n("span", { className: "account-actions-address__title", "data-testid": "addressActionsText", children: _ }), n(na, { source: r && !a ? pa : wr, size: "32" })] });
}, xr = ({ minifiedView: e, keysSortOrder: t, addressData: a, open: r, submitLoading: i, onRemoveAddress: s, closeModal: l, isB2BFlow: o, permissions: u }) => {
  const m = e ? "minifiedView" : "fullSizeView", c = J({ title: `Account.${m}.Addresses.removeAddressModal.title`, description: `Account.${m}.Addresses.removeAddressModal.description`, actionCancel: `Account.${m}.Addresses.removeAddressModal.actionCancel`, actionConfirm: `Account.${m}.Addresses.removeAddressModal.actionConfirm` });
  if (!r) return null;
  const p = i || o && !(u != null && u.canDeleteAddress);
  return n(it, { className: "account-address-modal--overlay", title: n("h3", { children: c.title }), size: "full", "data-testid": "addressModal", showCloseButton: !0, onClose: l, children: S("div", { className: "account-address-modal", children: [i ? n("div", { className: "account-address-modal__spinner", "data-testid": "progressSpinner", children: n(st, { stroke: "4", size: "large" }) }) : null, n("p", { children: c.description }), a ? n(Sa, { minifiedView: e, addressData: a, keysSortOrder: t }) : null, S("div", { className: "account-address-modal__buttons", children: [n(ve, { type: "button", onClick: l, variant: "secondary", disabled: i, children: c.actionCancel }), n(ve, { disabled: p, onClick: s, children: c.actionConfirm })] })] }) });
}, ma = ({ typeList: e, isEmpty: t, minifiedView: a, className: r }) => {
  const i = a ? "minifiedView" : "fullSizeView", s = J({ addressesMessage: `Account.${i}.EmptyList.Addresses.message`, ordersListMessage: `Account.${i}.EmptyList.OrdersList.message`, paymentsMessage: `Account.${i}.EmptyList.Payments.message` }), l = ye(() => {
    switch (e) {
      case "address":
        return { icon: br, text: n("p", { children: s.addressesMessage }) };
      case "orders":
        return { icon: Cr, text: n("p", { children: s.ordersListMessage }) };
      case "payments":
        return { icon: yr, text: n("p", { children: s.paymentsMessage }) };
      default:
        return { icon: "", text: "" };
    }
  }, [e, s]);
  return !t || !e || !l.text ? null : n(ra, { className: q(["account-empty-list", a ? "account-empty-list--minified" : "", r]), message: l.text, icon: n(na, { source: l.icon }), "data-testid": "emptyList" });
}, Ga = { size: "32", stroke: "2" }, Wa = ({ minifiedView: e, orderNumber: t, orderToken: a, routeOrdersList: r, routeOrderDetails: i }) => {
  const s = e ? "minifiedView" : "fullSizeView", l = J({ viewAllOrdersButton: `Account.${s}.OrdersList.viewAllOrdersButton`, ariaLabelLink: `Account.${s}.OrdersList.ariaLabelLink` });
  return r ? n("a", { className: q(["account-orders-list-action", ["account-orders-list-action--minifiedView", e]]), "data-testid": "ordersListActionButtonMinifiedView", href: r(), children: n(Le, { "data-testid": "ordersListActionMinifiedView", variant: "secondary", children: S("div", { className: "account-orders-list-action__card-wrapper", children: [n("p", { children: l.viewAllOrdersButton }), n(na, { source: pa, ...Ga })] }) }) }) : n("a", { "aria-label": `${l.ariaLabelLink} ${t ?? a}`, href: ha(i) ? i(t, a) : "#", className: "account-orders-list-action", "data-testid": "ordersListActionButton", children: n(na, { source: pa, ...Ga }) });
}, Sr = () => {
  const [e, t] = y(window.innerWidth < 768);
  return W(() => {
    const a = () => {
      t(window.innerWidth < 768);
    };
    return window.addEventListener("resize", a), () => {
      window.removeEventListener("resize", a);
    };
  }, []), e;
}, Pr = ({ placeholderImage: e, minifiedView: t, item: a, withThumbnails: r, children: i, slots: s, routeTracking: l, routeOrderProduct: o, routeReturnDetails: u, ...m }) => {
  var c, p, B, _, g, w, v, f, A, C, b, E;
  const d = t ? "minifiedView" : "fullSizeView", L = J({ orderNumber: `Account.${d}.OrdersList.OrdersListCard.orderNumber`, itemsAmount: `Account.${d}.OrdersList.OrdersListCard.itemsAmount`, carrier: `Account.${d}.OrdersList.OrdersListCard.carrier`, returnsText: `Account.${d}.OrdersList.OrdersListCard.returns`, deliveryDateText: `Account.${d}.OrdersList.OrdersListCard.orderDate`, placedByAdministrator: `Account.${d}.OrdersList.OrdersListCard.placedByAdministrator` }), x = Sr(), T = ha(o), O = ye(() => ((a == null ? void 0 : a.items) ?? []).map((k, Z) => {
    var N, P;
    const h = { title: (k == null ? void 0 : k.productName) ?? "", src: ((P = (N = k == null ? void 0 : k.product) == null ? void 0 : N.smallImage) == null ? void 0 : P.url) || e, alt: (k == null ? void 0 : k.productName) ?? "", width: 65, height: 65, loading: "eager" };
    return n(Ve, { name: "OrderItemImage", slot: s == null ? void 0 : s.OrderItemImage, context: { data: k, defaultImageProps: h }, children: T ? n("a", { href: (o == null ? void 0 : o(k)) ?? "", target: "_blank", rel: "noreferrer", children: n(Ra, { ...h }) }) : n(Ra, { ...h }) }, `${Z}_${k.id}`);
  }), [T, a.items, e, o, s == null ? void 0 : s.OrderItemImage]);
  return S(Le, { variant: "secondary", ...m, className: q(["account-orders-list-card", ["account-orders-list-card--full", ((c = a == null ? void 0 : a.items) == null ? void 0 : c.length) > 6]]), children: [n("div", { className: "account-orders-list-card__content", children: s != null && s.OrdersListCard ? n(Ve, { "data-testid": `ordersListCard${a.id}`, name: "OrdersListCard", slot: s == null ? void 0 : s.OrdersListCard, context: { orderHistoryListItem: a } }) : S(pe, { children: [n("div", { children: a == null ? void 0 : a.status }), (a == null ? void 0 : a.adminAssistedOrder) > 0 && n("div", { children: L.placedByAdministrator }), s != null && s.OrdersListOrderTime ? n(Ve, { "data-testid": `ordersListOrderTime${a.id}`, name: "OrdersListOrderTime", slot: s == null ? void 0 : s.OrdersListOrderTime, context: { deliveryDateText: L.deliveryDateText, orderDate: a == null ? void 0 : a.orderDate, orderTime: a == null ? void 0 : a.orderTime } }) : S("p", { children: [L.deliveryDateText, " ", a == null ? void 0 : a.orderDate] }), S("p", { children: [L.orderNumber, " ", a.number] }), (p = a == null ? void 0 : a.shipments) == null ? void 0 : p.map((k) => {
    var Z;
    return (Z = k == null ? void 0 : k.tracking) == null ? void 0 : Z.map((N) => {
      const P = l == null ? void 0 : l(N);
      return S("p", { "data-testid": N.number, children: [n("span", { children: `${L.carrier} ${N.carrier.toLocaleUpperCase()} ` }), P ? n("a", { href: P, target: "_blank", className: "account-orders-list-card__content--track_number", rel: "noreferrer", children: N.number }) : n("span", { className: "account-orders-list-card__content--track_number", children: N.number })] }, k.id);
    });
  }), a != null && a.returns && (B = a.returns) != null && B.length ? S("p", { "data-testid": a.number, children: [S("span", { children: [L.returnsText, " "] }), (_ = a == null ? void 0 : a.returns) == null ? void 0 : _.map((k) => n("span", { "data-testid": k.number, children: S("a", { href: (u == null ? void 0 : u({ orderNumber: a.number, orderToken: a.token, returnNumber: k.number })) ?? "#", className: "account-orders-list-card__content--return_number", children: [k.number, " "] }) }, k.uid))] }, a.id) : null, n("p", { children: n(St, { amount: ((w = (g = a == null ? void 0 : a.total) == null ? void 0 : g.grandTotal) == null ? void 0 : w.value) ?? 0, currency: (f = (v = a == null ? void 0 : a.total) == null ? void 0 : v.grandTotal) == null ? void 0 : f.currency, weight: "normal", size: "medium" }) }), S("p", { "data-testid": "itemsAmount", children: [(A = a == null ? void 0 : a.items) != null && A.length ? (C = a == null ? void 0 : a.items) == null ? void 0 : C.reduce((k, Z) => {
    const N = (Z == null ? void 0 : Z.quantityOrdered) || 0;
    return k + N;
  }, 0) : 0, " ", L.itemsAmount] }), (b = a == null ? void 0 : a.items) != null && b.length ? n("ul", { className: "account-orders-list-card__product-list", children: a.items.map((k, Z) => {
    if (Z >= 0 && Z < 10) return S("li", { className: "account-orders-list-card__content--product-name", children: [S("span", { className: "account-orders-list-card__content--quantity", children: [(k == null ? void 0 : k.quantityOrdered) > 1 ? k == null ? void 0 : k.quantityOrdered : null, " "] }), k == null ? void 0 : k.productName.replaceAll("-", " ")] }, `${Z}_${k.id}`);
    if (Z === 11) return n("li", { children: "..." }, "ellipsis");
  }) }) : null] }) }), r && (E = a == null ? void 0 : a.items) != null && E.length ? n(Pt, { maxColumns: x ? 3 : 9, emptyGridContent: n(pe, {}), className: q(["account-orders-list-card__images", ["account-orders-list-card__images-3", x]]), "data-testid": "ordersListCardImages", children: O }) : null, n("div", { className: "account-orders-list-card__actions", children: i })] });
}, kr = (e, t) => e || (t ? "checkout" : "addressBook"), Nr = (e) => e === "addressBook", Ir = (e) => e === "checkout", Er = (e, t) => !!e && !!t, Vr = (e) => !!(e != null && e.canAccessAddressBook) && !!(e != null && e.canViewAddress), Tr = ({ isB2BCandidate: e, isCompanyAddressBookEnabled: t, enforceB2BPermissions: a, permissions: r, hasB2BContainerAccess: i }) => !!e && !!t && a && !(r != null && r.loading) && !i, Dr = ({ isB2BCandidate: e, isCompanyAddressBookEnabled: t, isB2BWithoutViewAccess: a }) => !!e && (t || a), Mr = ({ isCheckoutContext: e, isB2BFlow: t, selectable: a, isCustomShippingAddressAllowed: r, selectShipping: i, selectBilling: s }) => e && !!t && !!a && (!!s && !i || !r), Fr = ({ b2bEnabled: e, customerTypeLoading: t }) => !!e && t, Or = ({ isB2BCandidate: e, enforceB2BPermissions: t, permissionsLoading: a }) => e && t && !!a, $r = (e) => e, Rr = ({ enforceB2BPermissions: e, hasB2BContainerAccess: t }) => e && !t, Hr = async (e, t) => {
  if (t.length === 1) {
    const s = t[0], l = Object.values(s.region).every((o) => !!o) ? {} : { region: { ...s.region, regionId: 0 } };
    return !!await La({ addressId: Number(s == null ? void 0 : s.id), defaultShipping: !1, defaultBilling: !1, ...l });
  }
  const a = t.filter((s) => s.id !== e && (s.defaultBilling || s.defaultShipping) || s.id !== e), r = t[t.length - 1], i = a[0] || ((r == null ? void 0 : r.id) !== e ? r : null);
  return !i || !i.id ? !1 : !!await La({ addressId: +i.id, defaultShipping: !0, defaultBilling: !0 });
}, zr = ["firstname", "lastname", "city", "company", "country_code", "region", "region_code", "region_id", "telephone", "id", "vat_id", "postcode", "street", "street_multiline_2", "default_shipping", "default_billing", "fax", "prefix", "suffix", "middlename"], Zr = ["email", "firstname", "lastname", "middlename", "gender", "dob", "prefix", "suffix", "fax"], ka = (e, t, a) => {
  if (t && a || !t && !a) return e;
  const r = e.slice();
  return t ? r.sort((i, s) => Number(s.defaultShipping) - Number(i.defaultShipping)) : r.sort((i, s) => Number(s.defaultBilling) - Number(i.defaultBilling));
};
var Je = ((e) => (e.SHIPPING = "SHIPPING", e.BILLING = "BILLING", e))(Je || {});
const Ur = (e) => {
  if ((e == null ? void 0 : e.addressType) === Je.SHIPPING || (e == null ? void 0 : e.addressType) === Je.BILLING) return e.addressType;
  const t = !!(e != null && e.defaultShipping), a = !!(e != null && e.defaultBilling);
  if (t !== a) return t ? Je.SHIPPING : Je.BILLING;
}, qr = ({ addresses: e, isCheckoutContext: t, selectable: a, selectShipping: r, selectBilling: i }) => {
  if (!t || !a) return e;
  const s = !!(r && !i);
  if (!s && !(i && !r)) return e;
  const l = s ? Je.SHIPPING : Je.BILLING;
  return e.filter((o) => Ur(o) === l);
}, jr = (e = !0) => {
  const [t, a] = y(e), [r, i] = y(!1);
  return W(() => {
    if (!e) {
      i(!1), a(!1);
      return;
    }
    let s = !0;
    return a(!0), Dt().then((l) => {
      s && i(l);
    }).catch((l) => {
      console.error("[Account][useCustomerType] Failed to resolve company context", l), s && i(!1);
    }).finally(() => {
      s && a(!1);
    }), () => {
      s = !1;
    };
  }, [e]), { isB2BCustomer: r, loading: t };
}, Gr = (e = !0) => {
  const [t, a] = y(e), [r, i] = y(wa());
  return W(() => {
    if (!e) {
      i(wa()), a(!1);
      return;
    }
    let s = !0;
    return a(!0), Mt().then((l) => {
      s && i(l);
    }).catch((l) => {
      console.error("[Account][useCompanyAddressPermissions] Failed to resolve role permissions", l), s && i(wa());
    }).finally(() => {
      s && a(!1);
    }), () => {
      s = !1;
    };
  }, [e]), { ...r, loading: t };
}, Na = (e) => e == null ? !0 : typeof e != "object" ? !1 : Object.keys(e).length === 0 || Object.values(e).every(Na), Wr = (e) => {
  const t = e == null ? void 0 : e.region;
  if (!t || typeof t != "object") return e;
  const a = { ...t }, r = a.regionId;
  if (r === "" || r === null || r === void 0) delete a.regionId;
  else if (typeof r == "string") {
    const i = r.trim();
    !i || !/^\d+$/.test(i) ? delete a.regionId : a.regionId = Number(i);
  } else typeof r == "number" && !Number.isFinite(r) && delete a.regionId;
  return { ...e, region: a };
}, Ya = ({ item: e, isCheckoutContext: t, selectable: a, isB2BFlow: r }) => {
  const i = ua(e);
  if (t && a && r) {
    const s = { ...i };
    s.id && (s.companyAddressId = s.id), delete s.id;
    const l = Wr(s);
    return { selectedItem: e, data: l };
  }
  return { selectedItem: e, data: i };
}, mt = 20, Yr = ({ b2bEnabled: e, selectShipping: t, selectBilling: a, selectable: r, contextMode: i, defaultSelectAddressId: s, onAddressData: l, minifiedView: o, routeAddressesPage: u, onSuccess: m, pageSize: c }) => {
  const p = typeof c == "number" && Number.isInteger(c) && c > 0 ? c : mt, { isB2BCustomer: B, loading: _ } = jr(!!e), g = Gr(!!e), w = Er(e, B), v = kr(i, r), f = Nr(v), A = Ir(v), C = !!r || A || !!o, [b, E] = y(""), [d, L] = y(!1), [x, T] = y(!1), [O, k] = y(!1), [Z, N] = y(!1), [P, h] = y(!1), [I, $] = y(""), [F, U] = y([]), [de, X] = y(1), [V, z] = y(1), [K, j] = y([]), [fe, be] = y(!1), [Ie, ue] = y(!0), [_e, ke] = y(!1), [De, we] = y(!1), [Re, Me] = y(!1), Ae = Te(!1), He = Te(0), Ce = C ? 1 : de, M = Vr(g), se = Tr({ isB2BCandidate: w, isCompanyAddressBookEnabled: fe, enforceB2BPermissions: f, permissions: g, hasB2BContainerAccess: M }), R = Dr({ isB2BCandidate: w, isCompanyAddressBookEnabled: fe, isB2BWithoutViewAccess: se }), re = Mr({ isCheckoutContext: A, isB2BFlow: R, selectable: r, isCustomShippingAddressAllowed: Ie, selectShipping: t, selectBilling: a }), xe = D((G) => {
    if (!G) return;
    const he = G.map(({ name: ae, orderNumber: ee, label: ie }) => ({ name: kt(ae), orderNumber: ee, label: zr.includes(ae) ? null : ie }));
    j(he);
  }, []), Y = D(async () => {
    var G, he, ae;
    const ee = Fr({ b2bEnabled: e, customerTypeLoading: _ }), ie = Or({ isB2BCandidate: w, enforceB2BPermissions: f, permissionsLoading: g == null ? void 0 : g.loading });
    if (ee || ie) {
      He.current += 1, k(!0);
      return;
    }
    const Ee = ++He.current, Ne = () => Ee !== He.current;
    k(!0), Me(!1);
    try {
      if ($r(w)) try {
        const le = await Nt(C ? { fetchAll: !0 } : { pageSize: p, currentPage: Ce });
        if (Ne()) return;
        const Fe = !!(le != null && le.addressBookEnabled), Ge = !!(le != null && le.addressBookCustomShippingAddressEnabled);
        if (Ae.current = Fe, be(Fe), ue(Ge), Fe) {
          if (Rr({ enforceB2BPermissions: f, hasB2BContainerAccess: M })) {
            U([]), ke(!1), we(!1), z(1), X(1);
            return;
          }
          const oa = await ca("shortRequest");
          if (Ne()) return;
          xe(oa);
          const fa = ((G = le == null ? void 0 : le.addresses) == null ? void 0 : G.items) ?? [], Ye = qr({ addresses: fa, isCheckoutContext: A, selectable: r, selectShipping: t, selectBilling: a });
          if (ke((le == null ? void 0 : le.hasDefaultShippingAddress) ?? Ye.some((Pe) => !!Pe.defaultShipping)), we((le == null ? void 0 : le.hasDefaultBillingAddress) ?? Ye.some((Pe) => !!Pe.defaultBilling)), o) {
            const Pe = Ye.filter((Oa) => !!Oa.defaultShipping || !!Oa.defaultBilling), va = Pe.length ? Pe : Ye.slice(-1);
            z(1), U(va);
          } else if (C) {
            const Pe = Math.max(1, Math.ceil(Ye.length / p));
            z(Pe), X((va) => Math.min(va, Pe)), U(Ye);
          } else {
            const Pe = Math.max(1, ((ae = (he = le == null ? void 0 : le.addresses) == null ? void 0 : he.pageInfo) == null ? void 0 : ae.totalPages) ?? 1);
            if (z(Pe), Ce > Pe) {
              X(Pe);
              return;
            }
            U(Ye);
          }
          return;
        }
      } catch (le) {
        if (Ne()) return;
        if (It(le) && le.addressBookEnabled) {
          Ae.current = !0, be(!0), ue(!!le.addressBookCustomShippingAddressEnabled), Me(!0);
          return;
        }
        if (Ae.current) {
          Me(!0);
          return;
        }
        be(!1), ue(!0);
      }
      else Ae.current = !1;
      be(!1), ue(!0), ke(!1), we(!1), z(1), X(1);
      const [te, ze] = await Promise.all([ca("shortRequest"), Et()]);
      if (Ne()) return;
      if (xe(te), ze) if (o) {
        const le = ze.filter((Ge) => !!Ge.defaultShipping || !!Ge.defaultBilling), Fe = le.length ? le : ze.slice(-1);
        U(Fe);
      } else U(ze);
    } catch {
    } finally {
      Ne() || k(!1);
    }
  }, [e, _, o, w, A, r, t, a, f, M, g == null ? void 0 : g.loading, xe, C, p, Ce]);
  W(() => {
    Y();
  }, [Y]), W(() => {
    var G;
    const he = () => {
      E(""), h(!1), l == null || l({ data: {}, isDataValid: !1 });
    };
    if (!F.length) {
      re && he();
      return;
    }
    if (s === 0) {
      if (re) {
        he();
        return;
      }
      h(!0), E("0");
      return;
    }
    const ae = F.find((te) => {
      var ze;
      return typeof s == "string" ? te.uid === s || ((ze = te.id) == null ? void 0 : ze.toString()) === s : +te.id === s;
    }) || ka(F, t, a)[0], { selectedItem: ee, data: ie } = Ya({ item: ae, isCheckoutContext: A, selectable: r, isB2BFlow: R }), Ee = { data: ie, isDataValid: !Na(ee) }, Ne = ((G = ae == null ? void 0 : ae.id) == null ? void 0 : G.toString()) || (ae == null ? void 0 : ae.uid) || "";
    E(Ne), l == null || l(Ee);
  }, [F, s, l, a, t, re, A, r, R]), W(() => {
    if (!R || !r || !F.length || s === 0) return;
    const G = ka(F, t, a), he = G.findIndex((ae) => {
      var ee;
      return typeof s == "string" ? ae.uid === s || ((ee = ae.id) == null ? void 0 : ee.toString()) === s : +ae.id === s;
    });
    he >= 0 ? X(Math.floor(he / p) + 1) : G.length > 0 && X(1);
  }, [F, s, t, a, r, R, p]);
  const oe = D((G) => {
    $(G), h(!1);
  }, []), Se = D((G, he) => {
    const ae = (G == null ? void 0 : G.target).value;
    if (re && ae === "0") return;
    const ee = (G == null ? void 0 : G.target).nextSibling;
    E(ae);
    const { data: ie } = Ya({ item: he, isCheckoutContext: A, selectable: r, isB2BFlow: R }), Ee = { data: ie, isDataValid: !Na(ie) };
    l == null || l(Ee), h(ae === "0"), ee && (ee.focus(), window.scrollBy(0, 100));
  }, [l, re, A, r, R]), Be = D(() => {
    T(!0);
  }, []), ne = D(() => {
    $(""), T(!1), L(!1);
  }, []), Q = D(() => {
    L(!0);
  }, []), me = D(async () => {
    N(!0);
    try {
      if (R) {
        if (!(g != null && g.canDeleteAddress)) return;
        await Vt(I);
      } else await Hr(I, F), await Tt(+I);
      ne(), R && !C && de > 1 && F.length === 1 ? X((G) => Math.max(1, G - 1)) : await Y();
    } catch {
    } finally {
      N(!1);
    }
  }, [F, I, ne, Y, R, C, de, g == null ? void 0 : g.canDeleteAddress]), ge = D((G) => {
    !Number.isInteger(G) || G < 1 || (X(G), $(""), T(!1), r && b === "0" || h(!1));
  }, [r, b]), qe = D(() => {
    h(!1);
  }, []), We = D(() => {
    re || (ha(u) && o && !P ? window.location.href = u() : (h(!0), $("")));
  }, [P, u, o, re]), je = D(async () => {
    await Y(), await (m == null ? void 0 : m());
  }, [Y, m]);
  return { keysSortOrder: K, submitLoading: Z, isModalRendered: d, isFormRendered: x, loading: O, addNewAddress: P, addressesList: F, addressId: I, handleRenderForm: Be, handleRenderModal: Q, removeAddress: me, onCloseBtnClick: ne, setEditingAddressId: oe, closeNewAddressForm: qe, redirectToAddressesRoute: We, handleOnSuccess: je, handleSelectAddressOption: Se, selectedAddressOption: b, permissions: g, isB2BFlow: R, enforceB2BPermissions: f, isAddressSelectionLocked: re, currentPage: de, totalPages: V, handlePageChange: ge, useClientSidePagination: C, addressBookError: Re, retryGetAddressesList: Y, hasDefaultShippingAddress: R ? _e : F.some((G) => !!G.defaultShipping), hasDefaultBillingAddress: R ? De : F.some((G) => !!G.defaultBilling) };
}, Jr = Ta(({ minifiedViewKey: e, hideActionFormButtons: t = !1, inputName: a, b2bEnabled: r, slots: i, title: s = "", headerLevel: l, addressFormTitle: o = "", defaultSelectAddressId: u = "", showFormLoader: m = !1, onAddressData: c, forwardFormRef: p, className: B, showSaveCheckBox: _ = !1, saveCheckBoxValue: g = !1, selectShipping: w = !1, selectBilling: v = !1, selectable: f = !1, withHeader: A = !0, minifiedView: C = !1, withActionsInMinifiedView: b = !1, withActionsInFullSizeView: E = !0, inputsDefaultValueSet: d, showShippingCheckBox: L = !0, showBillingCheckBox: x = !0, shippingCheckBoxValue: T = !0, billingCheckBoxValue: O = !0, routeAddressesPage: k, onSubmit: Z, onSuccess: N, onError: P, fieldIdPrefix: h, contextMode: I, pageSize: $ }) => {
  const F = J({ containerTitle: `Account.${e}.Addresses.containerTitle`, differentAddressButton: `Account.${e}.Addresses.differentAddressButton`, differentAddressFormTitle: `Account.${e}.Addresses.differentAddressFormTitle`, editAddressFormTitle: `Account.${e}.Addresses.editAddressFormTitle`, viewAllAddressesButton: `Account.${e}.Addresses.viewAllAddressesButton`, newAddressFormTitle: `Account.${e}.Addresses.newAddressFormTitle`, loading: "Account.Addresses.loading", loaded: "Account.Addresses.loaded", loadError: "Account.Addresses.loadError", retry: "Account.Addresses.retry" }), { keysSortOrder: U, submitLoading: de, isModalRendered: X, isFormRendered: V, loading: z, addNewAddress: K, addressesList: j, addressId: fe, handleRenderForm: be, handleRenderModal: Ie, removeAddress: ue, onCloseBtnClick: _e, handleOnSuccess: ke, setEditingAddressId: De, closeNewAddressForm: we, redirectToAddressesRoute: Re, handleSelectAddressOption: Me, selectedAddressOption: Ae, isAddressSelectionLocked: He, permissions: Ce, isB2BFlow: M, enforceB2BPermissions: se, currentPage: R = 1, totalPages: re = 1, handlePageChange: xe, useClientSidePagination: Y = !1, addressBookError: oe = !1, retryGetAddressesList: Se, hasDefaultShippingAddress: Be, hasDefaultBillingAddress: ne } = Yr({ b2bEnabled: r, defaultSelectAddressId: u, minifiedView: C, routeAddressesPage: k, onSuccess: N, onAddressData: c, selectShipping: w, selectBilling: v, selectable: f, contextMode: I, pageSize: $ }), Q = typeof $ == "number" && Number.isInteger($) && $ > 0 ? $ : mt, me = !z && !C && re > 1 && !!xe, ge = se !== !1, qe = !!M && ge, We = s || F.containerTitle, je = Be ?? j.some((ee) => !!ee.defaultShipping), G = ne ?? j.some((ee) => !!ee.defaultBilling);
  let he = null;
  if (f) {
    const ee = ka(j, w, v) || [];
    let ie;
    K && !He ? ie = n("div", { className: q(["account-addresses-form__footer__wrapper", ["account-addresses-form__footer__wrapper-show", K]]), children: n(aa, { slots: i, hideActionFormButtons: t, fieldIdPrefix: h, formName: a, showFormLoader: m, isOpen: K, forwardFormRef: p, showSaveCheckBox: _, saveCheckBoxValue: g, shippingCheckBoxValue: T, billingCheckBoxValue: O, addressesFormTitle: o || F.differentAddressFormTitle, inputsDefaultValueSet: d, showShippingCheckBox: L, showBillingCheckBox: x, hasDefaultShippingAddress: je, hasDefaultBillingAddress: G, onCloseBtnClick: we, onChange: c, onError: P, onSubmit: Z, onSuccess: ke, isB2BFlow: M, enforceB2BPermissions: ge, permissions: Ce }) }) : ee.length && !He ? ie = n(ja, { selectable: f, minifiedView: C, addNewAddress: K, routeAddressesPage: Re, isB2BFlow: qe, permissions: Ce, loading: z }) : ie = null;
    const Ee = `generalLabel_${We.replace(/\s+/g, "")}`, Ne = re > 1 ? ee.slice((R - 1) * Q, R * Q) : ee;
    he = S(pe, { children: [S("div", { className: "account-addresses-wrapper--select-view", role: "radiogroup", "aria-labelledby": Ee, children: [n("span", { id: Ee, style: "display: none;", children: We }), Ne.map((te, ze) => {
      var le;
      const Fe = ((le = te.id) == null ? void 0 : le.toString()) || te.uid, Ge = `${a}_${Fe}`, oa = `${Ge}_label`;
      return S(Ha, { children: [n("input", { "data-testid": `radio-${ze + 1}`, type: "radio", name: a, id: Ge, value: Fe, checked: Ae === Fe, onChange: (fa) => Me(fa, te), "aria-labelledby": `${Ee} ${oa}` }), n("label", { id: oa, htmlFor: Ge, className: "account-addresses-wrapper__label", children: n(Sa, { slots: i, selectable: f, selectShipping: w, selectBilling: v, minifiedView: C, addressData: te, keysSortOrder: U, loading: z }) })] }, Fe);
    }), ie && S("div", { className: "account-addresses-wrapper__footer-section", children: [n("input", { "aria-label": F.differentAddressButton, "data-testid": "radio-0", type: "radio", name: a, id: `${a}_addressActions`, value: "0", checked: Ae === "0", onChange: (te) => Me(te, {}), tabindex: ie ? 0 : -1 }), n("label", { htmlFor: `${a}_addressActions`, className: "account-addresses-wrapper__label", children: ie })] })] }), me && n("div", { className: "account-addresses__pagination", children: n(Xe, { currentPage: R, totalPages: re, onChange: xe }) })] });
  } else {
    const ee = Y && re > 1 ? j.slice((R - 1) * Q, R * Q) : j;
    he = S(pe, { children: [ee.map((ie) => n(Ha, { children: fe === ie.id && V ? n(Le, { variant: "secondary", style: { marginBottom: 20 }, children: n(aa, { slots: i, fieldIdPrefix: h, isOpen: fe === ie.id && V, addressFormId: fe, inputsDefaultValueSet: ie, addressesFormTitle: F.editAddressFormTitle, showShippingCheckBox: L, showBillingCheckBox: x, hasDefaultShippingAddress: je, hasDefaultBillingAddress: G, shippingCheckBoxValue: T, billingCheckBoxValue: O, forwardFormRef: p, onCloseBtnClick: _e, onChange: c, onError: P, onSubmit: Z, onSuccess: ke, isB2BFlow: M, enforceB2BPermissions: ge, permissions: Ce }) }) : n(Sa, { slots: i, minifiedView: C, addressData: ie, keysSortOrder: U, loading: z, setAddressId: De, handleRenderModal: C && b || !C && E ? Ie : void 0, handleRenderForm: C && b || !C && E ? be : void 0, isB2BFlow: qe, permissions: Ce }, ie.id) }, ie.id)), me && n("div", { className: "account-addresses__pagination", children: n(Xe, { currentPage: R, totalPages: re, onChange: xe }) }), n("div", { className: "account-addresses__footer", children: K ? n(Le, { variant: "secondary", children: n(aa, { slots: i, fieldIdPrefix: h, isOpen: K, addressesFormTitle: F.newAddressFormTitle, inputsDefaultValueSet: d, showShippingCheckBox: !!(j != null && j.length), showBillingCheckBox: !!(j != null && j.length), hasDefaultShippingAddress: je, hasDefaultBillingAddress: G, shippingCheckBoxValue: T, billingCheckBoxValue: O, forwardFormRef: p, onChange: c, onCloseBtnClick: we, onError: P, onSubmit: Z, onSuccess: ke, isB2BFlow: M, enforceB2BPermissions: ge, permissions: Ce }) }) : n(ja, { minifiedView: C, addNewAddress: K, routeAddressesPage: Re, isB2BFlow: qe, permissions: Ce, loading: z }) })] });
  }
  let ae = F.loaded;
  return z ? ae = F.loading : oe && (ae = F.loadError), S("div", { children: [A ? n(Ue, { title: We, divider: !C, className: q(["account-addresses-header-title", ["account-addresses-header", C]]), level: l ?? (C ? 2 : 1) }) : null, S("div", { className: q(["account-addresses-wrapper", B]), "data-testid": "addressesIdWrapper", children: [n(xr, { minifiedView: C, addressData: j == null ? void 0 : j.find((ee) => ee.id === fe), keysSortOrder: U, submitLoading: de, open: X, closeModal: _e, onRemoveAddress: ue, isB2BFlow: qe, permissions: Ce }), n(rt, { message: ae }), z ? n(ia, { testId: "addressSkeletonLoader", withCard: !1 }) : oe ? S(pe, { children: [n($e, { "data-testid": "companyAddressBookErrorAlert", type: "error", variant: "secondary", heading: F.loadError, additionalActions: Se ? [{ label: F.retry, onClick: Se }] : void 0 }), me && n("div", { className: "account-addresses__pagination", children: n(Xe, { currentPage: R, totalPages: re, onChange: xe }) })] }) : f ? He ? n(ma, { isEmpty: !(j != null && j.length), typeList: "address", minifiedView: C }) : n(aa, { slots: i, hideActionFormButtons: t, fieldIdPrefix: h, formName: a, isOpen: !(j != null && j.length), forwardFormRef: p, showSaveCheckBox: _, saveCheckBoxValue: g, shippingCheckBoxValue: T, billingCheckBoxValue: O, inputsDefaultValueSet: d, showShippingCheckBox: L, showBillingCheckBox: x, hasDefaultShippingAddress: je, hasDefaultBillingAddress: G, onChange: c, onCloseBtnClick: we, onError: P, onSubmit: Z, onSuccess: ke, isB2BFlow: M, enforceB2BPermissions: ge, permissions: Ce }) : n(ma, { isEmpty: !(j != null && j.length), typeList: "address", minifiedView: C }), !oe && he] })] });
}), sa = { entityType: "CUSTOMER_ADDRESS", isUnique: !1, options: [], multilineCount: 0, validateRules: [], defaultValue: !1, fieldType: Oe.BOOLEAN, className: "", required: !1, orderNumber: 90, isHidden: !1 }, Xr = { entityType: "CUSTOMER_ADDRESS", isUnique: !1, options: [], multilineCount: 0, validateRules: [], defaultValue: "", fieldType: Oe.TEXT, className: "", required: !1, orderNumber: 50, isHidden: !1 }, Kr = { ...sa, label: "Set as default shipping address", name: "default_shipping", id: "default_shipping", code: "default_shipping", customUpperCode: "defaultShipping" }, Qr = { ...sa, label: "Set as default billing address", name: "default_billing", id: "default_billing", code: "default_billing", customUpperCode: "defaultBilling" }, en = { ...sa, label: "Shipping Address", name: "address_type_shipping", id: "address_type_shipping", code: "address_type_shipping", customUpperCode: "addressTypeShipping", orderNumber: 90 }, an = { ...sa, label: "Billing Address", name: "address_type_billing", id: "address_type_billing", code: "address_type_billing", customUpperCode: "addressTypeBilling", orderNumber: 91 }, tn = { ...sa, label: "Set as default address", name: "is_default", id: "is_default", code: "is_default", customUpperCode: "isDefault", orderNumber: 92 }, rn = { ...Xr, label: "Nickname", name: "nickname", id: "nickname", code: "nickname", customUpperCode: "nickname" }, nn = (e, t) => t == null ? void 0 : t.map((a) => {
  const r = { ...e, firstName: e.firstname ?? e.firstName, lastName: e.lastname ?? e.lastName, middleName: e.middlename ?? e.middleName }, i = JSON.parse(JSON.stringify(a));
  if (Object.hasOwn(r, a.customUpperCode)) {
    const s = r[a.customUpperCode];
    a.customUpperCode === "region" && typeof s == "object" ? i.defaultValue = s.regionCode && s.regionId ? `${s.regionCode},${s.regionId}` : s.region ?? s.regionCode : i.defaultValue = s;
  }
  return i;
}), Ia = (e) => {
  if (!e) return null;
  const t = new FormData(e);
  if (e.querySelectorAll('input[type="checkbox"]').forEach((a) => {
    t.has(a.name) || t.set(a.name, "false"), a.checked && t.set(a.name, "true");
  }), t && typeof t.entries == "function") {
    const a = t.entries();
    if (a && typeof a[Symbol.iterator] == "function") return JSON.parse(JSON.stringify(Object.fromEntries(a))) || {};
  }
  return {};
}, sn = ({ fields: e, addressId: t, countryOptions: a, disableField: r, regionOptions: i, isRequiredRegion: s, isRequiredPostCode: l, keepDefaultCheckBoxesOnEdit: o }) => e.filter((u) => !(t && !o && (u.customUpperCode === "defaultShipping" || u.customUpperCode === "defaultBilling") && u.defaultValue)).map((u) => u.customUpperCode === "countryCode" ? { ...u, options: a, disabled: r } : u.customUpperCode === "postcode" ? { ...u, required: l } : u.customUpperCode === "region" ? { ...u, options: i, required: s, disabled: r } : u), Ea = (e, t = "address") => {
  const a = t === "address" ? ["region", "city", "company", "countryCode", "countryId", "addressType", "addressTypeShipping", "addressTypeBilling", "isDefault", "defaultBilling", "defaultShipping", "fax", "firstName", "lastName", "nickname", "middleName", "postcode", "prefix", "street", "suffix", "telephone", "vatId", "addressId"] : ["email", "firstName", "lastName", "middleName", "gender", "dob", "prefix", "suffix", "fax"], r = {}, i = [];
  return Object.keys(e).forEach((s) => {
    a.includes(s) ? r[s] = e[s] : i.push({ attribute_code: dt(s), value: e[s] });
  }), i.length > 0 && (r.custom_attributesV2 = i), r;
}, Ja = (e) => {
  const t = ["street", "streetMultiline_1", "streetMultiline_2"], a = ["on", "off", "true", "false"], r = [], i = {};
  for (const _ in e) {
    const g = e[_];
    a.includes(g) && (i[_] = ut(g)), t.includes(_) && r.push(g);
  }
  const { street: s, streetMultiline_2: l, streetMultiline_1: o, region: u, ...m } = e, [c, p] = u ? u.split(",") : [void 0, void 0], B = p && c ? { regionId: +p, regionCode: c } : { region: c };
  return Ea({ ...m, ...i, region: { ...B }, street: r });
}, on = (e, t) => {
  const a = {};
  for (const r in e) if (Object.prototype.hasOwnProperty.call(e, r)) {
    const i = e[r];
    if (r === "region" && i.regionId) {
      const s = t.find((l) => (l == null ? void 0 : l.id) === i.regionId);
      s ? a[r] = { ...i, text: s.text } : a[r] = i;
    } else Array.isArray(i) ? (a[r] = i[0] || "", i.slice(1).forEach((s, l) => {
      a[`${r}Multiline_${l + 2}`] = s;
    })) : a[r] = i;
  }
  return a;
}, dn = (e, t) => !!e && t !== !1, ln = ({ isB2BFlow: e, shouldEnforceB2BPermissions: t, permissions: a }) => !!e && !t && (a == null ? void 0 : a.loading) === !1 && (a == null ? void 0 : a.canCreateAddress) === !1, gt = (e, t) => {
  const a = !!t.addressTypeShipping && !!t.addressTypeBilling;
  return !!e && (a || !!t.defaultShipping && !!t.defaultBilling);
}, cn = (e, t) => e && !t, Xa = ({ requestPayload: e, shouldEnforceB2BPermissions: t, canSetDefaultAddress: a }) => (typeof e.isDefault == "boolean" ? e.isDefault : !!e.defaultShipping || !!e.defaultBilling) && (!t || !!a), un = ({ isTemporaryCheckoutAddressMode: e, shouldEnforceB2BPermissions: t, canSetDefaultAddress: a }) => !e && (!t || !!a), Ka = ({ requestPayload: e, shouldEnforceB2BPermissions: t, canSetDefaultAddress: a }) => {
  if (!cn(t, a)) return e;
  const r = { ...e };
  return delete r.defaultShipping, delete r.defaultBilling, delete r.isDefault, r;
}, pn = ({ shouldEnforceB2BPermissions: e, canEditAddress: t, isB2BFlow: a, requestPayload: r }) => {
  if (e && !t) return "noPermissionEditAddresses";
  if (gt(a, r)) return "companyAddressSingleDefaultType";
}, mn = ({ shouldEnforceB2BPermissions: e, canCreateAddress: t, isB2BFlow: a, requestPayload: r }) => {
  if (e && !t) return "noPermissionCreateAddresses";
  if (gt(a, r)) return "companyAddressSingleDefaultType";
}, _a = (e) => e instanceof Error && e.message ? e.message : typeof e == "string" && e.trim() ? e : "Unknown error", gn = ({ showShippingCheckBox: e, showBillingCheckBox: t, shippingCheckBoxValue: a, billingCheckBoxValue: r }) => ({ showShipping: !!e, showBilling: !!t, shippingDefaultValue: a ?? !1, billingDefaultValue: r ?? !1 }), hn = { none: { showShipping: !0, showBilling: !0, shippingDefaultValue: !1, billingDefaultValue: !1 }, shippingOnly: { showShipping: !1, showBilling: !0, shippingDefaultValue: !1, billingDefaultValue: !0 }, billingOnly: { showShipping: !0, showBilling: !1, shippingDefaultValue: !0, billingDefaultValue: !1 }, both: { showShipping: !1, showBilling: !1, shippingDefaultValue: !1, billingDefaultValue: !1 } }, fn = ({ hasDefaultShippingAddress: e, hasDefaultBillingAddress: t }) => {
  const a = !!e, r = !!t;
  let i = "none";
  return a && r ? i = "both" : a ? i = "shippingOnly" : r && (i = "billingOnly"), hn[i];
}, vn = ({ isB2BFlow: e, showShippingCheckBox: t, showBillingCheckBox: a, shippingCheckBoxValue: r, billingCheckBoxValue: i, addressId: s, hasDefaultShippingAddress: l, hasDefaultBillingAddress: o }) => {
  const u = gn({ showShippingCheckBox: t, showBillingCheckBox: a, shippingCheckBoxValue: r, billingCheckBoxValue: i });
  return !e || !!s ? u : fn({ hasDefaultShippingAddress: l, hasDefaultBillingAddress: o });
}, wn = (e, t) => e && Object.keys(e).length > 0 ? e : t && Object.keys(t).length > 0 ? t : {}, Qa = (e) => (e == null ? void 0 : e.name) === "nickname" || (e == null ? void 0 : e.code) === "nickname" || (e == null ? void 0 : e.customUpperCode) === "nickname", bn = ({ showFormLoader: e, showSaveCheckBox: t, saveCheckBoxValue: a, addressFormId: r, billingCheckBoxValue: i, shippingCheckBoxValue: s, showShippingCheckBox: l, showBillingCheckBox: o, hasDefaultShippingAddress: u, hasDefaultBillingAddress: m, inputsDefaultValueSet: c, onCloseBtnClick: p, onSuccess: B, onError: _, formName: g, isB2BFlow: w, enforceB2BPermissions: v, permissions: f }) => {
  const A = J({ noPermissionEditAddresses: "Account.AddressForm.notifications.noPermissionEditAddresses", noPermissionCreateAddresses: "Account.AddressForm.notifications.noPermissionCreateAddresses", companyAddressSingleDefaultType: "Account.AddressForm.notifications.companyAddressSingleDefaultType", b2bShippingTypeLabel: "Account.AddressForm.formText.b2bShippingTypeLabel", b2bBillingTypeLabel: "Account.AddressForm.formText.b2bBillingTypeLabel", b2bIsDefaultLabel: "Account.AddressForm.formText.b2bIsDefaultLabel", b2bIsDefaultShippingLabel: "Account.AddressForm.formText.b2bIsDefaultShippingLabel", b2bIsDefaultBillingLabel: "Account.AddressForm.formText.b2bIsDefaultBillingLabel" }), C = dn(w, v), b = ln({ isB2BFlow: w, shouldEnforceB2BPermissions: C, permissions: f }), [E, d] = y({ text: "", type: "success" }), [L, x] = y(e ?? !1), [T, O] = y(r || ""), [k, Z] = y([]), [N, P] = y(null), [h, I] = y(() => {
    var M, se;
    const R = sessionStorage.getItem(`${g}_addressData`);
    try {
      return R ? { countryCode: (se = (M = JSON.parse(R)) == null ? void 0 : M.data) == null ? void 0 : se.countryCode } : c;
    } catch {
      return sessionStorage.removeItem(`${g}_addressData`), c;
    }
  }), [$, F] = y(!1), [U, de] = y(() => {
    var M, se;
    const R = sessionStorage.getItem(`${g}_addressData`);
    return R ? (se = (M = JSON.parse(R)) == null ? void 0 : M.data) == null ? void 0 : se.saveAddressBook : a;
  }), X = !C || !!(f != null && f.canEditAddress), V = !C || !!(f != null && f.canSetDefaultAddress), z = !!(w && T), K = z && C && !X && V, j = z && C && X && !V, fe = D((M) => {
    de(M.target.checked);
  }, []);
  W(() => {
    typeof e > "u" || x(e);
  }, [e]), W(() => {
    ca(T ? "customer_address_edit" : "customer_register_address").then((M) => {
      Z(M);
    });
  }, [T]), W(() => {
    F(!0), Ft().then(({ availableCountries: M, countriesWithRequiredRegion: se, optionalZipCountries: R }) => {
      P({ availableCountries: M, countriesWithRequiredRegion: se, optionalZipCountries: R }), F(!1);
    });
  }, []);
  const be = ye(() => (N == null ? void 0 : N.availableCountries) || [], [N]), Ie = ye(() => !(h != null && h.countryCode) || !N ? !1 : N.countriesWithRequiredRegion.includes(h.countryCode), [h == null ? void 0 : h.countryCode, N]), ue = ye(() => !(h != null && h.countryCode) || !N ? !0 : !N.optionalZipCountries.includes(h.countryCode), [h == null ? void 0 : h.countryCode, N]), _e = ye(() => {
    var M;
    if (!(h != null && h.countryCode) || !N) return [];
    const se = N.availableCountries.find((R) => R.value === h.countryCode);
    return ((M = se == null ? void 0 : se.availableRegions) == null ? void 0 : M.map((R) => ({ text: R.name, value: `${R.code},${R.id}` }))) || [];
  }, [h == null ? void 0 : h.countryCode, N]), ke = D(() => {
    d({ text: "", type: "success" }), p == null || p();
  }, [p]), De = D((M) => M.addressType === "BILLING" ? "BILLING" : M.addressType === "SHIPPING" ? "SHIPPING" : M.addressTypeBilling && !M.addressTypeShipping ? "BILLING" : M.addressTypeShipping && !M.addressTypeBilling ? "SHIPPING" : M.defaultBilling && !M.defaultShipping ? "BILLING" : M.defaultShipping && !M.defaultBilling ? "SHIPPING" : (c == null ? void 0 : c.addressType) ?? "SHIPPING", [c == null ? void 0 : c.addressType]), we = D((M) => typeof M.isDefault == "boolean" ? M.isDefault : typeof M.defaultShipping == "boolean" || typeof M.defaultBilling == "boolean" ? !!(M.defaultShipping || M.defaultBilling) : !!(c != null && c.defaultShipping || c != null && c.defaultBilling), [c == null ? void 0 : c.defaultBilling, c == null ? void 0 : c.defaultShipping]), Re = D(async (M, se) => {
    var R, re;
    if (!se) return null;
    const xe = Ia(M.target), Y = { ...Ja(xe) }, oe = c == null ? void 0 : c.addressType;
    if (w) {
      const Q = De(Y), me = we(Y), ge = z && oe ? oe : Q;
      Y.addressType = ge, Y.addressTypeShipping = ge === "SHIPPING", Y.addressTypeBilling = ge === "BILLING", Y.isDefault = me, Y.defaultShipping = ge === "SHIPPING" ? me : !1, Y.defaultBilling = ge === "BILLING" ? me : !1;
    }
    if (w && K) {
      x(!0);
      try {
        Y.isDefault && await ba(T), B == null || B(), p == null || p(), (R = M == null ? void 0 : M.target) == null || R.reset();
      } catch (Q) {
        const me = _a(Q);
        d((ge) => ({ ...ge, text: me, type: "error" })), _ == null || _(me);
      } finally {
        x(!1);
      }
      return null;
    }
    const Se = pn({ shouldEnforceB2BPermissions: C, canEditAddress: f == null ? void 0 : f.canEditAddress, isB2BFlow: w, requestPayload: Y });
    if (Se) return d((Q) => ({ ...Q, text: A[Se], type: "warning" })), null;
    x(!0);
    const Be = Ka({ requestPayload: Y, shouldEnforceB2BPermissions: C, canSetDefaultAddress: f == null ? void 0 : f.canSetDefaultAddress }), ne = w ? { ...Be, isDefault: we(Y) } : Be;
    try {
      if (w) {
        const Q = Xa({ requestPayload: Y, shouldEnforceB2BPermissions: C, canSetDefaultAddress: f == null ? void 0 : f.canSetDefaultAddress });
        await Ot(T, ne), Q && await ba(T);
      } else {
        const Q = { ...Be, addressId: Number(T) };
        await La(Q);
      }
      B == null || B(), p == null || p(), (re = M == null ? void 0 : M.target) == null || re.reset();
    } catch (Q) {
      const me = _a(Q);
      d((ge) => ({ ...ge, text: me, type: "error" })), _ == null || _(me);
    } finally {
      x(!1);
    }
  }, [p, _, B, w, C, A, T, c, f == null ? void 0 : f.canEditAddress, f == null ? void 0 : f.canSetDefaultAddress, De, we, z, K]), Me = D(async (M, se) => {
    var R, re;
    if (!se) return;
    const { saveAddressBook: xe, ...Y } = Ia(M.target), oe = { ...Ja(Y) };
    if (w) {
      const ne = De(oe), Q = we(oe);
      oe.addressType = ne, oe.addressTypeShipping = ne === "SHIPPING", oe.addressTypeBilling = ne === "BILLING", oe.isDefault = Q, oe.defaultShipping = ne === "SHIPPING" ? Q : !1, oe.defaultBilling = ne === "BILLING" ? Q : !1;
    }
    if (x(!0), b) return B == null || B(), p == null || p(), (R = M == null ? void 0 : M.target) == null || R.reset(), O(""), x(!1), null;
    const Se = mn({ shouldEnforceB2BPermissions: C, canCreateAddress: f == null ? void 0 : f.canCreateAddress, isB2BFlow: w, requestPayload: oe });
    if (Se) return d((ne) => ({ ...ne, text: A[Se], type: "warning" })), x(!1), null;
    const Be = Ka({ requestPayload: oe, shouldEnforceB2BPermissions: C, canSetDefaultAddress: f == null ? void 0 : f.canSetDefaultAddress });
    try {
      if (w) {
        const ne = await $t(Be);
        Xa({ requestPayload: Be, shouldEnforceB2BPermissions: C, canSetDefaultAddress: f == null ? void 0 : f.canSetDefaultAddress }) && await ba(String((ne == null ? void 0 : ne.id) ?? ""));
      } else await Rt(Be);
      B == null || B(), p == null || p(), (re = M == null ? void 0 : M.target) == null || re.reset();
    } catch (ne) {
      const Q = _a(ne);
      d((me) => ({ ...me, text: Q, type: "error" })), _ == null || _(Q);
    } finally {
      O(""), x(!1);
    }
  }, [p, _, B, w, C, b, A, f == null ? void 0 : f.canCreateAddress, f == null ? void 0 : f.canSetDefaultAddress, De, we]), Ae = ye(() => vn({ isB2BFlow: w, showShippingCheckBox: l, showBillingCheckBox: o, shippingCheckBoxValue: s, billingCheckBoxValue: i, addressId: T, hasDefaultShippingAddress: u, hasDefaultBillingAddress: m }), [w, l, o, s, i, T, u, m]), He = ye(() => {
    if (!k.length) return [];
    const M = k.some((te) => Qa(te) && te.fieldType === Oe.TEXT && !te.isHidden), se = w && !M ? [...k.filter((te) => !Qa(te)), rn] : k, R = un({ isTemporaryCheckoutAddressMode: b, shouldEnforceB2BPermissions: C, canSetDefaultAddress: f == null ? void 0 : f.canSetDefaultAddress }), re = h == null ? void 0 : h.addressTypeBilling, xe = h == null ? void 0 : h.addressTypeShipping, Y = typeof re == "boolean" || typeof xe == "boolean" ? re ? "BILLING" : "SHIPPING" : (c == null ? void 0 : c.addressType) ?? "SHIPPING", oe = !!(c != null && c.defaultShipping || c != null && c.defaultBilling), Se = !!(w && T), Be = !R || j || K && oe, ne = !!(!C || b || t && !U), Q = { ...Kr, defaultValue: Ae.shippingDefaultValue, isHidden: !!(t && !U || !Ae.showShipping || !R) }, me = { ...Qr, defaultValue: Ae.billingDefaultValue, isHidden: !!(t && !U || !Ae.showBilling || !R) }, ge = { ...en, label: A.b2bShippingTypeLabel, forceLabel: !0, defaultValue: Y === "SHIPPING", isHidden: ne, disabled: Se }, qe = { ...an, label: A.b2bBillingTypeLabel, forceLabel: !0, defaultValue: Y === "BILLING", isHidden: ne, disabled: Se }, We = Y === "BILLING" ? A.b2bIsDefaultBillingLabel : A.b2bIsDefaultShippingLabel, je = { ...tn, label: We, forceLabel: !0, defaultValue: oe, isHidden: ne, disabled: Be }, G = w ? [...se, ge, qe, je] : [...se, Q, me], he = sessionStorage.getItem(`${g}_addressData`), ae = he ? on(JSON.parse(he).data, _e) : {}, ee = wn(ae, c), ie = w ? { ...ee, addressTypeShipping: Y === "SHIPPING", addressTypeBilling: Y === "BILLING", isDefault: oe } : ee, Ee = nn(ie, G), Ne = sn({ fields: Ee, addressId: T, countryOptions: be, disableField: $, regionOptions: _e, isRequiredRegion: Ie, isRequiredPostCode: ue, keepDefaultCheckBoxesOnEdit: !!(w && T) });
    return K ? Ne.map((te) => te.customUpperCode === "addressTypeShipping" || te.customUpperCode === "addressTypeBilling" || te.customUpperCode === "isDefault" ? { ...te, disabled: te.customUpperCode === "isDefault" ? Be : !0 } : { ...te, disabled: !0 }) : Ne;
  }, [k, w, t, U, Ae, b, C, f == null ? void 0 : f.canSetDefaultAddress, g, _e, c, T, be, $, Ie, ue, K, j, h == null ? void 0 : h.addressTypeShipping, h == null ? void 0 : h.addressTypeBilling, A.b2bShippingTypeLabel, A.b2bBillingTypeLabel, A.b2bIsDefaultShippingLabel, A.b2bIsDefaultBillingLabel]), Ce = D((M) => {
    I((se) => ({ ...se, ...M }));
  }, []);
  return { regionOptions: _e, saveCheckBoxAddress: U, inLineAlert: E, addressId: T, submitLoading: L, normalizeFieldsConfig: He, handleSaveCheckBoxAddress: fe, handleUpdateAddress: Re, handleCreateAddress: Me, handleOnCloseForm: ke, handleInputChange: Ce };
}, yn = (e) => {
  var t;
  if (!e || !Array.isArray(e.customAttributes)) return e ?? {};
  const a = {};
  (t = e == null ? void 0 : e.customAttributes) == null || t.forEach((s) => {
    s.code && Object.hasOwn(s, "value") && (a[s.code] = s.value);
  });
  const { customAttributes: r, ...i } = e;
  return { ...i, ...ot(a, "camelCase", {}) };
}, _n = ({ hideActionFormButtons: e, formName: t = "", showFormLoader: a = !1, showSaveCheckBox: r = !1, saveCheckBoxValue: i = !1, forwardFormRef: s, slots: l, addressesFormTitle: o, className: u, addressFormId: m, inputsDefaultValueSet: c, showShippingCheckBox: p = !0, showBillingCheckBox: B = !0, hasDefaultShippingAddress: _ = !1, hasDefaultBillingAddress: g = !1, shippingCheckBoxValue: w = !0, billingCheckBoxValue: v = !0, isOpen: f, fieldIdPrefix: A, onSubmit: C, onCloseBtnClick: b, onSuccess: E, onError: d, onChange: L, isB2BFlow: x, enforceB2BPermissions: T, permissions: O }) => {
  const k = J({ secondaryButton: "Account.AddressForm.formText.secondaryButton", primaryButton: "Account.AddressForm.formText.primaryButton", saveAddressBook: "Account.AddressForm.formText.saveAddressBook", noPermissionEditAddresses: "Account.AddressForm.notifications.noPermissionEditAddresses", noPermissionCreateAddresses: "Account.AddressForm.notifications.noPermissionCreateAddresses" }), Z = !!x && T !== !1, N = !!r && !(x && !Z), { inLineAlert: P, addressId: h, submitLoading: I, normalizeFieldsConfig: $, handleUpdateAddress: F, handleCreateAddress: U, handleOnCloseForm: de, handleSaveCheckBoxAddress: X, saveCheckBoxAddress: V, handleInputChange: z, regionOptions: K } = bn({ showFormLoader: a, addressFormId: m, inputsDefaultValueSet: yn(c), shippingCheckBoxValue: w, billingCheckBoxValue: v, showShippingCheckBox: p, showBillingCheckBox: B, hasDefaultShippingAddress: _, hasDefaultBillingAddress: g, saveCheckBoxValue: i, showSaveCheckBox: N, onSuccess: E, onError: d, onCloseBtnClick: b, formName: t, isB2BFlow: x, enforceB2BPermissions: T, permissions: O }), j = !!m, fe = !Z || !!(O != null && O.canEditAddress), be = !Z || !!(O != null && O.canSetDefaultAddress), Ie = !Z || !!(O != null && O.canCreateAddress), ue = j ? !fe && !be : !Ie, _e = j ? k.noPermissionEditAddresses : k.noPermissionCreateAddresses, [ke, De] = y(0), we = Te(null);
  return W(() => {
    const Re = JSON.stringify(c ?? null);
    if (we.current === Re) return;
    const Me = we.current === null;
    we.current = Re, !Me && De((Ae) => Ae + 1);
  }, [c]), f ? ue ? S("div", { className: q(["account-address-form-wrapper", u]), children: [o ? n("div", { className: "account-address-form-wrapper__title", "data-testid": "addressesFormTitle", children: o }) : null, n($e, { "data-testid": "noPermissionAlert", className: "account-address-form-wrapper__notification", type: "warning", variant: "secondary", heading: _e })] }) : S("div", { className: q(["account-address-form-wrapper", u]), children: [o ? n("div", { className: "account-address-form-wrapper__title", "data-testid": "addressesFormTitle", children: o }) : null, P.text ? n($e, { "data-testid": "inLineAlert", className: "account-address-form-wrapper__notification", type: P.type, variant: "secondary", heading: P.text, icon: P.icon }) : null, S(pt, { regionOptions: K, forwardFormRef: s, slots: l, className: "account-address-form", name: t || "addressesForm", fieldsConfig: $, onSubmit: C || (h ? F : U), setInputChange: z, loading: I, showFormLoader: a, showSaveCheckBox: N, handleSaveCheckBoxAddress: X, saveCheckBoxAddress: V, onChange: L, fieldIdPrefix: A, children: [h ? n("input", { type: "hidden", name: "addressId", value: h, "data-testid": "hidden_test_id" }) : null, e ? null : n("div", { className: q(["dropin-field account-address-form-wrapper__buttons", ["account-address-form-wrapper__buttons--empty", N]]), children: l != null && l.AddressFormActions ? n(Ve, { "data-testid": "addressFormActions", name: "AddressFormActions", slot: l.AddressFormActions, context: { handleUpdateAddress: F, handleCreateAddress: U, addressId: h } }) : n(pe, { children: N ? null : S(pe, { children: [n(ve, { type: "button", onClick: de, variant: "secondary", disabled: I || ue, children: k.secondaryButton }), n(ve, { disabled: I || ue, children: k.primaryButton })] }) }) })] }, ke)] }) : null;
}, An = () => {
  const e = sessionStorage.getItem("accountStoreConfig");
  if (!e) return null;
  try {
    return JSON.parse(e);
  } catch (t) {
    return console.error("Failed to parse cached store config:", t), sessionStorage.removeItem("accountStoreConfig"), null;
  }
}, Fa = () => {
  const [e, t] = y(!0), [a, r] = y(null), [i, s] = y(null), l = (o) => {
    const { minLength: u, requiredCharacterClasses: m, shoppingAssistanceEnabled: c, shoppingAssistanceCheckboxTitle: p, shoppingAssistanceCheckboxTooltip: B } = o;
    r({ minLength: u, requiredCharacterClasses: m }), s({ shoppingAssistanceEnabled: c, shoppingAssistanceCheckboxTitle: p, shoppingAssistanceCheckboxTooltip: B });
  };
  return W(() => {
    const o = An();
    if (o) {
      l(o), t(!1);
      return;
    }
    lt().then((u) => {
      u && (sessionStorage.setItem("accountStoreConfig", JSON.stringify(u)), l(u));
    }).catch((u) => {
      console.error("Failed to load store config:", u);
    }).finally(() => {
      t(!1);
    });
  }, []), { loading: e, passwordConfigs: a, remoteShoppingAssistanceConfigs: i };
}, Cn = ({ currentPassword: e, newPassword: t, confirmPassword: a, translations: r }) => {
  let i = { ...Va };
  const s = !e.length && !t.length && !a.length, l = e.length && t !== a;
  return s ? (i = { ...i, currentPassword: r.requiredFieldError, newPassword: r.requiredFieldError, confirmPassword: r.requiredFieldError }, { isValid: !1, errors: i }) : e.length ? t.length ? a.length ? l ? (i = { ...i, currentPassword: "", newPassword: "", confirmPassword: r.passwordMismatch }, { isValid: !1, errors: i }) : { isValid: !0, errors: i } : (i = { ...i, confirmPassword: r.requiredFieldError }, { isValid: !1, errors: i }) : (i = { ...i, newPassword: r.requiredFieldError }, { isValid: !1, errors: i }) : (i = { ...i, currentPassword: r.requiredFieldError }, { isValid: !1, errors: i });
}, ht = (e, t) => {
  if (t <= 1) return !0;
  const a = /[0-9]/.test(e) ? 1 : 0, r = /[a-z]/.test(e) ? 1 : 0, i = /[A-Z]/.test(e) ? 1 : 0, s = /[^a-zA-Z0-9\s]/.test(e) ? 1 : 0;
  return a + r + i + s >= t;
}, Va = { currentPassword: "", newPassword: "", confirmPassword: "" }, Bn = ({ passwordConfigs: e, handleSetInLineAlert: t, handleHideChangePassword: a }) => {
  const r = J({ requiredFieldError: "Account.FormText.requiredFieldError", passwordMismatch: "Account.minifiedView.CustomerInformation.changePassword.passwordValidationMessage.passwordMismatch", incorrectCurrentPassword: "Account.minifiedView.CustomerInformation.changePassword.passwordValidationMessage.incorrectCurrentPassword", passwordUpdateMessage: "Account.minifiedView.CustomerInformation.changePassword.passwordValidationMessage.passwordUpdateMessage" }), [i, s] = y(!1), [l, o] = y(!1), [u, m] = y(""), [c, p] = y(""), [B, _] = y(""), [g, w] = y({ currentPassword: "", newPassword: "", confirmPassword: "" }), v = D(() => {
    a(() => {
      t({}), w(Va);
    });
  }, [a, t]), f = D((L) => {
    m(L), w((x) => ({ ...x, currentPassword: L ? "" : r.requiredFieldError }));
  }, [r]), A = D((L) => {
    p(L), w((x) => ({ ...x, newPassword: L ? "" : r.requiredFieldError }));
  }, [r]), C = D((L) => {
    _(L), w((x) => ({ ...x, confirmPassword: L ? "" : r.requiredFieldError }));
  }, [r]), b = D((L) => {
    const { name: x, value: T } = L == null ? void 0 : L.target;
    w((O) => ({ ...O, [x]: T ? "" : r.requiredFieldError }));
  }, [r]), E = D(() => {
    const { isValid: L, errors: x } = Cn({ currentPassword: u, newPassword: c, confirmPassword: B, translations: r });
    return w(x), L;
  }, [u, c, B, r]), d = D((L) => {
    L.preventDefault(), o(!0);
    const x = (e == null ? void 0 : e.requiredCharacterClasses) ?? 0, T = (e == null ? void 0 : e.minLength) ?? 1;
    if (!E()) {
      s(!0), o(!1);
      return;
    }
    if (!ht(c, x) || T > (c == null ? void 0 : c.length)) {
      s(!0), o(!1);
      return;
    }
    Ht({ currentPassword: u, newPassword: c }).then((O) => {
      if (!(O != null && O.length)) {
        o(!1);
        return;
      }
      m(""), p(""), _(""), w(Va), s(!1), t({ type: "success", text: r.passwordUpdateMessage });
    }).catch((O) => {
      O.message === "Invalid login or password." && t({ type: "error", text: r.incorrectCurrentPassword }), O.message === "The account is locked." && t({ type: "error", text: O.message });
    }), o(!1);
  }, [e, E, c, u, t, r]);
  return { hideChangePassword: v, handleOnBlurPassword: b, handleConfirmPasswordChange: C, handleNewPasswordChange: A, handleCurrentPasswordChange: f, mutationChangePassword: d, currentPassword: u, newPassword: c, confirmPassword: B, passwordErrors: g, submitLoading: l, isClickSubmit: i };
}, Ln = ({ passwordConfigs: e, isClickSubmit: t, password: a }) => {
  const r = J({ messageLengthPassword: "Account.minifiedView.CustomerInformation.changePassword.passwordValidationMessage.messageLengthPassword" }), [i, s] = y("pending");
  W(() => {
    if (!e) return;
    const o = ht(a, e.requiredCharacterClasses);
    t && a.length > 0 ? s(o ? "success" : "error") : t && a.length === 0 ? s("pending") : s(o ? "success" : "pending");
  }, [t, e, a]);
  const l = ye(() => {
    var o;
    if (!e) return;
    const u = { status: "pending", icon: "pending", message: (o = r.messageLengthPassword) == null ? void 0 : o.replace("{minLength}", `${e.minLength}`) };
    return a.length && a.length >= e.minLength ? { ...u, icon: "success", status: "success" } : a.length && a.length < e.minLength ? t ? { ...u, icon: "error", status: "error" } : { ...u, icon: "pending", status: "pending" } : u;
  }, [e, r.messageLengthPassword, a == null ? void 0 : a.length, t]);
  return { isValidUniqueSymbols: i, defaultLengthMessage: l };
}, xn = (e, t, a, r, i) => e === "error" || (t == null ? void 0 : t.status) === "error" || a && r.trim().length === 0 ? i.newPassword : void 0, Sn = ({ handleHideChangePassword: e, handleSetInLineAlert: t, inLineAlertProps: a }) => {
  const { passwordConfigs: r } = Fa(), { hideChangePassword: i, handleOnBlurPassword: s, handleConfirmPasswordChange: l, handleNewPasswordChange: o, handleCurrentPasswordChange: u, mutationChangePassword: m, currentPassword: c, newPassword: p, confirmPassword: B, passwordErrors: _, submitLoading: g, isClickSubmit: w } = Bn({ passwordConfigs: r, handleSetInLineAlert: t, handleHideChangePassword: e }), { isValidUniqueSymbols: v, defaultLengthMessage: f } = Ln({ password: p, isClickSubmit: w, passwordConfigs: r }), A = J({ containerTitle: "Account.minifiedView.CustomerInformation.changePassword.containerTitle", currentPasswordPlaceholder: "Account.minifiedView.CustomerInformation.changePassword.currentPassword.placeholder", currentPasswordFloatingLabel: "Account.minifiedView.CustomerInformation.changePassword.currentPassword.floatingLabel", newPasswordPlaceholder: "Account.minifiedView.CustomerInformation.changePassword.newPassword.placeholder", newPasswordFloatingLabel: "Account.minifiedView.CustomerInformation.changePassword.newPassword.floatingLabel", confirmPasswordPlaceholder: "Account.minifiedView.CustomerInformation.changePassword.confirmPassword.placeholder", confirmPasswordFloatingLabel: "Account.minifiedView.CustomerInformation.changePassword.confirmPassword.floatingLabel", buttonSecondary: "Account.minifiedView.CustomerInformation.changePassword.buttonSecondary", buttonPrimary: "Account.minifiedView.CustomerInformation.changePassword.buttonPrimary" });
  return S(Le, { className: "account-change-password", variant: "secondary", children: [n(Ue, { title: A.containerTitle, divider: !1, className: "account-change-password__title", level: 3 }), a.text ? n($e, { className: "account-change-password__notification", type: a.type, variant: "secondary", heading: a.text, icon: a.icon, "data-testid": "changePasswordInLineAlert" }) : null, S("div", { className: "account-change-password__fields", children: [n(da, { className: "account-change-password__fields-item", autoComplete: "current-password", name: "currentPassword", placeholder: A.currentPasswordPlaceholder, floatingLabel: A.currentPasswordFloatingLabel, errorMessage: _.currentPassword, defaultValue: c, onValue: u, onBlur: s }), n(da, { className: "account-change-password__fields-item", autoComplete: "new-password", name: "newPassword", placeholder: A.newPasswordPlaceholder, floatingLabel: A.newPasswordFloatingLabel, minLength: r == null ? void 0 : r.minLength, validateLengthConfig: f, uniqueSymbolsStatus: v, requiredCharacterClasses: r == null ? void 0 : r.requiredCharacterClasses, errorMessage: xn(v, f, w, p, _), defaultValue: p, onValue: o, onBlur: s }), n(da, { className: "account-change-password__fields-item", autoComplete: "new-password", name: "confirmPassword", placeholder: A.confirmPasswordPlaceholder, floatingLabel: A.confirmPasswordFloatingLabel, errorMessage: _.confirmPassword, defaultValue: B, onValue: l, onBlur: s })] }), S("div", { className: "account-change-password__actions", children: [n(ve, { type: "button", disabled: g, onClick: i, variant: "secondary", children: A.buttonSecondary }), n(ve, { variant: "primary", type: "button", disabled: g, onClick: m, children: A.buttonPrimary })] })] });
}, Pn = ({ inLineAlertProps: e, errorPasswordEmpty: t, passwordValue: a, showPasswordOnEmailChange: r, submitLoading: i, formFieldsList: s, handleHideEditForm: l, handleUpdateCustomerInformation: o, handleInputChange: u, handleSetPassword: m, handleOnBlurPassword: c }) => {
  const p = J({ buttonSecondary: "Account.minifiedView.CustomerInformation.editCustomerInformation.buttonSecondary", buttonPrimary: "Account.minifiedView.CustomerInformation.editCustomerInformation.buttonPrimary", placeholder: "Account.minifiedView.CustomerInformation.editCustomerInformation.passwordField.placeholder", floatingLabel: "Account.minifiedView.CustomerInformation.editCustomerInformation.passwordField.floatingLabel", containerTitle: "Account.minifiedView.CustomerInformation.editCustomerInformation.containerTitle", requiredFieldError: "Account.FormText.requiredFieldError" });
  return S(Le, { variant: "secondary", className: "account-edit-customer-information", children: [n(Ue, { title: p.containerTitle, divider: !1, className: "account-edit-customer-information__title", level: 3 }), e.text ? n($e, { className: "account-edit-customer-information__notification", type: e.type, variant: "secondary", heading: e.text, icon: e.icon, "data-testid": "editCustomerInLineAlert" }) : null, S(pt, { loading: i, fieldsConfig: s || [], name: "editCustomerInformation", className: "account-edit-customer-information-form", onSubmit: o, setInputChange: u, children: [r ? n("div", { className: "account-edit-customer-information__password", children: n(da, { autoComplete: "current-password", name: "password", placeholder: p.placeholder, floatingLabel: p.floatingLabel, errorMessage: t ? p.requiredFieldError : void 0, defaultValue: a, onValue: m, onBlur: c }) }) : null, S("div", { className: "account-edit-customer-information__actions", children: [n(ve, { disabled: i, type: "button", variant: "secondary", onClick: () => l(), children: p.buttonSecondary }), n(ve, { disabled: i, type: "submit", variant: "primary", children: p.buttonPrimary })] })] })] });
}, kn = ({ createdAt: e, slots: t, orderedCustomerData: a, showEditForm: r, showChangePassword: i, handleShowChangePassword: s, handleShowEditForm: l }) => {
  const o = J({ buttonSecondary: "Account.minifiedView.CustomerInformation.customerInformationCard.buttonSecondary", buttonSecondaryAriaLabel: "Account.minifiedView.CustomerInformation.customerInformationCard.buttonSecondaryAriaLabel", buttonPrimary: "Account.minifiedView.CustomerInformation.customerInformationCard.buttonPrimary", buttonPrimaryAriaLabel: "Account.minifiedView.CustomerInformation.customerInformationCard.buttonPrimaryAriaLabel", accountCreation: "Account.minifiedView.CustomerInformation.customerInformationCard.accountCreation" });
  return n(Le, { variant: "secondary", className: q(["account-customer-information-card", ["account-customer-information-card-short", i || r]]), children: S("div", { className: "account-customer-information-card__wrapper", children: [S("div", { className: "account-customer-information-card__actions", children: [n(ve, { type: "button", variant: "tertiary", "aria-label": o.buttonSecondaryAriaLabel, onClick: s, children: o.buttonSecondary }), n(ve, { type: "button", variant: "tertiary", "aria-label": o.buttonPrimaryAriaLabel, onClick: l, children: o.buttonPrimary })] }), n("div", { className: "account-customer-information-card__content", children: t != null && t.CustomerData ? n(Ve, { name: "CustomerData", slot: t == null ? void 0 : t.CustomerData, context: { customerData: a } }) : S(pe, { children: [a == null ? void 0 : a.map((u, m) => {
    const c = u != null && u.label ? `${u.label}: ${u == null ? void 0 : u.value}` : u == null ? void 0 : u.value;
    return n("p", { "data-testid": `${u.name}_${m}`, children: c }, `${u.name}_${m}`);
  }), S("p", { children: [o.accountCreation, ": ", e] })] }) })] }) });
};
function Nn(e) {
  if (!e) return [];
  const t = `${e.firstName} ${e.lastName}`.trim(), a = e.street ?? "", r = e.city ?? "", i = e.region || void 0, s = e.postcode ?? "", l = e.countryCode ?? "";
  let o = "";
  r && i ? o = `${r}, ${(i == null ? void 0 : i.regionCode) ?? ""}`.trim() : r ? o = r : i && (o = (i == null ? void 0 : i.regionCode) ?? "");
  let u = o;
  s && (u = o ? `${o} ${s}` : s);
  let m = u;
  return l && (m = u ? `${u}, ${l}` : l), [t, a, m];
}
const et = ({ title: e, address: t, selected: a, busy: r, onChange: i }) => {
  const [s, l, o] = Nn(t);
  return n("div", { className: "account-address-validation__option", children: n(xt, { busy: r, className: "account-address-validation__radio", label: S("div", { children: [n("div", { className: "account-address-validation__option-title", children: n("strong", { children: e }) }), s && n("div", { children: s }), l && n("div", { children: l }), o && n("div", { children: o })] }), name: "address-validation-choice", selected: a, value: e, onChange: i }) });
}, In = ({ busy: e = !1, className: t, originalAddress: a, onSelectionChange: r, selection: i, suggestedAddress: s }) => {
  const l = !!s, o = J({ title: "Account.AddressValidation.title", subtitle: "Account.AddressValidation.subtitle", suggestedAddress: "Account.AddressValidation.suggestedAddress", originalAddress: "Account.AddressValidation.originalAddress" });
  return S("div", { className: q(["account-address-validation", t]), children: [n(Ue, { className: "account-address-validation__title", divider: !1, title: o.title, level: 1 }), n("div", { className: "account-address-validation__subtitle", children: o.subtitle }), S("div", { className: q(["account-address-validation__options", e && "account-address-validation__options--busy"]), children: [l && n(et, { address: s, busy: e, selected: i === "suggested", title: o.suggestedAddress, onChange: () => r("suggested") }), n(et, { address: a, busy: e, selected: i === "original", title: o.originalAddress, onChange: () => r("original") })] })] });
}, En = ({ loading: e, isRemoteShoppingAssistanceAvailable: t, isRemoteShoppingAssistanceEnabled: a, showAlert: r, checkboxLabel: i, checkboxTooltip: s, alertMessage: l, featureDisabledMessage: o, handleCheckboxChange: u, handleDismissAlert: m }) => {
  const [c, p] = y(!1);
  return e ? n(Ke, { children: n(ce, { variant: "row" }) }) : !e && !t ? n("div", { className: "account-seller-assisted-buying-settings-control__alert", children: n(ra, { heading: o }) }) : S("div", { className: "account-seller-assisted-buying-settings-control", children: [!a && r && n("div", { className: "account-seller-assisted-buying-settings-control__alert", children: n($e, { variant: "secondary", type: "warning", heading: l, onDismiss: m }) }), S("div", { className: "account-seller-assisted-buying-settings-control__checkbox-row", children: [n(Ze, { children: n(Da, { name: "allowRemoteShoppingAssistance", value: "true", placeholder: i, label: i, checked: a, onChange: (B) => u(B.currentTarget.checked) }) }), s ? S("div", { className: "account-seller-assisted-buying-settings-control__info-container", children: [n("button", { type: "button", className: "account-seller-assisted-buying-settings-control__info-icon", onMouseEnter: () => p(!0), onMouseLeave: () => p(!1), onFocusCapture: () => p(!0), onBlurCapture: () => p(!1), "aria-label": s, children: "?" }), c ? S("span", { className: "account-seller-assisted-buying-settings-control__tooltip", role: "tooltip", children: [s, n("span", { className: "account-seller-assisted-buying-settings-control__tooltip-arrow" })] }) : null] }) : null] })] });
}, Vn = ({ loading: e, adminAssistanceActions: t, tableHeaders: a, actionTypesMap: r, emptyStateMessage: i, featureDisabledMessage: s, isRemoteShoppingAssistanceAvailable: l = !0, errorMessage: o, currentPage: u, onPageChange: m, withWrapper: c = !0 }) => {
  var p;
  if (e) return S(Ke, { children: [n(ce, { variant: "row", fullWidth: !0 }), n(ce, { variant: "row", fullWidth: !0 }), n(ce, { variant: "row", fullWidth: !0 })] });
  if (!l) return n("div", { className: "account-seller-assisted-buying-activity-table__alert", children: n(ra, { heading: s }) });
  if (o) return n("div", { className: "account-seller-assisted-buying-activity-table__error", children: n(ra, { heading: o }) });
  if (!((p = t == null ? void 0 : t.items) != null && p.length)) return n("div", { className: "account-seller-assisted-buying-activity-table__empty", children: n(ra, { heading: i }) });
  const B = [{ label: a.action, key: "action", ariaLabel: a.action }, { label: a.date, key: "date", ariaLabel: a.date }, { label: a.details, key: "details", ariaLabel: a.details }], _ = t.items.map((f) => ({ action: r[f.action] || f.action, date: f.date, details: f.details })), g = t.pageInfo.totalPages, w = g > 1, v = n("div", { className: "account-seller-assisted-buying-activity-table", children: n("div", { className: "account-seller-assisted-buying-activity-table__table-wrapper", children: n(Lt, { columns: B, rowData: _, mobileLayout: "stacked", className: "account-seller-assisted-buying-activity-table__table" }) }) });
  return S(pe, { children: [c ? n(Le, { variant: "secondary", className: q(["account-seller-assisted-buying-activity-table-card"]), children: v }) : v, w && n("div", { className: "account-seller-assisted-buying-activity-table__pagination", children: n(Xe, { currentPage: u, totalPages: g, onChange: m }) })] });
}, ft = ({ cardBrand: e, lastFourDigits: t, expired: a = !1, onRemove: r, variant: i = "secondary", minifiedView: s = !1 }) => {
  const l = ga(), o = J({ actionRemove: "Account.Payments.paymentCard.actionRemove", cardEndingIn: "Account.Payments.paymentCard.cardEndingIn", expiredLabel: "Account.Payments.paymentCard.expiredLabel" }), u = D(() => {
    r == null || r();
  }, [r]), m = `•••• ${t}`, c = `${o.cardEndingIn} ${m}`;
  return S(Le, { variant: i, className: q(["account-payment-card", s && "account-payment-card--minified"]), "data-testid": "paymentCard", children: [n("div", { className: "account-payment-card__action", children: r ? n(ve, { type: "button", variant: "tertiary", onClick: u, "data-testid": "removeButton", "aria-label": `${o.actionRemove} ${e} ${c}`, "aria-describedby": l, children: o.actionRemove }) : null }), S("div", { className: "account-payment-card__description", id: l, children: [n("p", { className: "account-payment-card__card-brand", "data-testid": "cardBrand", children: e }), n("p", { className: "account-payment-card__card-number", "data-testid": "cardNumber", children: c })] }), a ? n("div", { className: "account-payment-card__labels", "data-testid": "expiredTag", children: n(ea, { label: (o.expiredLabel ?? "Expired").toLocaleUpperCase() }) }) : null] });
}, at = "account/customerPaymentTokens", vt = "__REMOVE_FAILED__", Tn = (e) => {
  const t = Te("api"), a = Te(void 0), [r, i] = y([]), [s, l] = y(!0), [o, u] = y(null), [m, c] = y(null), [p, B] = y(null), _ = D(async () => {
    l(!0), u(null), c(null);
    try {
      const f = await Ut(e);
      t.current = "api", i(f);
    } catch (f) {
      i([]), u(f instanceof Error ? f.message : String(f));
    } finally {
      l(!1);
    }
  }, [e]);
  W(() => {
    let f = !1, A = !1;
    const C = Ba.on(at, (b) => {
      f || (A = !0, t.current = "event", i(Array.isArray(b) ? b : []), u(null), l(!1));
    }, { eager: !0 });
    return (!C || !A) && _(), () => {
      f = !0, C == null || C.off();
    };
  }, [_]);
  const g = (e == null ? void 0 : e.join(",")) ?? "";
  W(() => {
    if (t.current === "api") {
      if (a.current === void 0) {
        a.current = g;
        return;
      }
      a.current !== g && (a.current = g, _());
    }
  }, [g, _]);
  const w = D(async (f) => {
    c(null), B(f);
    try {
      await qt(f) ? i((A) => A.filter((C) => C.publicHash !== f)) : c(vt);
    } catch (A) {
      c(A instanceof Error ? A.message : String(A));
    } finally {
      B(null);
    }
  }, []), v = D(async () => {
    if (t.current === "event") {
      const f = Ba.lastPayload(at);
      if (f === void 0) return;
      i(Array.isArray(f) ? f : []), u(null), c(null);
      return;
    }
    await _();
  }, [_]);
  return { items: r, loading: s, loadError: o, actionError: m, removingHash: p, removeToken: w, refetch: v };
}, Dn = ({ className: e, withHeader: t = !0, minifiedView: a = !1, filterPaymentMethodCodes: r }) => {
  const i = J({ containerTitle: "Account.Payments.containerTitle", loadError: "Account.Payments.loadError", removeError: "Account.Payments.removeError" }), { items: s, loading: l, loadError: o, actionError: u, removingHash: m, removeToken: c } = Tn(r), [p, B] = y(null), _ = D(() => {
    B(null);
  }, []), g = D(async () => {
    p && (await c(p.publicHash), B(null));
  }, [p, c]), w = u === vt ? i.removeError : u ?? "", v = s.length > 0 ? s.map((A) => {
    const { publicHash: C, ...b } = A;
    return n(ft, { ...b, minifiedView: a, onRemove: m !== null ? void 0 : () => B(A) }, C);
  }) : null, f = s.length === 0 && !o ? n("div", { className: "account-payment-methods__empty", "data-testid": "paymentMethodsEmpty", children: n(ma, { isEmpty: !0, typeList: "payments", minifiedView: a }) }) : null;
  return S("div", { className: q(["account-payment-methods", e]), "data-testid": "paymentMethods", children: [t ? n(Ue, { "aria-label": i.containerTitle, role: "region", title: i.containerTitle, divider: !a, className: q(["account-payment-methods-header-title", ["account-payment-methods-header", a]]), level: a ? 2 : 1 }) : null, o ? n($e, { className: "account-payment-methods__alert", type: "error", variant: "secondary", heading: i.loadError, description: o, icon: n(Pa, {}), "data-testid": "paymentMethodsLoadError" }) : null, u && !o ? n($e, { className: "account-payment-methods__alert", type: "error", variant: "secondary", heading: w, icon: n(Pa, {}), "data-testid": "paymentMethodsActionError" }) : null, n(Mn, { open: p !== null, submitLoading: p !== null && m === p.publicHash, onRemoveToken: () => {
    g();
  }, closeModal: _, cardBrand: p == null ? void 0 : p.cardBrand, lastFourDigits: p == null ? void 0 : p.lastFourDigits, expired: p == null ? void 0 : p.expired, variant: p == null ? void 0 : p.variant, minifiedView: a }), l ? n(ia, { testId: "paymentMethodsLoader" }) : n("div", { className: "account-payment-methods__list", children: v ?? f })] });
}, Mn = ({ open: e, submitLoading: t, onRemoveToken: a, closeModal: r, cardBrand: i, lastFourDigits: s, expired: l, variant: o, minifiedView: u }) => {
  const m = J({ title: "Account.Payments.removePaymentModal.title", description: "Account.Payments.removePaymentModal.description", actionCancel: "Account.Payments.removePaymentModal.actionCancel", actionConfirm: "Account.Payments.removePaymentModal.actionConfirm" });
  return e ? n(it, { className: "account-payment-modal--overlay", title: n("h3", { children: m.title }), size: "full", "data-testid": "paymentModal", showCloseButton: !0, onClose: r, children: S("div", { className: "account-payment-modal", children: [t ? n("div", { className: "account-payment-modal__spinner", "data-testid": "progressSpinner", children: n(st, { stroke: "4", size: "large" }) }) : null, n("p", { children: m.description }), i && s ? n(ft, { cardBrand: i, lastFourDigits: s, expired: l, variant: o, minifiedView: u }) : null, S("div", { className: "account-payment-modal__buttons", children: [n(ve, { type: "button", onClick: r, variant: "secondary", disabled: t, children: m.actionCancel }), n(ve, { disabled: t, onClick: a, children: m.actionConfirm })] })] }) }) : null;
}, Fn = ({ review: e, productUrl: t, formattedDate: a, headingLevel: r = 2 }) => {
  var i, s;
  const l = J({ productUnavailable: "Account.ProductReviews.productUnavailable", unrated: "Account.ProductReviews.unrated", averageRating: "Account.ProductReviews.averageRating" }), o = r === 2 ? "h2" : "h3";
  return n("article", { className: "account-product-review-details", children: S(Le, { variant: "secondary", children: [S("div", { className: "account-product-review-details__product", children: [((i = e.product) == null ? void 0 : i.thumbnail) && n("img", { src: e.product.thumbnail.url, alt: e.product.thumbnail.label, width: 180, height: 180, loading: "lazy" }), e.product && t ? n("a", { href: t, children: e.product.name }) : n("p", { children: ((s = e.product) == null ? void 0 : s.name) ?? l.productUnavailable })] }), S("div", { className: "account-product-review-details__content", children: [n(o, { className: "account-product-review-details__summary", children: e.summary }), S("div", { className: "account-product-review-details__average-rating", role: "group", "aria-label": l.averageRating, children: [n("span", { children: l.averageRating }), e.rating === null ? n("span", { children: l.unrated }) : n(Ca, { rating: e.rating, valueDisplay: "value" })] }), n("p", { className: "account-product-review-details__text", children: e.text }), n("time", { dateTime: e.createdAt.slice(0, 10), children: n($a, { id: "Account.ProductReviews.submittedOn", fields: { date: a } }) }), e.ratingsBreakdown.length > 0 && n("dl", { className: "account-product-review-details__criteria", children: e.ratingsBreakdown.map((u, m) => S("div", { children: [n("dt", { children: n($a, { id: "Account.ProductReviews.criterionRating", fields: { name: u.name } }) }), n("dd", { children: n(Ca, { rating: u.value, valueDisplay: "value" }) })] }, m)) })] })] }) });
}, On = { ProductReviews: { title: "My Product Reviews", detailsTitle: "Review Details", error: "Unable to load your reviews.", retry: "Try again", dateUnavailable: "Date unavailable" } }, Qe = { Account: On }, $n = ({ initialPageSize: e, page: t, pageSize: a, currentPage: r, selected: i, loading: s, failed: l, changePage: o, selectReview: u, clearSelection: m, retry: c, enabled: p = !0, authenticated: B = !0, withHeader: _ = !0, minifiedView: g = !1, routeReviewsList: w, routeProduct: v, slots: f, className: A, ...C }) => {
  const b = J({ title: "Account.ProductReviews.title", minifiedTitle: "Account.ProductReviews.minifiedTitle", viewAll: "Account.ProductReviews.viewAll", detailsTitle: "Account.ProductReviews.detailsTitle", created: "Account.ProductReviews.created", product: "Account.ProductReviews.product", productUnavailable: "Account.ProductReviews.productUnavailable", rating: "Account.ProductReviews.rating", review: "Account.ProductReviews.review", seeDetails: "Account.ProductReviews.seeDetails", back: "Account.ProductReviews.back", loading: "Account.ProductReviews.loading", empty: "Account.ProductReviews.empty", error: "Account.ProductReviews.error", retry: "Account.ProductReviews.retry", disabled: "Account.ProductReviews.disabled", signIn: "Account.ProductReviews.signIn", dateUnavailable: "Account.ProductReviews.dateUnavailable", pageSize: "Account.ProductReviews.pageSize", pagination: "Account.ProductReviews.pagination", firstPage: "Account.ProductReviews.firstPage", selectionUnavailable: "Account.ProductReviews.selectionUnavailable", unrated: "Account.ProductReviews.unrated" }), E = Te(null), d = Te(/* @__PURE__ */ new Map()), L = `account-reviews-${ga()}`, x = `${L}-details`, T = g ? b.minifiedTitle : b.title, O = b.dateUnavailable ?? Qe.Account.ProductReviews.dateUnavailable;
  W(() => {
    var h;
    i && ((h = E.current) == null || h.focus());
  }, [i]);
  const k = () => {
    const h = i == null ? void 0 : i.index;
    m(), requestAnimationFrame(() => {
      var I;
      h !== void 0 && ((I = d.current.get(h)) == null || I.focus());
    });
  }, Z = !i && window.location.hash.endsWith("-details"), N = (h) => {
    if (!h.product) return b.productUnavailable;
    const I = v == null ? void 0 : v(h.product);
    return I ? n("a", { href: I, children: h.product.name }) : h.product.name;
  }, P = (h) => {
    const I = h.rating === null ? b.unrated : n(Ca, { rating: h.rating });
    return f != null && f.Rating ? n(Ve, { name: "Rating", slot: f.Rating, context: { review: h }, children: I }) : I;
  };
  return n("div", { ...C, className: q(["account-product-reviews", ["account-product-reviews--minified", g], A]), "aria-busy": p && B && s, children: p ? B ? i ? S("section", { id: x, "aria-labelledby": `${x}-heading`, children: [n("div", { ref: E, id: `${x}-heading`, tabIndex: -1, children: n(Ue, { className: "account-product-reviews__header", title: b.detailsTitle ?? Qe.Account.ProductReviews.detailsTitle, level: _ ? 1 : 2 }) }), f != null && f.ReviewDetails ? n(Ve, { name: "ReviewDetails", slot: f.ReviewDetails, context: { review: i.review, productUrl: i.review.product ? v == null ? void 0 : v(i.review.product) : void 0 } }) : n(Fn, { review: i.review, productUrl: i.review.product ? v == null ? void 0 : v(i.review.product) : void 0, formattedDate: i.review.createdDate ?? O, headingLevel: _ ? 2 : 3 }), n("a", { className: "account-product-reviews__back", href: `#${L}`, onClick: (h) => {
    h.preventDefault(), k();
  }, children: b.back })] }) : S("section", { id: L, children: [_ && n(Ue, { className: "account-product-reviews__header", title: T ?? Qe.Account.ProductReviews.title, level: g ? 2 : 1, divider: !g }), Z && n("p", { role: "status", children: b.selectionUnavailable }), s ? S(pe, { children: [n("p", { role: "status", children: b.loading }), n(Ke, { "aria-hidden": "true", children: n(ce, { variant: "row", size: "xsmall", fullWidth: !0, lines: 3 }) })] }) : l ? n($e, { type: "error", variant: "secondary", heading: b.error ?? Qe.Account.ProductReviews.error, additionalActions: [{ label: b.retry ?? Qe.Account.ProductReviews.retry, onClick: c }] }) : t && !t.items.length ? n("p", { role: "status", children: b.empty }) : null, g && t && t.items.length > 0 && n("ul", { className: "account-product-reviews__summary", "aria-label": T, children: t.items.map((h, I) => n("li", { children: S(Le, { variant: "secondary", children: [n("div", { className: "account-product-reviews__summary-product", children: N(h) }), n("div", { className: "account-product-reviews__rating", children: P(h) }), n("p", { className: "account-product-reviews__summary-text", children: h.summary }), n("span", { className: "account-product-reviews__summary-date", children: h.createdDate ?? O })] }) }, I)) }), !g && t && t.items.length > 0 && n("div", { className: "account-product-reviews__table", role: "region", "aria-label": T, tabIndex: 0, children: S("table", { children: [n("thead", { children: S("tr", { children: [n("th", { scope: "col", children: b.created }), n("th", { scope: "col", children: b.product }), n("th", { scope: "col", children: b.rating }), n("th", { scope: "col", children: b.review }), n("th", { scope: "col", children: n("span", { className: "account-product-reviews__sr-only", children: b.seeDetails }) })] }) }), n("tbody", { children: t.items.map((h, I) => S("tr", { children: [n("td", { className: "account-product-reviews__date", children: h.createdDate ?? O }), n("td", { children: N(h) }), n("td", { className: "account-product-reviews__rating", children: P(h) }), n("td", { children: h.summary }), n("td", { className: "account-product-reviews__action", children: n("a", { href: `#${x}`, ref: ($) => {
    $ ? d.current.set(I, $) : d.current.delete(I);
  }, onClick: ($) => {
    $.preventDefault(), u(h, I);
  }, children: b.seeDetails }) })] }, I)) })] }) }), g && w && n("a", { className: "account-product-reviews__view-all", href: w(), children: S(Le, { variant: "secondary", children: [n("span", { children: b.viewAll }), n(na, { source: pa, size: "32", stroke: "2" })] }) }), t && !g && S("div", { className: "account-product-reviews__paging", children: [t.pageInfo.currentPage > t.pageInfo.totalPages && t.pageInfo.currentPage > 1 ? n(ve, { onClick: () => o(1), children: b.firstPage }) : null, t.pageInfo.totalPages > 1 && n("nav", { "aria-label": b.pagination, children: n(Xe, { currentPage: r, totalPages: t.pageInfo.totalPages, onChange: (h) => o(h) }) }), n(Ze, { className: "account-product-reviews__page-size", label: b.pageSize, disabled: s, children: n(Ma, { id: `${L}-page-size`, name: "reviewPageSize", "aria-label": b.pageSize, value: String(a), disabled: s, options: Array.from(/* @__PURE__ */ new Set([e, 10, 20, 50])).sort((h, I) => h - I).map((h) => ({ value: String(h), text: String(h) })), handleSelect: (h) => {
    if (!(h.target instanceof HTMLSelectElement)) throw new TypeError("Expected a review page-size selection.");
    o(1, Number(h.target.value));
  } }) })] })] }) : n("p", { role: "status", children: b.signIn }) : n("p", { role: "status", children: b.disabled }) });
}, aa = ({ hideActionFormButtons: e, formName: t, showFormLoader: a, showSaveCheckBox: r, saveCheckBoxValue: i, forwardFormRef: s, slots: l, addressesFormTitle: o, className: u, addressFormId: m, inputsDefaultValueSet: c, billingCheckBoxValue: p, shippingCheckBoxValue: B, showBillingCheckBox: _, showShippingCheckBox: g, hasDefaultShippingAddress: w, hasDefaultBillingAddress: v, isOpen: f, fieldIdPrefix: A, onSubmit: C, onCloseBtnClick: b, onSuccess: E, onError: d, onChange: L, isB2BFlow: x, enforceB2BPermissions: T, permissions: O }) => n("div", { className: q(["account-address-form"]), children: n(_n, { hideActionFormButtons: e, formName: t, showFormLoader: a, slots: l, addressesFormTitle: o, className: u, addressFormId: m, inputsDefaultValueSet: c, shippingCheckBoxValue: B, billingCheckBoxValue: p, showShippingCheckBox: g, showBillingCheckBox: _, hasDefaultShippingAddress: w, hasDefaultBillingAddress: v, isOpen: f, fieldIdPrefix: A, onSubmit: C, onCloseBtnClick: b, onSuccess: E, onError: d, onChange: L, forwardFormRef: s, showSaveCheckBox: r, saveCheckBoxValue: i, isB2BFlow: x, enforceB2BPermissions: T, permissions: O }) });
aa.displayName = "AddressForm";
const Rn = { success: n(_r, {}), warning: n(Lr, {}), error: n(Pa, {}) }, wt = () => {
  const [e, t] = y({}), a = D((r) => {
    if (!(r != null && r.type)) {
      t({});
      return;
    }
    const i = Rn[r.type];
    t({ ...r, icon: i });
  }, []);
  return { inLineAlertProps: e, handleSetInLineAlert: a };
}, Hn = ({ ordersInMinifiedView: e, minifiedView: t, pageSize: a, selectedDate: r, selectedPage: i, searchText: s, handleSetFirstOrderDate: l, handleSetInLineAlert: o }) => {
  const u = J({ searchError: "Account.fullSizeView.OrdersList.OrdersListSearch.error" }), [m, c] = y([]), [p, B] = y({ totalPages: 1, currentPage: 1, pageSize: 1 }), [_, g] = y(!1), [w, v] = y(""), [f, A] = y(0), C = D(() => {
    A((b) => b + 1);
  }, []);
  return W(() => {
    lt().then((b) => {
      v(b.baseMediaUrl);
    });
  }, []), W(() => {
    const b = Ba.on("companyContext/changed", C);
    return () => {
      b == null || b.off();
    };
  }, [C]), W(() => {
    const b = new AbortController();
    return g(!0), o == null || o(), zt(t ? e : a, r, i, s, b.signal).then((E) => {
      if (!b.signal.aborted) {
        if (!(E != null && E.items)) {
          c([]), o == null || o({ type: "error", text: u.searchError });
          return;
        }
        B(E.pageInfo), c(E.items), l == null || l(E.dateOfFirstOrder);
      }
    }).catch(() => {
      b.signal.aborted || (c([]), o == null || o({ type: "error", text: u.searchError }));
    }).finally(() => {
      b.signal.aborted || g(!1);
    }), () => {
      b.abort();
    };
  }, [l, o, t, e, a, r, i, s, f, u.searchError]), { loading: _, orderHistoryListItems: m, pageInfo: p, placeholderImage: w, refetchOrders: C };
}, Aa = (e, t = 1) => {
  const a = /* @__PURE__ */ new Date(), r = new Date(a);
  switch (e) {
    case "sixMonthsAgo": {
      r.setMonth(r.getMonth() - t);
      break;
    }
    case "oneYearAgo": {
      r.setFullYear(r.getFullYear() - t);
      break;
    }
    default:
      return "";
  }
  return { from: r == null ? void 0 : r.toISOString().split("T")[0], to: `${a == null ? void 0 : a.toISOString().split("T")[0]} 23:59:59` };
}, zn = (e) => {
  const t = [], a = (/* @__PURE__ */ new Date()).getFullYear();
  for (let r = e; r <= a - 1; r++) t.push({ value: `{"from":"${r}-01-01","to":"${r + 1}-01-01 23:59:59"}`, text: r.toString() });
  return t;
}, Zn = (e = "selectedDate") => {
  const t = J({ pastSixMonths: "Account.fullSizeView.OrdersList.OrdersListSelectDate.pastSixMonths", currentYear: "Account.fullSizeView.OrdersList.OrdersListSelectDate.currentYear", viewAll: "Account.fullSizeView.OrdersList.OrdersListSelectDate.viewAll" }), [a, r] = y(), [i, s] = y(JSON.stringify(Aa("sixMonthsAgo", 6))), [l, o] = y(1), [u, m] = y("");
  W(() => {
    window == null || window.scrollTo({ top: 100, behavior: "smooth" });
  }, [l]);
  const c = ye(() => {
    const g = [{ value: JSON.stringify(Aa("sixMonthsAgo", 6)), text: t.pastSixMonths }, { value: JSON.stringify(Aa("oneYearAgo", 1)), text: t.currentYear }, { value: "viewAll", text: t.viewAll }];
    if (a) {
      const w = new Date(a).getFullYear();
      g == null || g.splice(2, 0, ...zn(w));
    }
    return g;
  }, [t, a]), p = D((g) => {
    r(g);
  }, []), B = D((g) => {
    const w = g.target.value;
    s(w), o(1);
  }, []), _ = D((g) => {
    m(g), g && e === "allOrders" && s("viewAll"), o(1);
  }, [e]);
  return { selectableDateList: c, selectedDate: i, selectedPage: l, searchText: u, handleSelectDate: B, handleSearch: _, setSelectedPage: o, handleSetFirstOrderDate: p };
}, Un = ({ actionLabel: e, actionDisabled: t, clearLabel: a, onClear: r, error: i, ...s }) => S("div", { className: q(["account-orders-list__search-input", ["account-orders-list__search-input--has-clear", !t], ["account-orders-list__search-input--error", !!i]]), children: [n(nt, { ...s, error: i, "aria-invalid": !!i }), S("div", { className: "account-orders-list__search-actions", children: [t ? null : n(ve, { className: "account-orders-list__search-clear", type: "button", variant: "tertiary", icon: n(Ar, {}), "aria-label": a, onClick: r }), n(ve, { className: "account-orders-list__search-submit", type: "submit", variant: "tertiary", icon: n(Br, {}), "aria-label": e, disabled: t })] })] }), qn = ({ handleSearch: e, refetchOrders: t, searchText: a }) => {
  const r = J({ action: "Account.fullSizeView.OrdersList.OrdersListSearch.action", clear: "Account.fullSizeView.OrdersList.OrdersListSearch.clear", label: "Account.fullSizeView.OrdersList.OrdersListSearch.label", minimumLength: "Account.fullSizeView.OrdersList.OrdersListSearch.minimumLength", placeholder: "Account.fullSizeView.OrdersList.OrdersListSearch.placeholder" }), [i, s] = y(a), [l, o] = y(""), u = Te(null), m = `${ga()}-order-search`, c = !!(i.trim() || a), p = (g) => {
    o(""), s(g), g !== a ? e(g) : g && t();
  }, B = () => {
    const g = i.trim();
    if (g.length > 0 && g.length < jt) {
      o(r.minimumLength);
      return;
    }
    p(g);
  }, _ = () => {
    var g;
    p("");
    const w = (g = u.current) == null ? void 0 : g.elements.namedItem("orderSearch");
    w instanceof HTMLInputElement && w.focus();
  };
  return n("form", { ref: u, className: "account-orders-list__search", role: "search", "aria-label": r.action, onSubmit: (g) => {
    g.preventDefault(), B();
  }, children: n(Ze, { label: r.label, error: l || void 0, children: n(Un, { id: m, name: "orderSearch", value: i, maxLength: Zt, placeholder: r.placeholder, actionLabel: r.action, actionDisabled: !c, clearLabel: r.clear, onClear: _, onInput: (g) => {
    s(g.currentTarget.value), o("");
  } }) }) });
}, jn = ({ className: e, withHeader: t = !0, minifiedView: a = !1, withThumbnails: r = !0, withFilter: i = !0, withSearch: s = !1, searchScope: l = "selectedDate", ordersInMinifiedView: o = 1, pageSize: u = 10, routeOrdersList: m, routeOrderDetails: c, routeReturnDetails: p, routeTracking: B, routeOrderProduct: _, slots: g }) => {
  const w = a ? "minifiedView" : "fullSizeView", v = J({ containerTitle: `Account.${w}.OrdersList.containerTitle`, dateOrderPlaced: `Account.${w}.OrdersList.dateOrderPlaced`, loading: "Account.OrdersList.loading", loaded: "Account.OrdersList.loaded" }), { selectableDateList: f, selectedDate: A, handleSelectDate: C, selectedPage: b, searchText: E, handleSearch: d, setSelectedPage: L, handleSetFirstOrderDate: x } = Zn(l), { inLineAlertProps: T, handleSetInLineAlert: O } = wt(), { pageInfo: k, loading: Z, orderHistoryListItems: N, placeholderImage: P, refetchOrders: h } = Hn({ minifiedView: a, pageSize: u, ordersInMinifiedView: o, selectedDate: A, selectedPage: b, searchText: E, handleSetFirstOrderDate: x, handleSetInLineAlert: O });
  return S("div", { children: [t ? n(Ue, { "aria-label": v.containerTitle, role: "region", title: v.containerTitle, divider: !a, className: q(["account-orders-list-header-title", ["account-orders-list-header", a]]), level: a ? 2 : 1 }) : null, S("div", { className: q(["account-orders-list", e]), children: [n(rt, { message: Z ? v.loading : v.loaded }), !a && (s || i) ? S("div", { className: "account-orders-list__controls", children: [i ? n(Ze, { className: "account-orders-list__date-select", label: v.dateOrderPlaced, children: n(Ma, { id: "orderDatePicker", value: A, name: "orderDatePicker", "aria-label": v.dateOrderPlaced, options: f, handleSelect: C }) }) : null, s ? n(qn, { handleSearch: d, refetchOrders: h, searchText: E }) : null] }) : null, T.text ? n($e, { "data-testid": "ordersListInLineAlert", className: "account-orders-list__notification", type: T.type, variant: "secondary", heading: T.text, icon: T.icon }) : null, Z ? n(pe, { children: Array.from(Array(k == null ? void 0 : k.pageSize).keys()).map((I) => n(ia, { testId: "orderSkeletonLoader", withCard: !1 }, I)) }) : n(pe, { children: N.length ? n(pe, { children: N.map((I, $) => n(Pr, { placeholderImage: P, routeTracking: B, routeOrderProduct: _, routeReturnDetails: p, minifiedView: a, item: I, withThumbnails: r, slots: g, children: g != null && g.OrdersListAction ? n(Ve, { "data-testid": `ordersListActionSlot_${$}`, name: "OrdersListAction", slot: g == null ? void 0 : g.OrdersListAction, context: { orderHistoryListItem: I } }) : n(Wa, { minifiedView: a, orderNumber: I.number, orderToken: I.token, routeOrderDetails: c }) }, $)) }) : n(ma, { isEmpty: !N.length, typeList: "orders", minifiedView: a }) }), !a && (k == null ? void 0 : k.totalPages) > 1 ? n(Xe, { totalPages: k == null ? void 0 : k.totalPages, currentPage: b, onChange: L }) : null, a ? n(Wa, { minifiedView: a, routeOrdersList: m }) : null] })] });
};
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Gn = ({ selectedAddress: e = null, suggestedAddress: t, originalAddress: a, handleSelectedAddress: r }) => {
  const [i, s] = y(e), [l, o] = y(!1), u = ye(() => !t || !a ? null : { ...a, ...t }, [a, t]), m = D(async (c) => {
    s(c);
    const p = c === "suggested" ? u : a;
    o(!0);
    try {
      await (r == null ? void 0 : r({ selection: c, address: p }));
    } finally {
      o(!1);
    }
  }, [u, a, r]);
  return W(() => {
    i && m(i);
  }, [i, m]), n(In, { busy: l, originalAddress: a, selection: i, suggestedAddress: u, onSelectionChange: m });
};
Gn.displayName = "AddressValidation";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Wn = (e, t) => e && t ? "selectedAddress" : e ? "selectedShippingAddress" : t ? "selectedBillingAddress" : "default", Yn = ({ hideActionFormButtons: e, fieldIdPrefix: t, b2bEnabled: a, formName: r, slots: i, title: s, headerLevel: l, addressFormTitle: o, defaultSelectAddressId: u, showFormLoader: m, forwardFormRef: c, showSaveCheckBox: p, saveCheckBoxValue: B, selectShipping: _, selectBilling: g, selectable: w, className: v, withHeader: f, minifiedView: A, withActionsInMinifiedView: C, withActionsInFullSizeView: b, inputsDefaultValueSet: E, showShippingCheckBox: d, showBillingCheckBox: L, shippingCheckBoxValue: x, billingCheckBoxValue: T, onAddressData: O, routeAddressesPage: k, onSubmit: Z, onSuccess: N, onError: P, contextMode: h, pageSize: I }) => {
  const $ = A ? "minifiedView" : "fullSizeView", F = r ?? Wn(_, g), U = h || (w ? "checkout" : "addressBook");
  return n("div", { className: q(["account-addresses", v]), "data-testid": "addressesid", children: n(Jr, { inputName: F, minifiedViewKey: $, hideActionFormButtons: e, fieldIdPrefix: t, b2bEnabled: a, slots: i, title: s, headerLevel: l, addressFormTitle: o, defaultSelectAddressId: u, showFormLoader: m, onAddressData: O, forwardFormRef: c, selectShipping: _, selectBilling: g, showSaveCheckBox: p, saveCheckBoxValue: B, selectable: w, className: v, withHeader: f, minifiedView: A, withActionsInMinifiedView: C, withActionsInFullSizeView: b, inputsDefaultValueSet: E, billingCheckBoxValue: T, shippingCheckBoxValue: x, showBillingCheckBox: L, showShippingCheckBox: d, routeAddressesPage: k, onSubmit: Z, onSuccess: N, onError: P, contextMode: U, pageSize: I }) });
};
Yn.displayName = "Addresses";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Jn = ({ className: e, withHeader: t, minifiedView: a, withThumbnails: r, withFilter: i, withSearch: s, searchScope: l, ordersInMinifiedView: o, pageSize: u, routeOrdersList: m, routeOrderDetails: c, routeReturnDetails: p, routeTracking: B, routeOrderProduct: _, slots: g }) => n("div", { className: q(["account-orders-list", e]), "data-testid": "ordersListId", children: n(jn, { className: e, withHeader: t, minifiedView: a, withThumbnails: r, withFilter: i, withSearch: s, searchScope: l, ordersInMinifiedView: o, pageSize: u, routeOrdersList: m, routeOrderDetails: c, routeReturnDetails: p, routeTracking: B, routeOrderProduct: _, slots: g }) });
Jn.displayName = "OrdersList";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Xn = ({ pageSize: e = 10, enabled: t = !0, authenticated: a = !0, contextKey: r = "" } = {}) => {
  if (!Number.isSafeInteger(e) || e < 1) throw new RangeError("Customer review page size must be a positive integer.");
  const [i, s] = y({ contextKey: r, initialPageSize: e, pageSize: e, currentPage: 1 }), l = i.contextKey === r && i.initialPageSize === e, o = l ? i.pageSize : e, u = l ? i.currentPage : 1, m = JSON.stringify([r, o, u, t, a]), [c, p] = y({ key: "", page: null, error: !1, loading: !0 }), [B, _] = y(0), [g, w] = y(null), v = (g == null ? void 0 : g.key) === m ? g : null, f = c.key === m ? c.page : null, A = c.key !== m || c.loading, C = c.key === m && c.error;
  return W(() => {
    const b = new AbortController();
    return w(null), p({ key: m, page: null, error: !1, loading: !0 }), t && a && Gt({ pageSize: o, currentPage: u, signal: b.signal }).then((E) => {
      b.signal.aborted || p({ key: m, page: E, error: !1, loading: !1 });
    }).catch((E) => {
      b.signal.aborted || (console.error("[Account Reviews] Failed to load customer reviews.", E), p({ key: m, page: null, error: !0, loading: !1 }));
    }), () => b.abort();
  }, [m, B, t, a, o, u]), { page: f, pageSize: o, currentPage: u, selected: v, loading: A, failed: C, changePage: (b, E = o) => {
    !Number.isSafeInteger(b) || b < 1 || A || E === o && f && b > Math.max(1, f.pageInfo.totalPages) || s({ contextKey: r, initialPageSize: e, pageSize: E, currentPage: b });
  }, selectReview: (b, E) => {
    w({ key: m, review: b, index: E });
  }, clearSelection: () => w(null), retry: () => _((b) => b + 1) };
}, Kn = ({ minifiedView: e = !1, pageSize: t = e ? 3 : 10, enabled: a = !0, authenticated: r = !0, contextKey: i = "", ...s }) => {
  const l = Xn({ pageSize: t, enabled: a, authenticated: r, contextKey: i });
  return n($n, { ...s, ...l, initialPageSize: t, minifiedView: e, enabled: a, authenticated: r });
};
Kn.displayName = "ProductReviews";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Qn = (e) => {
  if (!(e != null && e.dateOfBirth)) return e;
  const { dateOfBirth: t, ...a } = e;
  return { ...a, dob: t };
}, ei = "accountContext";
var ta = ((e) => (e.EDIT_ACCOUNT_EVENT = "edit-account", e))(ta || {});
const ai = { EDIT_ACCOUNT_EVENT: "edit-account" };
function bt() {
  return window.adobeDataLayer = window.adobeDataLayer || [], window.adobeDataLayer;
}
function ti(e, t) {
  const a = bt();
  a.push({ [e]: null }), a.push({ [e]: t });
}
function ri(e, t) {
  bt().push((a) => {
    const r = a.getState ? a.getState() : {};
    a.push({ event: e, eventInfo: { ...r, ...t } });
  });
}
function ni(e) {
  const t = Yt(e);
  ti(ei, t), ri(ai.EDIT_ACCOUNT_EVENT);
}
const tt = (e, t) => {
  const a = sessionStorage.getItem("accountStoreConfig"), r = { ...a ? JSON.parse(a) : {}, ...t };
  switch (e) {
    case "edit-account":
      ni(r);
      break;
    default:
      return null;
  }
}, ii = ({ handleSetInLineAlert: e }) => {
  const t = J({ accountSuccess: "Account.minifiedView.CustomerInformation.editCustomerInformation.accountSuccess", accountError: "Account.minifiedView.CustomerInformation.editCustomerInformation.accountError", genderMale: "Account.minifiedView.CustomerInformation.genderMale", genderFemale: "Account.minifiedView.CustomerInformation.genderFemale" }), [a, r] = y(!0), [i, s] = y(!1), [l, o] = y(!1), [u, m] = y(!1), [c, p] = y(!1), [B, _] = y(!1), [g, w] = y([]), [v, f] = y(null), [A, C] = y([]), [b, E] = y({}), [d, L] = y(""), [x, T] = y(""), O = D((V) => {
    const { value: z } = V == null ? void 0 : V.target;
    z.length && p(!1), z.length || p(!0);
  }, []), k = D((V) => {
    L(V);
  }, []), Z = D((V) => {
    E(V);
  }, []), N = D(() => {
    o(!0), m(!1), e(), k("");
  }, [e, k]), P = D((V) => {
    V == null || V(), o(!1);
  }, []), h = D(() => {
    m(!0), o(!1), e(), k("");
  }, [e, k]), I = D((V) => {
    V == null || V(), m(!1);
  }, []), $ = D((V, z) => {
    V === "success" ? e({ type: "success", text: z ?? t.accountSuccess }) : V === "error" ? e({ type: "error", text: z ?? t.accountError }) : e(), s(!1);
  }, [e, t]), F = D(() => {
    ct().then((V) => {
      var z;
      const K = (z = V == null ? void 0 : V.createdAt) == null ? void 0 : z.split(" ")[0], j = Qn({ ...V, gender: V.gender === 1 ? t.genderMale : t.genderFemale });
      f(j), T(K);
    });
  }, [t.genderFemale, t.genderMale]);
  W(() => {
    F();
  }, []), W(() => {
    ca("customer_account_edit").then((V) => {
      C(V);
      const z = V.map(({ name: K, customUpperCode: j, orderNumber: fe, label: be }) => ({ name: j, orderNumber: fe, label: Zr.includes(K) ? null : be }));
      w(z);
    });
  }, []), W(() => {
    b.email && b.email !== (v == null ? void 0 : v.email) ? _(!0) : b.email && b.email === (v == null ? void 0 : v.email) && _(!1);
  }, [v == null ? void 0 : v.email, b]);
  const U = ye(() => !g || !v ? [] : g.filter(({ name: V }) => V !== void 0 && v[V]).map((V) => ({ name: V.name, orderNumber: V.orderNumber, value: v[V.name], label: V.label })), [v, g]);
  W(() => {
    U != null && U.length && r(!1);
  }, [U]);
  const de = ye(() => A == null ? void 0 : A.map((V) => ({ ...V, defaultValue: V != null && V.customUpperCode && v ? v[V.customUpperCode] ?? "" : "" })).map((V) => V.customUpperCode === "gender" ? { ...V, defaultValue: V.defaultValue === "Male" ? 1 : 2 } : V), [A, v]), X = D(async (V, z) => {
    const K = Ia(V.target), { email: j, password: fe, ...be } = K, Ie = j !== (v == null ? void 0 : v.email) && fe.length === 0;
    if (!z) {
      Ie && p(!0);
      return;
    }
    if (p(!1), s(!0), j === (v == null ? void 0 : v.email)) {
      k(""), xa(Ea(be, "account")).then((ue) => {
        ue && (F(), $("success"), tt(ta == null ? void 0 : ta.EDIT_ACCOUNT_EVENT, { ...K }));
      }).catch((ue) => {
        $("error", ue.message);
      });
      return;
    }
    if (Ie) {
      p(!0), s(!1);
      return;
    }
    j != null && j.length && fe != null && fe.length && Wt({ email: j, password: fe }).then((ue) => {
      ue && xa(Ea(be, "account")).then((_e) => {
        _e && (F(), $("success"), tt(ta == null ? void 0 : ta.EDIT_ACCOUNT_EVENT, { ...K }));
      }).catch((_e) => {
        $("error", _e.message);
      });
    }).catch((ue) => {
      $("error", ue.message);
    });
  }, [v, k, F, $]);
  return { createdAt: x, errorPasswordEmpty: c, passwordValue: d, showPasswordOnEmailChange: B, orderedCustomerData: U, loading: a, normalizeFieldsConfig: de, submitLoading: i, showEditForm: u, showChangePassword: l, handleShowChangePassword: N, handleHideChangePassword: P, handleShowEditForm: h, handleHideEditForm: I, handleUpdateCustomerInformation: X, handleInputChange: Z, handleSetPassword: k, handleOnBlurPassword: O, renderAlertMessage: $ };
}, si = ({ className: e, withHeader: t = !0, slots: a }) => {
  const r = J({ containerTitle: "Account.minifiedView.CustomerInformation.containerTitle" }), { inLineAlertProps: i, handleSetInLineAlert: s } = wt(), { createdAt: l, errorPasswordEmpty: o, passwordValue: u, showPasswordOnEmailChange: m, orderedCustomerData: c, loading: p, normalizeFieldsConfig: B, submitLoading: _, showEditForm: g, showChangePassword: w, handleShowChangePassword: v, handleHideChangePassword: f, handleShowEditForm: A, handleHideEditForm: C, handleUpdateCustomerInformation: b, handleInputChange: E, handleSetPassword: d, handleOnBlurPassword: L } = ii({ handleSetInLineAlert: s });
  return p ? n("div", { "data-testid": "customerInformationLoader", children: n(ia, { withCard: !0 }) }) : S("div", { className: q(["account-customer-information", e]), children: [t ? n(Ue, { title: r.containerTitle, divider: !1, className: "customer-information__title", level: 2 }) : null, n(kn, { createdAt: l, slots: a, orderedCustomerData: c, showEditForm: g, showChangePassword: w, handleShowChangePassword: v, handleShowEditForm: A }), w ? n(Sn, { inLineAlertProps: i, handleSetInLineAlert: s, handleHideChangePassword: f }) : null, g ? n(Pn, { inLineAlertProps: i, submitLoading: _, formFieldsList: B, errorPasswordEmpty: o, passwordValue: u, showPasswordOnEmailChange: m, handleSetPassword: d, handleOnBlurPassword: L, handleUpdateCustomerInformation: b, handleHideEditForm: C, handleInputChange: E }) : null] });
};
si.displayName = "CustomerInformation";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const oi = (e) => {
  const [t, a] = y(!0), [r, i] = y(!1), [s, l] = y(!1), [o, u] = y(!1), [m, c] = y(!1), p = Te(!1), B = Te(yt((v) => {
    xa({ allowRemoteShoppingAssistance: v }).catch((f) => {
      console.error("Failed to update remote shopping assistance:", f), l(!v), u(!1);
    });
  }, 500)).current;
  W(() => () => {
    var v;
    (v = B.cancel) == null || v.call(B);
  }, [B]), W(() => {
    const v = (e == null ? void 0 : e.shoppingAssistanceEnabled) ?? !1;
    i(v);
  }, [e]), W(() => {
    if (!e) {
      a(!1), c(!1);
      return;
    }
    a(!0), ct().then((v) => {
      const f = v.allowRemoteShoppingAssistance ?? !1;
      p.current || (l(f), u(!1)), c(!0);
    }).catch((v) => {
      console.error("Failed to load remote shopping assistance:", v);
    }).finally(() => {
      a(!1);
    });
  }, [e]);
  const _ = D((v) => {
    p.current = !0, c(!0), l(v), u(!1), B(v);
  }, [B]), g = D(() => {
    u(!0);
  }, []), w = (!t || p.current) && m && r && !s && !o;
  return { loading: t, isRemoteShoppingAssistanceAvailable: r, isRemoteShoppingAssistanceEnabled: s, showAlert: w, handleCheckboxChange: _, handleDismissAlert: g };
}, di = ({ className: e }) => {
  const t = J({ checkboxLabel: "Account.sellerAssistedBuyingSettings.checkboxLabel", checkboxTooltip: "Account.sellerAssistedBuyingSettings.checkboxTooltip", alertMessage: "Account.sellerAssistedBuyingSettings.alertMessage", featureDisabledMessage: "Account.sellerAssistedBuyingSettings.featureDisabledMessage" }), { loading: a, remoteShoppingAssistanceConfigs: r } = Fa(), { loading: i, isRemoteShoppingAssistanceAvailable: s, isRemoteShoppingAssistanceEnabled: l, showAlert: o, handleCheckboxChange: u, handleDismissAlert: m } = oi(r);
  return n("div", { className: q(["account-seller-assisted-buying-settings", e]), "data-testid": "sellerAssistedBuyingSettingsId", children: n(En, { loading: a || i, isRemoteShoppingAssistanceEnabled: l, showAlert: o, checkboxLabel: (r == null ? void 0 : r.shoppingAssistanceCheckboxTitle) || t.checkboxLabel, checkboxTooltip: (r == null ? void 0 : r.shoppingAssistanceCheckboxTooltip) ?? t.checkboxTooltip, alertMessage: t.alertMessage, featureDisabledMessage: t.featureDisabledMessage, handleCheckboxChange: u, handleDismissAlert: m, isRemoteShoppingAssistanceAvailable: s }) });
};
di.displayName = "SellerAssistedBuyingSettings";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const li = (e = {}) => {
  const { pageSize: t = 10 } = e, [a, r] = y(!0), [i, s] = y(null), [l, o] = y(null), [u, m] = y(1);
  W(() => {
    m(1);
  }, [t]), W(() => {
    r(!0), o(null), Jt(t, u).then((p) => {
      s(p);
    }).catch((p) => {
      console.error("Failed to fetch admin assistance actions:", p), o(p instanceof Error ? p.message : String(p));
    }).finally(() => {
      r(!1);
    });
  }, [u, t]);
  const c = D((p) => {
    m(p);
  }, []);
  return { loading: a, adminAssistanceActions: i, error: l, currentPage: u, handlePageChange: c };
}, ci = ({ className: e, pageSize: t = 10, withWrapper: a = !0 }) => {
  const r = J({ actionHeader: "Account.sellerAssistedBuyingActivity.tableHeaders.action", dateHeader: "Account.sellerAssistedBuyingActivity.tableHeaders.date", detailsHeader: "Account.sellerAssistedBuyingActivity.tableHeaders.details", emptyStateMessage: "Account.sellerAssistedBuyingActivity.emptyStateMessage", errorMessage: "Account.sellerAssistedBuyingActivity.errorMessage", featureDisabledMessage: "Account.sellerAssistedBuyingActivity.featureDisabledMessage", placeOrder: "Account.sellerAssistedBuyingActivity.actionTypes.place_order", addToCart: "Account.sellerAssistedBuyingActivity.actionTypes.add_to_cart", removeFromCart: "Account.sellerAssistedBuyingActivity.actionTypes.remove_from_cart", removeCartItem: "Account.sellerAssistedBuyingActivity.actionTypes.remove_cart_item", updateQty: "Account.sellerAssistedBuyingActivity.actionTypes.update_qty", applyCoupon: "Account.sellerAssistedBuyingActivity.actionTypes.apply_coupon", removeCoupon: "Account.sellerAssistedBuyingActivity.actionTypes.remove_coupon", updateAddress: "Account.sellerAssistedBuyingActivity.actionTypes.update_address", updatePayment: "Account.sellerAssistedBuyingActivity.actionTypes.update_payment", updateShipping: "Account.sellerAssistedBuyingActivity.actionTypes.update_shipping", addProductNote: "Account.sellerAssistedBuyingActivity.actionTypes.add_product_note", updateCustomerInfo: "Account.sellerAssistedBuyingActivity.actionTypes.update_customer_info", save: "Account.sellerAssistedBuyingActivity.actionTypes.save" }), { loading: i, adminAssistanceActions: s, error: l, currentPage: o, handlePageChange: u } = li({ pageSize: t }), { loading: m, remoteShoppingAssistanceConfigs: c } = Fa(), p = { action: r.actionHeader, date: r.dateHeader, details: r.detailsHeader }, B = { place_order: r.placeOrder, add_to_cart: r.addToCart, remove_from_cart: r.removeFromCart, remove_cart_item: r.removeCartItem, update_qty: r.updateQty, apply_coupon: r.applyCoupon, remove_coupon: r.removeCoupon, update_address: r.updateAddress, update_payment: r.updatePayment, update_shipping: r.updateShipping, add_product_note: r.addProductNote, update_customer_info: r.updateCustomerInfo, save: r.save };
  return n("div", { className: q(["account-seller-assisted-buying-activity", e]), "data-testid": "sellerAssistedBuyingActivityId", children: n(Vn, { loading: m || i, adminAssistanceActions: s, tableHeaders: p, actionTypesMap: B, emptyStateMessage: r.emptyStateMessage, featureDisabledMessage: r.featureDisabledMessage, isRemoteShoppingAssistanceAvailable: (c == null ? void 0 : c.shoppingAssistanceEnabled) ?? !1, errorMessage: l ? r.errorMessage : void 0, currentPage: o, onPageChange: u, withWrapper: a }) });
};
ci.displayName = "SellerAssistedBuyingActivity";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ui = ({ className: e, ...t }) => n("div", { className: q(["account-payment-methods-root", e]), "data-testid": "paymentMethodsRoot", children: n(Dn, { ...t }) });
ui.displayName = "PaymentMethods";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(e, t) {
  try {
    if (typeof document < "u") {
      const a = t.styleId;
      if (document.querySelector(`style[data-dropin="${a}"]`)) return;
      const r = document.createElement("style");
      for (const s in t.attributes) r.setAttribute(s, t.attributes[s]);
      r.setAttribute("data-dropin", a), r.appendChild(document.createTextNode(e));
      const i = document.querySelector('style[data-dropin="sdk"]');
      if (i) i.after(r);
      else {
        const s = document.querySelector('link[rel="stylesheet"], style');
        s ? s.before(r) : document.head.append(r);
      }
    }
  } catch (a) {
    console.error("dropin-styles (injectCodeFunction)", a);
  }
})('.account-form{display:grid;flex-direction:column;gap:var(--spacing-medium)}@media (min-width: 768px){.account-form{display:grid;grid-template-columns:repeat(2,1fr)}.account-form>.dropin-field:nth-child(1),.account-form>.dropin-field:nth-child(2){grid-column:span 1}.account-form>.dropin-field:nth-child(3),.account-form>.dropin-field:nth-child(4),.account-form>.dropin-field:nth-child(5){grid-column:span 2}.account-form>.dropin-field:nth-child(6),.account-form>.dropin-field:nth-child(7){grid-column:span 1}.account-form>.dropin-field:nth-child(8),.account-form>.dropin-field:nth-child(9){grid-column:span 1}.account-form>.dropin-field:nth-child(n+10){grid-column:span 2}.account-form>.account-address-form--saveAddressBook{grid-column:span 2}}.account-form [class$=-hidden]{position:absolute;opacity:0;height:0;width:0;overflow:hidden;clip:rect(0,0,0,0);display:none}.account-form .dropin-input:focus-visible,.account-form .dropin-picker__select:focus-visible,.account-form button:focus-visible{scroll-margin:var(--spacing-medium)}.account-account-loaders--card-loader{margin-bottom:var(--spacing-small)}.account-account-loaders--picker-loader div:first-child{max-width:200px}.account-account-loaders--picker-loader div:nth-child(3){max-width:400px}.account-account-loaders--address-actions-loader{display:block;width:168px}.account-address-card{margin-bottom:var(--spacing-small)}.account-address-card .dropin-card__content{display:grid;grid-template-columns:1fr auto;gap:var(--spacing-small) 0px;grid-template-areas:"description action" "labels action"}.account-address-card .account-address-card__action{display:flex;justify-content:flex-end;align-items:baseline;cursor:pointer;grid-area:action}.account-address-card .account-address-card__action--editbutton{margin-left:var(--spacing-small)}.account-address-card .account-address-card__action button{padding:0}.account-address-card .account-address-card__action button:hover{text-decoration:underline}.account-address-card .account-address-card__description{grid-area:description;margin:0;padding:0}.account-address-card .account-address-card__labels{display:flex;gap:0 var(--spacing-xsmall);grid-area:labels}.account-address-card .account-address-card__description p{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing);line-height:var(--spacing-xbig);color:var(--color-neutral-800);padding:0;margin:0 var(--spacing-xsmall) 0 0}.account-address-card .account-address-card__description p:nth-child(1),.account-address-card .account-address-card__description p:nth-child(2){margin:0 var(--spacing-xsmall) var(--spacing-xsmall) 0;color:var(--color-neutral-800);font:var(--type-button-2-font);font-weight:500;cursor:default}.account-address-card .account-address-card__description p:nth-child(1),.account-address-card .account-address-card__description p:nth-child(3),.account-address-card .account-address-card__description p:nth-child(4),.account-address-card .account-address-card__description p:nth-child(6){float:left}.account-actions-address{cursor:pointer;padding:var(--spacing-xsmall) var(--spacing-medium);border-radius:var(--shape-border-radius-2);border:var(--shape-border-width-2) solid var(--color-neutral-400);background-color:var(--color-neutral-50);width:100%;height:88px;display:flex;align-items:center;justify-content:space-between}.account-actions-address--selectable{max-width:100%;width:auto}.account-actions-address--no-permission,.account-actions-address--loading{box-sizing:border-box;width:100%;cursor:default;pointer-events:none}.account-actions-address__title{font:var(--type-button-2-font);letter-spacing:var(--type-button-2-letter-spacing);-moz-appearance:none;appearance:none;-webkit-appearance:none;color:var(--color-neutral-800)}.account-actions-address svg{stroke:var(--shape-icon-stroke-4);color:var(--color-neutral-800)}.account-actions-address:focus-visible{scroll-margin:var(--spacing-medium)}@supports (height: 100dvh){.account-address-modal .dropin-modal{height:100dvh}}.account-address-modal--overlay{position:relative;padding:var(--spacing-small) var(--spacing-small) var(--spacing-small) var(--spacing-small);width:100%;margin:auto;max-width:340px}@media (min-width: 768px){.account-address-modal--overlay{position:relative;padding:var(--spacing-xbig) var(--spacing-xxbig) var(--spacing-xxbig) var(--spacing-xxbig);width:100%;margin:auto;max-width:721px}.account-address-card .dropin-card__content{padding:var(--spacing-small)}}.dropin-modal__body--medium>.dropin-modal__header-title,.dropin-modal__body--full>.dropin-modal__header-title,.account-address-modal .dropin-modal__content{margin:0;align-items:center}.account-address-modal .dropin-modal__header-title-content h3{font:var(--type-headline-1-font);letter-spacing:var(--type-headline-1-letter-spacing);margin:0;padding:0}.account-address-modal .account-address-modal__spinner{position:absolute;top:0;left:0;background-color:var(--color-neutral-200);opacity:.8;width:100%;height:100%;display:flex;justify-content:center;align-items:center;z-index:1}.account-address-modal p{margin:var(--spacing-small) 0}@media (min-width: 768px){.account-address-modal p{color:var(--color-neutral-800);font:var(--type-body-2-strong-font);letter-spacing:var(--type-body-2-strong-letter-spacing);margin-bottom:var(--spacing-medium)}}.account-address-modal .account-address-modal__buttons{display:flex;align-items:center;justify-content:right;gap:0 var(--spacing-small)}.account-empty-list{margin-bottom:var(--spacing-small)}.account-empty-list.account-empty-list--minified,.account-empty-list .dropin-card{border:none}.account-empty-list .dropin-card__content{gap:0;padding:var(--spacing-xxbig)}.account-empty-list.account-empty-list--minified .dropin-card__content{flex-direction:row;align-items:center;padding:var(--spacing-big) var(--spacing-small)}.account-empty-list .dropin-card__content svg{width:64px;height:64px;margin-bottom:var(--spacing-medium);color:var(--color-neutral-800)}.account-empty-list.account-empty-list--minified .dropin-card__content svg{margin:0 var(--spacing-small) 0 0;width:32px;height:32px;color:var(--color-neutral-500)}.account-empty-list .dropin-card__content p{font:var(--type-headline-1-font);letter-spacing:var(--type-headline-1-letter-spacing);color:var(--color-neutral-800)}.account-empty-list.account-empty-list--minified .dropin-card__content p{font:var(--type-body-1-strong-font);color:var(--color-neutral-800)}.account-orders-list-action{margin:0;padding:0;border:none;background-color:transparent;cursor:pointer;text-decoration:none}a.account-orders-list-action:focus-visible{display:inline-block;scroll-margin:var(--spacing-medium)}.account-orders-list-action--minifiedView{width:100%;text-align:left;font:var(--type-body-1-default-font)}.account-orders-list-action.account-orders-list-action--minifiedView:hover{text-decoration:none}.account-orders-list-action--minifiedView .account-orders-list-action__card-wrapper{display:flex;justify-content:space-between;align-items:center;color:var(--color-neutral-800);height:calc(88px - var(--spacing-small) * 2)}.account-orders-list-action__card-wrapper>p{font:var(--type-button-2-font);letter-spacing:var(--type-button-2-letter-spacing)}.account-orders-list-action__card-wrapper svg,.account-orders-list-action svg{color:var(--color-neutral-800)}.account-orders-list-action--minifiedView .dropin-card__content{padding:var(--spacing-small) var(--spacing-medium)}.account-orders-list-action--minifiedView p{font:var(--type-body-1-strong-font)}.account-orders-list-card{height:100%;margin-bottom:var(--spacing-small);scroll-margin:var(--spacing-medium)}.account-orders-list-card .dropin-card__content{padding:var(--spacing-medium);display:grid;grid-template-areas:"content actions" "imageList actions";gap:0;max-height:100%}.account-orders-list-card .account-orders-list-card__content{grid-area:content;margin-bottom:var(--spacing-small)}.account-orders-list-card__content--quantity{font-weight:500;color:var(--color-neutral-800)}.account-orders-list-card__content--track_number,.account-orders-list-card__content--return_number{font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-orders-list-card .account-orders-list-card__content>div:first-child{font-weight:500}.account-orders-list-card .account-orders-list-card__content p,.account-orders-list-card .account-orders-list-card__content div{padding:0;text-align:left;font:var(--type-body-1-default-font);margin:0 0 var(--spacing-small) 0;color:var(--color-neutral-800)}.account-orders-list-card p.account-orders-list-card__content--product-name{margin:0}.account-orders-list-card .account-orders-list-card__product-list{list-style:none;margin:0;padding:0}.account-orders-list-card .account-orders-list-card__product-list .account-orders-list-card__content--product-name{padding:0;text-align:left;font:var(--type-body-1-default-font);margin:0;color:var(--color-neutral-800)}.account-orders-list-card .account-orders-list-card__content p:last-child{margin:0}.account-orders-list-card .account-orders-list-card__content div{font:var(--type-button-2-font);margin-bottom:var(--spacing-small)}.account-orders-list-card .account-orders-list-card__actions{grid-area:actions}.account-orders-list-card .account-orders-list-card__images{overflow:auto}.account-orders-list-card .account-orders-list-card__images .dropin-content-grid__content{grid-template-columns:repeat(6,max-content)!important}.account-orders-list-card .account-orders-list-card__images-3 .dropin-content-grid__content{grid-template-columns:repeat(3,max-content)!important}.account-orders-list-card .account-orders-list-card__images img{object-fit:contain;width:65px;height:65px}.account-orders-list-card .account-orders-list-card__actions{position:relative;align-self:center;margin-left:auto}.account-orders-list-card .account-orders-list-card__actions a:focus-visible{scroll-margin:var(--spacing-medium)}@media (min-width: 768px){.account-orders-list-card.account-orders-list-card--full .dropin-card__content{max-height:100%}}.account-addresses-header{margin-bottom:var(--spacing-medium)}.account-addresses-header-title .dropin-header-container__title{margin:0}.account-addresses-wrapper{box-sizing:border-box;position:relative}.account-addresses-wrapper--select-view{position:relative;margin:0;padding:0;border:none}.account-addresses-wrapper--select-view input[type=radio]{position:absolute;clip:rect(0,0,0,0);width:1px;height:1px;padding:0;margin:-1px;border:0;overflow:hidden}.account-addresses-wrapper--select-view .account-addresses-wrapper__label{cursor:pointer;display:block;border-radius:0}.account-addresses-wrapper--select-view .account-addresses-wrapper__label .account-address-card{border-radius:0}.account-addresses-wrapper--select-view .account-addresses-wrapper__label:nth-child(2){border-radius:var(--shape-border-radius-1) var(--shape-border-radius-1) 0 0}.account-addresses-wrapper--select-view>.account-addresses-wrapper__label:nth-child(2)>.account-address-card{border-radius:var(--shape-border-radius-1) var(--shape-border-radius-1) 0 0}.account-addresses-wrapper--select-view>.account-addresses-wrapper__footer-section>.account-addresses-wrapper__label:last-child,.account-addresses-wrapper--select-view>.account-addresses-wrapper__footer-section>.account-addresses-wrapper__label:last-child>.account-actions-address.account-actions-address--address{border-radius:0 0 var(--shape-border-radius-1) var(--shape-border-radius-1)}.account-addresses-wrapper--select-view .account-addresses-wrapper__label .account-address-card,.account-addresses-wrapper--select-view .account-addresses-wrapper__label .account-actions-address.account-actions-address--address{background-color:var(--color-neutral-200)}.account-addresses-wrapper--select-view input[type=radio]:checked+.account-addresses-wrapper__label>.account-address-card{border:var(--shape-border-width-1) solid var(--color-neutral-900);position:relative}.account-addresses-wrapper--select-view input[type=radio]:focus+.account-addresses-wrapper__label>.account-address-card,.account-addresses-wrapper--select-view input[type=radio]:focus+.account-addresses-wrapper__label>.account-actions-address.account-actions-address--address{border:var(--shape-border-width-1) solid var(--color-neutral-900);outline:var(--spacing-xxsmall) solid var(--color-button-focus);position:relative}.account-addresses-wrapper--select-view input[type=radio]:checked+.account-addresses-wrapper__label>.account-addresses-form__footer__wrapper{border:var(--shape-border-width-1) solid var(--color-neutral-900);position:relative}.account-addresses-wrapper--select-view input[type=radio]:checked+.account-addresses-wrapper__label .account-address-card,.account-addresses-wrapper--select-view input[type=radio]:checked+.account-addresses-wrapper__label .account-actions-address.account-actions-address--address{background-color:var(--color-neutral-50)}.account-addresses-wrapper--select-view .account-address-card{margin:0}.account-addresses-wrapper--select-view .account-addresses-form__footer__wrapper{padding:var(--spacing-medium)}.account-addresses__pagination{margin:var(--spacing-medium) 0;display:flex;justify-content:center}.account-address-form-wrapper{box-sizing:border-box;background-color:var(--color-neutral-50)}.account-address-form-wrapper__notification{margin-bottom:var(--spacing-medium)}.account-address-form-wrapper__title{color:var(--color-neutral-800);font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing);margin-bottom:var(--spacing-medium)}.account-address-form-wrapper__buttons{display:flex;align-items:center;justify-content:end;gap:0 var(--spacing-medium);margin-top:var(--spacing-medium)}.account-address-form-wrapper__buttons--empty{gap:0;margin:0;padding:0;display:inline-block}.account-address-form-wrapper__buttons button{min-width:142px}.account-change-password .dropin-card__content{gap:0}.account-change-password__title{margin-bottom:var(--spacing-medium)}.account-change-password__title .dropin-header-container__title{margin:0}.account-change-password .account-change-password__notification,.account-change-password .account-change-password__fields .account-change-password__fields-item{margin-bottom:var(--spacing-medium)}.account-change-password .account-change-password__fields .account-change-password__fields-item:last-child{margin-bottom:0}.account-change-password .account-change-password__actions{display:flex;justify-content:right;align-items:center;gap:0 var(--grid-3-gutters)}.account-change-password .account-change-password__actions button{min-width:144px}.account-change-password .dropin-input-password__eye-icon:focus-visible,.account-change-password .dropin-input:focus-visible,.account-change-password .account-change-password__actions button:focus-visible{scroll-margin:var(--spacing-medium)}.account-edit-customer-information__title{margin-bottom:var(--spacing-medium)}.account-edit-customer-information__title .dropin-header-container__title{margin:0}.account-edit-customer-information .dropin-card__content{gap:0}.account-edit-customer-information .account-edit-customer-information__notification{margin-bottom:var(--spacing-medium)}.account-edit-customer-information .account-edit-customer-information-form__field:nth-child(n+3),.account-edit-customer-information .account-edit-customer-information__password{grid-column:span 2}.account-edit-customer-information .account-edit-customer-information__actions{display:flex;justify-content:end;align-items:center;gap:0 var(--grid-2-gutters);grid-column:span 2}.account-edit-customer-information .account-edit-customer-information__actions button{min-width:144px}.customer-information__title{margin-bottom:var(--spacing-medium)}.customer-information__title .dropin-header-container__title{margin:0}.account-customer-information-card-short{margin-bottom:var(--spacing-small)}.account-customer-information-card .dropin-card__content{gap:0}.account-customer-information-card__wrapper{display:grid;grid-template-columns:1fr;align-items:start;gap:var(--grid-1-gutters) 0}.account-customer-information-card .account-customer-information-card__actions{margin-left:auto;display:flex;justify-content:space-between;align-items:center;gap:0 var(--grid-2-gutters)}@media (max-width: 300px){.account-customer-information-card .account-customer-information-card__actions{align-items:self-end;flex-direction:column-reverse}}.account-customer-information-card .account-customer-information-card__actions button{cursor:pointer;margin:0;padding:0}.account-customer-information-card__content p{font:var(--type-body-1-default-font);margin:0 var(--spacing-xsmall) 0 0;line-height:var(--spacing-xbig);padding:0}.account-customer-information-card__content p:nth-child(1),.account-customer-information-card__content p:nth-child(2){font:var(--type-body-1-strong-font);font-weight:500;margin:0 var(--spacing-xsmall) var(--spacing-xsmall) 0}.account-customer-information-card__content p:nth-child(1){float:left}.account-address-validation{display:grid;gap:var(--spacing-medium)}.account-address-validation__options--busy{opacity:.4;pointer-events:none}.account-address-validation__title{margin-bottom:var(--spacing-small)}.account-address-validation__title .dropin-header-container__title{margin:0}.account-address-validation__subtitle{color:var(--color-neutral-700);font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.account-address-validation__options{display:grid;gap:var(--spacing-xbig);grid-template-columns:1fr 1fr}.account-address-validation__option{margin:0}.account-address-validation__option-title{margin-bottom:var(--spacing-xsmall)}.account-seller-assisted-buying-settings-control{display:flex;flex-direction:column;gap:var(--spacing-small)}.account-seller-assisted-buying-settings-control__checkbox-row{display:flex;align-items:center}.account-seller-assisted-buying-settings-control__info-container{position:relative;display:inline-flex;margin-left:var(--spacing-xsmall)}.account-seller-assisted-buying-settings-control__info-icon{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;padding:0;border-radius:50%;border:1px solid var(--color-neutral-700);background:transparent;font-size:10px;font-weight:700;color:var(--color-neutral-700);cursor:help}.account-seller-assisted-buying-settings-control__tooltip{visibility:visible;opacity:1;background-color:var(--color-neutral-800);color:var(--color-neutral-50);text-align:left;width:300px;word-wrap:break-word;border-radius:4px;padding:var(--spacing-xsmall);position:absolute;z-index:2;bottom:125%;left:50%;transform:translate(-50%);white-space:normal;font:var(--type-details-caption-2-font);line-height:1.4;transition:opacity .3s,visibility .3s;pointer-events:none;box-shadow:0 2px 8px #00000026}.account-seller-assisted-buying-settings-control__tooltip-arrow{content:"";position:absolute;top:100%;left:50%;margin-left:-4px;border-width:4px;border-style:solid;border-color:var(--color-neutral-800) transparent transparent transparent}.account-seller-assisted-buying-activity-table{display:flex;flex-direction:column;gap:var(--spacing-medium);width:100%}.account-seller-assisted-buying-activity-table__table-wrapper{overflow-x:auto;width:100%}.account-seller-assisted-buying-activity-table__table{width:100%;min-width:600px}.account-seller-assisted-buying-activity-table__pagination{display:flex;justify-content:center;padding:var(--spacing-medium) 0}@media (max-width: 768px){.account-seller-assisted-buying-activity-table__table{min-width:unset}}.account-payment-card .dropin-card__content{display:grid;grid-template-columns:1fr auto;gap:var(--spacing-small) 0;grid-template-areas:"description action" "labels action"}.account-payment-card .account-payment-card__action{display:flex;justify-content:flex-end;align-items:baseline;cursor:pointer;grid-area:action}.account-payment-card .account-payment-card__action button{padding:0}.account-payment-card .account-payment-card__action button:hover{text-decoration:underline}.account-payment-card .account-payment-card__description{grid-area:description;margin:0;padding:0}.account-payment-card .account-payment-card__description p{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing);line-height:var(--spacing-xbig);color:var(--color-neutral-800);padding:0;margin:0 var(--spacing-xsmall) 0 0}.account-payment-card .account-payment-card__description p:nth-child(1){margin:0 var(--spacing-xsmall) var(--spacing-xsmall) 0;color:var(--color-neutral-800);font:var(--type-button-2-font);font-weight:500;cursor:default}.account-payment-card .account-payment-card__card-brand{font:var(--type-button-2-font);font-weight:500;color:var(--color-neutral-800);margin:0 0 var(--spacing-xsmall) 0;padding:0}.account-payment-card .account-payment-card__card-number{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing);line-height:var(--spacing-xbig);color:var(--color-neutral-800);margin:0;padding:0}.account-payment-card .account-payment-card__labels{display:flex;gap:0 var(--spacing-xsmall);grid-area:labels}.account-payment-card--minified .dropin-card__content{display:flex;flex-flow:row nowrap;align-items:center;gap:var(--spacing-small);grid-template-columns:unset;grid-template-areas:unset}.account-payment-card--minified .account-payment-card__description{display:flex;flex-flow:row nowrap;align-items:baseline;gap:var(--spacing-xsmall);flex:1 1 auto;min-width:0;order:1}.account-payment-card--minified .account-payment-card__description p{margin:0}.account-payment-card--minified .account-payment-card__card-brand{margin:0;flex-shrink:0}.account-payment-card--minified .account-payment-card__card-number{margin:0;white-space:nowrap}.account-payment-card--minified .account-payment-card__labels{grid-area:unset;flex-shrink:0;order:2}.account-payment-card--minified .account-payment-card__action{grid-area:unset;margin-left:auto;flex-shrink:0;order:3}.account-payment-methods-header{margin-bottom:var(--spacing-medium)}.account-payment-methods-header-title .dropin-header-container__title{margin:0}.account-payment-methods__list{display:flex;flex-direction:column;gap:var(--spacing-small, .75rem)}.account-payment-methods__empty{width:100%}.account-payment-methods__alert{margin-bottom:var(--spacing-medium, 1rem)}@supports (height: 100dvh){.dropin-modal:has(.account-payment-modal--overlay){height:100dvh}}.account-payment-modal--overlay{position:relative;box-sizing:border-box;justify-self:center;min-width:0;width:min(340px,calc(100% - 2 * var(--spacing-medium)));margin-inline:auto;padding:var(--spacing-small) var(--spacing-small) var(--spacing-small) var(--spacing-small)}@media (min-width: 768px){.account-payment-modal--overlay{width:min(721px,calc(100% - 2 * var(--spacing-xxbig)));padding:var(--spacing-xbig) var(--spacing-xxbig) var(--spacing-xxbig) var(--spacing-xxbig)}.account-payment-card .dropin-card__content{padding:var(--spacing-small)}}.dropin-modal__body--medium>.dropin-modal__header-title,.dropin-modal__body--full>.dropin-modal__header-title,.account-payment-modal--overlay .dropin-modal__content{margin:0;align-items:center}.account-payment-modal--overlay .dropin-modal__header-title-content h3{font:var(--type-headline-1-font);letter-spacing:var(--type-headline-1-letter-spacing);margin:0;padding:0}.account-payment-modal .account-payment-modal__spinner{position:absolute;top:0;left:0;background-color:var(--color-neutral-200);opacity:.8;width:100%;height:100%;display:flex;justify-content:center;align-items:center;z-index:1}.account-payment-modal p{margin:var(--spacing-small) 0;color:var(--color-neutral-800);font:var(--type-body-2-strong-font);letter-spacing:var(--type-body-2-strong-letter-spacing)}@media (min-width: 768px){.account-payment-modal p{margin-bottom:var(--spacing-medium)}}.account-payment-modal .account-payment-modal__buttons{display:flex;flex-direction:column;align-items:stretch;gap:var(--spacing-small);margin-top:var(--spacing-medium)}.account-payment-modal .account-payment-modal__buttons>.dropin-button{width:100%;justify-content:center}@media (min-width: 768px){.account-payment-modal .account-payment-modal__buttons{flex-direction:row;align-items:center;justify-content:flex-end;gap:0 var(--spacing-small);margin-top:var(--spacing-xbig)}.account-payment-modal .account-payment-modal__buttons>.dropin-button{width:auto;justify-content:center}}.account-product-review-details{color:var(--color-neutral-800);font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.account-product-review-details .dropin-card__content{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--spacing-medium);padding:var(--spacing-medium)}.account-product-review-details__product{display:flex;flex-direction:column;gap:var(--spacing-small);align-items:flex-start;min-width:0;overflow-wrap:anywhere;font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-review-details__product p{margin:0}.account-product-review-details__product img{width:180px;height:180px;max-width:100%;object-fit:contain}.account-product-review-details__content{display:flex;flex-direction:column;align-items:flex-start;gap:var(--spacing-small);min-width:0;overflow-wrap:anywhere}.account-product-review-details__summary{margin:0;font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-review-details__text{margin:0;white-space:pre-wrap}.account-product-review-details time{color:var(--color-neutral-700);font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.account-product-review-details__criteria{display:grid;gap:var(--spacing-small);width:100%;margin:var(--spacing-small) 0 0}.account-product-review-details__average-rating,.account-product-review-details__criteria>div{display:flex;align-items:center;gap:var(--spacing-small);width:100%;min-width:0}.account-product-review-details__average-rating>span:first-child,.account-product-review-details__criteria dt{min-width:0;font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-review-details__average-rating>:last-child,.account-product-review-details__criteria dd{flex-shrink:0;margin:0}@media (min-width: 600px){.account-product-review-details .dropin-card__content{grid-template-columns:180px minmax(0,1fr);gap:var(--spacing-big)}}.account-product-reviews{color:var(--color-neutral-800);font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing);min-width:0}.account-product-reviews__header .dropin-header-container__title{margin:0}.account-product-reviews--minified .account-product-reviews__header{margin-bottom:var(--spacing-medium)}.account-product-reviews__table{position:relative;overflow-x:auto}.account-product-reviews table{border-collapse:collapse;width:100%;min-width:640px}.account-product-reviews th,.account-product-reviews td{padding:var(--spacing-medium) var(--spacing-small);text-align:start;vertical-align:top;border-bottom:var(--shape-border-width-1) solid var(--color-neutral-400);overflow-wrap:anywhere}.account-product-reviews th{font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-reviews__date,.account-product-reviews__rating,.account-product-reviews__action{white-space:nowrap}.account-product-reviews__summary{display:grid;gap:var(--spacing-small);list-style:none;margin:0;padding:0}.account-product-reviews__summary .dropin-card__content{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--spacing-small);padding:var(--spacing-medium)}.account-product-reviews__summary-product{overflow-wrap:anywhere;font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-reviews__summary-text{margin:0;overflow-wrap:anywhere}.account-product-reviews__summary-date{color:var(--color-neutral-700);font:var(--type-body-2-default-font);letter-spacing:var(--type-body-2-default-letter-spacing)}.account-product-reviews__back{display:inline-block;margin-top:var(--spacing-medium);font:var(--type-button-2-font);letter-spacing:var(--type-button-2-letter-spacing)}.account-product-reviews__view-all{display:block;margin-top:var(--spacing-small);color:inherit;text-decoration:none}.account-product-reviews__view-all:hover{text-decoration:none}.account-product-reviews__view-all .dropin-card__content{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:var(--spacing-small);padding:var(--spacing-medium);font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing)}.account-product-reviews__paging{display:flex;flex-direction:column;gap:var(--spacing-medium);margin-block:var(--spacing-medium)}.account-product-reviews__page-size{min-width:160px}.account-product-reviews__sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media (min-width: 600px){.account-product-reviews__summary .dropin-card__content{grid-template-columns:minmax(0,1fr) auto}.account-product-reviews__summary-text,.account-product-reviews__summary-date{grid-column:1 / -1}.account-product-reviews__paging{flex-direction:row;align-items:start;justify-content:space-between}}.account-orders-list-header{margin-bottom:var(--spacing-medium)}.account-orders-list-header-title .dropin-header-container__title{margin:0}.account-orders-list ul{list-style:none;margin:0;padding:0}.account-orders-list__notification{margin-bottom:var(--spacing-medium)}.account-orders-list__controls{display:flex;align-items:flex-start;gap:var(--spacing-medium);flex-wrap:wrap;margin-bottom:var(--spacing-xbig)}.account-orders-list__date-select{flex:0 1 224px;min-width:0}.account-orders-list__date-select .dropin-picker{width:100%;max-width:100%}.account-orders-list__search{flex:1 1 100%;max-width:100%;min-width:0;margin:0}.account-orders-list__search-input{--search-actions-width: var(--spacing-xbig);position:relative}.account-orders-list__search-input--has-clear{--search-actions-width: calc(var(--spacing-xbig) * 2)}.account-orders-list__search-input .dropin-input{padding-inline-end:calc(var(--search-actions-width) + var(--spacing-xsmall))}.account-orders-list__search-input--error .dropin-input{padding-inline-end:calc(var(--search-actions-width) + (var(--spacing-small) * 2))}.account-orders-list__search-input--error .dropin-input__field-icon--right{right:auto;inset-inline-end:calc(var(--search-actions-width) + var(--spacing-xsmall))}.account-orders-list__search-actions{position:absolute;inset-block-start:50%;inset-inline-end:0;transform:translateY(-50%);display:flex;align-items:center;z-index:2}@media (min-width: 768px){.account-orders-list__search{flex-basis:320px;max-width:400px;margin-inline-start:auto}}', { styleId: "account" });
export {
  aa as AddressForm,
  Gn as AddressValidation,
  Yn as Addresses,
  si as CustomerInformation,
  Jn as OrdersList,
  ui as PaymentMethods,
  Kn as ProductReviews,
  ci as SellerAssistedBuyingActivity,
  di as SellerAssistedBuyingSettings
};
//# sourceMappingURL=containers.js.map
