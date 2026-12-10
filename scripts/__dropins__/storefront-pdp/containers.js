/*! Copyright 2026 Adobe
All Rights Reserved. */
import { useState as C, useEffect as M, useCallback as pt, useRef as yt, useMemo as rt, jsxs as st, jsx as e, Fragment as It } from "@dropins/tools/preact-bundle.js";
import { Slot as T, toLanguageTag as kt, classes as vt } from "@dropins/tools/lib.js";
import { Incrementer as $t, Button as Yt, Icon as Mt, Breadcrumbs as qt, Image as Nt, StarRating as Uo } from "@dropins/tools/components.js";
import { i as to, t as oo, c as No, b as At, S as eo, G as no, D as ao, C as lo, P as Ao, a as So, d as Et, O as zo, Z as Bo, H as Vo } from "./chunks/components.js";
import "@dropins/tools/preact.js";
import { config as ut, g as io, c as jo, d as Qo, i as bt, m as St, e as Ft, fetchProductData as zt, b as ro, s as so, a as Bt, r as Ht, t as To, p as Ro, getProductConfigurationValues as ft, getFetchedProductData as $, setProductConfigurationValues as W, setProductConfigurationValid as Ut, R as Lo, f as Mo } from "./api.js";
import { events as j } from "@dropins/tools/event-bus.js";
import { p as at, u as Gt, g as Vt, a as Zt } from "./chunks/useProductData.js";
import { g as wt, i as po, a as co, b as uo } from "./chunks/videoUtils.js";
import { useText as ct } from "@dropins/tools/i18n.js";
import "./fragments.js";
import "@dropins/tools/fetch-graphql.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function qo(d, t) {
  const l = !!(t && Object.keys(t).length > 0);
  return (d ?? []).map((o) => {
    var s, g, v, f, n, c, a;
    if (o.type === "image") return { type: "image", node: e(Nt, { title: o.label, alt: o.label, src: o.url, width: ((s = t == null ? void 0 : t.imageParams) == null ? void 0 : s.width) ?? 960, height: ((g = t == null ? void 0 : t.imageParams) == null ? void 0 : g.height) ?? 1191, params: (t == null ? void 0 : t.imageParams) ?? { width: 960 } }, o.url), ...l && { thumbnail: e(Nt, { title: o.label, alt: o.label, src: o.url, width: ((v = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : v.width) ?? 200, height: ((f = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : f.height) ?? 248, params: (t == null ? void 0 : t.thumbnailParams) ?? { width: 200 } }, o.url) } };
    const _ = wt(o.url, (n = o.preview) == null ? void 0 : n.url), r = ((c = t == null ? void 0 : t.imageParams) == null ? void 0 : c.width) ?? 960, b = ((a = t == null ? void 0 : t.imageParams) == null ? void 0 : a.height) ?? 1191, y = o.title || "Product video";
    return { type: "video", node: po(o.url) ? st("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: _, width: r, height: b, children: [e("source", { src: o.url, type: co(o.url) }), "Your browser does not support the video tag."] }, o.url) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: uo(o.url), title: y, width: r, height: b, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }), ...l && { thumbnail: st("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${y}`, children: [_ ? e("img", { src: _, alt: "", loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) } };
  });
}
const go = ({ sku: d, hideSku: t, hideQuantity: l, hideShortDescription: o, hideDescription: s, hideAttributes: g, hideURLParams: v, hideSelectedOptionValue: f, slots: n, children: c, initialData: a, carousel: _, optionsConfig: r, useACDL: b, onAddToCart: y, zoomType: k, closeButton: u = !0, disableDropdownPreselection: A, ...O }) => {
  var R, H;
  const ot = ct("PDP.Product.AddToCart.label").label, gt = ct("PDP.Product.Incrementer.label").label, _t = ct("PDP.Product.Details.label").label, V = ct("PDP.Swatches.ChooseOption.label").label, [Q, J] = C(ut.getConfig().defaultLocale || "en-US"), [Y, q] = C(), [i = null, X] = C(a), [U, D] = C(() => {
    const m = io(1), h = { sku: d, quantity: m };
    if (i != null && i.optionUIDs && (h.optionsUIDs = i.optionUIDs), i != null && i.isBundle && i != null && i.options) {
      const p = jo(i.options, i.optionUIDs ?? []);
      h.bundleOptionQuantities = p, h.enteredOptions = Qo(p);
    }
    return h;
  }), [dt, Z] = C(() => {
    var m;
    return (m = i == null ? void 0 : i.options) != null && m.length ? bt(i.options, i.optionUIDs, i.isBundle) : !0;
  }), S = { data: i, values: U, valid: dt };
  function lt(m) {
    return m == null ? void 0 : m.some((h) => (h == null ? void 0 : h.typename) === "ProductViewOptionValueProduct");
  }
  M(() => {
    const m = j.on("pdp/data", (p) => {
      p && (X(p), D((x) => {
        const w = { ...x, sku: p.sku, enteredOptions: x.sku === p.sku ? x.enteredOptions : void 0, optionsUIDs: at(p, x.optionsUIDs, p.optionUIDs) };
        if (p.isBundle && p.options) {
          const I = St(x.sku === p.sku ? x.bundleOptionQuantities : void 0, p.options, p.optionUIDs ?? []);
          w.bundleOptionQuantities = I, w.enteredOptions = Ft(w.enteredOptions, x.sku === p.sku ? x.bundleOptionQuantities : void 0, I);
        } else x.sku !== p.sku && (w.bundleOptionQuantities = void 0);
        return w;
      }));
    }), h = j.on("pdp/setValues", (p) => {
      D((x) => ({ ...x, ...p }));
    });
    return () => {
      h == null || h.off(), m == null || m.off();
    };
  }, []), M(() => {
    const m = j.on("locale", (h) => {
      h !== Q && (J(h), zt(d, { preselectFirstOption: !A, anchors: r == null ? void 0 : r.anchorOptions }).then(X));
    });
    return () => {
      m == null || m.off();
    };
  }, [A, Q, r == null ? void 0 : r.anchorOptions, d]), M(() => {
    b && a && Object.keys(a).length > 0 && ro(a);
  }, [a]);
  const Dt = pt((m) => {
    D((h) => ({ ...h, ...m }));
  }, []), N = pt((m, h) => {
    var p;
    const x = (p = i == null ? void 0 : i.options) == null ? void 0 : p.flatMap((w) => w.items).find((w) => w.id === m);
    x != null && x.canEditQuantity && D((w) => {
      if (w.optionsUIDs && !w.optionsUIDs.includes(m)) return w;
      const I = { ...w.bundleOptionQuantities ?? {}, [m]: h };
      return { ...w, bundleOptionQuantities: I, enteredOptions: Ft(w.enteredOptions, w.bundleOptionQuantities, I) };
    });
  }, [i == null ? void 0 : i.options]);
  M(() => {
    j.emit("pdp/values", U);
  }, [JSON.stringify(U)]);
  const Pt = yt(i);
  Pt.current = i;
  const mt = yt(0), Ot = pt(async (m) => {
    var h;
    const p = Pt.current, x = ++mt.current, w = Object.fromEntries(Object.entries(m).filter(([, L]) => L.label !== V)), I = so(w, p == null ? void 0 : p.options);
    !v && p != null && p.options && !lt(p.options) && Bt({ optionsUIDs: I.join(",") }), D((L) => ({ ...L, optionsUIDs: at(p, L.optionsUIDs, I) }));
    const P = await zt(d, { anchors: r == null ? void 0 : r.anchorOptions, isBundle: p == null ? void 0 : p.isBundle, optionsUIDs: I, preselectFirstOption: !A });
    if (x === mt.current) {
      if (X(P), P != null && P.isBundle && P.options) {
        const L = P.optionUIDs ?? I;
        D((B) => {
          const E = St(B.bundleOptionQuantities, P.options, L);
          return { ...B, optionsUIDs: at(P, B.optionsUIDs, L), bundleOptionQuantities: E, enteredOptions: Ft(B.enteredOptions, B.bundleOptionQuantities, E) };
        });
      }
      Z(bt(P == null ? void 0 : P.options, (P == null ? void 0 : P.optionUIDs) ?? I, P == null ? void 0 : P.isBundle)), (h = r == null ? void 0 : r.anchorOptions) != null && h.length && z(P, I);
    }
  }, [d]), z = pt((m, h) => {
    const p = (m == null ? void 0 : m.optionUIDs) ?? [];
    h.every((x) => p.includes(x)) || (q(m == null ? void 0 : m.options), D((x) => ({ ...x, optionsUIDs: at(i, x.optionsUIDs, p) })), Z(bt(m == null ? void 0 : m.options, p, m == null ? void 0 : m.isBundle)));
  }, [d]), G = pt((m) => {
    Object.keys(m).length !== 0 && Z(!1);
  }, []), ht = rt(() => {
    var m;
    return (m = i == null ? void 0 : i.attributes) == null ? void 0 : m.map(({ label: h, value: p, id: x }, w) => {
      if (x === "ac_giftcard" || x === "ac_customizable_options") return "";
      const I = to(p) ? oo(p, Q) : p.toString();
      return st("li", { children: [h, ": ", e("span", { dangerouslySetInnerHTML: { __html: I } })] }, w);
    });
  }, [i == null ? void 0 : i.attributes, Q]), Qt = !l && i != null && i.inStock ? e(T, { name: "Quantity", slot: n == null ? void 0 : n.Quantity, context: { ...S }, children: e($t, { name: "quantity", defaultValue: U.quantity.toString(), value: U.quantity.toString(), min: 1, "aria-label": gt, className: "pdp-product__quantity", onValue: (m) => {
    const h = Number(m);
    Dt({ quantity: h }), !v && i != null && i.options && (lt(i.options) || Bt({ quantity: h }));
  } }, "quantity") }) : void 0, Ct = () => {
    if (i != null && i.options) return e(T, { name: "Options", slot: n == null ? void 0 : n.Options, context: { ...S }, children: e(eo, { selectedUIDs: U.optionsUIDs, options: i.options, defaultOptions: U.optionsUIDs, selectionsToUpdate: Y, hideSelectedValue: f, disablePreselections: A, onValues: Ot, onErrors: G, bundleOptionQuantities: U.bundleOptionQuantities, onBundleOptionQuantityChange: N }) });
  }, Tt = () => {
    if (i != null && i.attributes) {
      const m = i.attributes.filter((h) => h.id === "ac_giftcard");
      if (m.length > 0) {
        const h = m.map((p, x) => {
          var w;
          try {
            const I = JSON.parse(p.value), P = U.enteredOptions || [], L = ((w = I.options) == null ? void 0 : w.map((B) => {
              const E = P.find((F) => F.uid === B.uid);
              return { id: B.uid, value: (E == null ? void 0 : E.value) || "" };
            })) || [];
            return e(no, { options: I.options || [], optionValues: L, onOptionChange: (B, E) => {
              var F;
              const et = U.enteredOptions || [], it = et.findIndex((tt) => tt.uid === B);
              let nt;
              if (it !== -1 ? nt = et.map((tt) => tt.uid === B ? { ...tt, value: E } : tt) : nt = [...et, { uid: B, value: E }], Dt({ enteredOptions: nt }), i) {
                const tt = { ...i }, Rt = ((F = tt.attributes) == null ? void 0 : F.map((xt) => {
                  var Jt;
                  if (xt.id === "ac_giftcard") try {
                    const Kt = JSON.parse(xt.value), Co = ((Jt = Kt.options) == null ? void 0 : Jt.map((Lt) => Lt.uid === B ? { ...Lt, value: E } : Lt)) || [];
                    return { ...xt, value: JSON.stringify({ ...Kt, options: Co }) };
                  } catch {
                    return xt;
                  }
                  return xt;
                })) || [];
                tt.attributes = Rt, X(tt);
              }
            }, onValidationChange: (B) => {
              B || G({ giftCard: "Invalid gift card data" }), Z(B);
            }, className: "pdp-product__gift-card-options" }, `giftcard-${x}`);
          } catch (I) {
            return console.warn("Invalid gift card data format:", I), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__gift-card-options-container", children: h }) : void 0;
      }
    }
  }, Po = () => {
    if (i != null && i.attributes) {
      const m = i.attributes.filter((h) => {
        var p;
        return h.id === "ac_downloadable" && ((p = h.roles) == null ? void 0 : p.includes("visible_in_pdp"));
      });
      if (m.length > 0) {
        const h = m.map((p, x) => {
          var w, I;
          try {
            const P = typeof p.value == "string" ? JSON.parse(p.value) : p.value;
            return e(ao, { label: p.label, value: P, onLinkChange: (L, B) => {
              D((E) => {
                const F = E.optionsUIDs || [], et = B ? F.includes(L) ? F : [...F, L] : F.filter((it) => it !== L);
                return { ...E, optionsUIDs: et };
              });
            }, currency: (I = (w = i.prices) == null ? void 0 : w.final) == null ? void 0 : I.currency, className: "pdp-product__downloadable-options" }, `downloadable-${x}`);
          } catch (P) {
            return console.warn("Invalid downloadable data format:", P), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__downloadable-options-container", children: h }) : void 0;
      }
    }
  }, Oo = () => {
    if (i != null && i.attributes) {
      const m = i.attributes.filter((h) => h.id === "ac_customizable_options");
      if (m.length > 0) {
        const h = m.map((p, x) => {
          var w, I, P, L;
          try {
            const B = typeof p.value == "string" ? JSON.parse(p.value) : p.value, E = Ro(B);
            return !((w = E.selectable) != null && w.length) && !((I = E.shopperInput) != null && I.length) ? null : e(lo, { options: E.selectable, selectedUIDs: U.optionsUIDs || [], currency: (L = (P = i.prices) == null ? void 0 : P.final) == null ? void 0 : L.currency, shopperInput: E.shopperInput, enteredOptions: U.enteredOptions, onEnteredValueChange: (F, et) => {
              D((it) => ({ ...it, enteredOptions: [...(it.enteredOptions || []).filter((nt) => nt.uid !== F), ...et === "" ? [] : [{ uid: F, value: et }]] }));
            }, onValueToggle: (F, et) => {
              D((it) => {
                const nt = it.optionsUIDs || [], tt = et ? nt.includes(F) ? nt : [...nt, F] : nt.filter((Rt) => Rt !== F);
                return { ...it, optionsUIDs: tt };
              });
            }, className: "pdp-product__customizable-options" }, `customizable-options-${x}`);
          } catch (B) {
            return console.warn("Invalid customizable options data format:", B), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__customizable-options-container", children: h }) : void 0;
      }
    }
  }, K = Ht(i, U.bundleOptionQuantities, U.optionsUIDs);
  return e("div", { ...O, children: e(No, { title: e(T, { name: "Title", slot: n == null ? void 0 : n.Title, context: { ...S }, children: i == null ? void 0 : i.name }), sku: t ? void 0 : e(T, { name: "SKU", slot: n == null ? void 0 : n.SKU, context: { ...S }, children: i == null ? void 0 : i.sku }), options: Ct(), giftCardOptions: Tt(), downloadableOptions: Po(), customizableOptions: Oo(), breadcrumbs: (n == null ? void 0 : n.Breadcrumbs) && e(T, { name: "Breadcrumbs", slot: n == null ? void 0 : n.Breadcrumbs, context: { ...S, setSeparator(m) {
    this._registerMethod((...h) => {
      const p = m(...h), x = p && e(Mt, { source: p });
      this._setProps((w) => ({ ...w, separator: x, children: [e(qt, { separator: x, categories: w.categories })] }));
    });
  }, appendLink(m) {
    this._registerMethod((...h) => {
      const { text: p, ...x } = m(...h), w = e("a", { ...x, children: p });
      this._setProps((I) => {
        const P = [...I.categories || [], w];
        return { ...I, categories: P, children: [e(qt, { separator: I.separator, categories: P })] };
      });
    });
  }, appendHTMLElement(m) {
    this._registerMethod((...h) => {
      const p = m(...h), x = this._htmlElementToVNode(p);
      this._setProps((w) => {
        const I = [...w.categories || [], x];
        return { ...w, categories: I, children: [e(qt, { separator: w.separator, categories: I })] };
      });
    });
  } } }), quantity: Qt, actions: e(T, { name: "Actions", slot: n == null ? void 0 : n.Actions, context: { ...S, appendButton(m) {
    this._registerMethod((...h) => {
      const p = m(...h);
      if (!p) return;
      const { text: x, icon: w, ...I } = p, P = e(Yt, { type: "button", ...I, icon: w && e(Mt, { source: w }), children: x });
      this._setProps((L) => ({ children: [...L.children || [], P] }));
    });
  } }, children: !(n != null && n.Actions) && e(Yt, { size: "medium", type: "submit", icon: e(Mt, { source: "Cart" }), disabled: !(i != null && i.inStock) || !dt, "aria-label": ot, onClick: () => y == null ? void 0 : y(U), children: ot }) }), shortDescription: o ? void 0 : e(T, { name: "ShortDescription", slot: n == null ? void 0 : n.ShortDescription, context: { ...S }, children: e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.shortDescription) ?? "" } }) }), description: s ? void 0 : e(T, { name: "Description", slot: n == null ? void 0 : n.Description, context: { ...S }, children: e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.description) ?? "" } }) }), media: qo(i == null ? void 0 : i.gallery, _), specialPrice: K != null && K.visible ? e(T, { name: "SpecialPrice", slot: n == null ? void 0 : n.SpecialPrice, context: { ...S }, children: e(At, { ...K == null ? void 0 : K.final, locale: kt(Q) }) }) : void 0, price: K != null && K.visible && K != null && K.regular && ((R = K == null ? void 0 : K.final) == null ? void 0 : R.amount) !== ((H = K == null ? void 0 : K.regular) == null ? void 0 : H.amount) ? e(T, { name: "RegularPrice", slot: n == null ? void 0 : n.RegularPrice, context: { ...S }, children: e(At, { ...K == null ? void 0 : K.regular, locale: kt(Q) }) }) : void 0, zoomType: k, closeButton: u, carouselConfig: { ..._ }, outOfStock: !(i != null && i.inStock), attributes: g ? void 0 : e(T, { name: "Attributes", slot: n == null ? void 0 : n.Attributes, context: { ...S }, children: ht != null && ht.length ? st(It, { children: [_t, e("ul", { children: ht })] }) : null }), galleryContent: (n == null ? void 0 : n.GalleryContent) && e(T, { name: "GalleryContent", slot: n.GalleryContent, context: { ...S } }), infoContent: (n == null ? void 0 : n.InfoContent) && e(T, { name: "InfoContent", slot: n.InfoContent, context: { ...S } }), productContent: (n == null ? void 0 : n.Content) && e(T, { name: "Content", slot: n.Content, context: { ...S } }) }) });
};
go.getInitialData = async function({ sku: d, disableDropdownPreselection: t = !1, optionsConfig: l }) {
  var o, s;
  const g = (s = (o = ut.getConfig().models) == null ? void 0 : o.ProductDetails) == null ? void 0 : s.initialData;
  return g ? To(g) : zt(d, { preselectFirstOption: !t, anchors: l == null ? void 0 : l.anchorOptions });
};
go.displayName = "ProductDetails";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const mo = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  var s, g;
  const { globalLocale: v = "en-US" } = ut.getConfig(), [f, n] = C(d), [c, a] = C(() => ft({ scope: t })), [_, r] = C(v);
  M(() => {
    n(d);
  }, [d]), M(() => {
    a(ft({ scope: t }));
    const A = j.on("pdp/data", n, { scope: t }), O = j.on("pdp/values", a, { scope: t }), R = j.on("locale", r);
    return () => {
      A == null || A.off(), O == null || O.off(), R == null || R.off();
    };
  }, [t]);
  const b = !(c != null && c.sku) || !(f != null && f.sku) || c.sku.toLowerCase() === f.sku.toLowerCase(), y = b ? c == null ? void 0 : c.bundleOptionQuantities : void 0, k = b ? c == null ? void 0 : c.optionsUIDs : void 0, u = Ht(f, y, k);
  return !f || !u ? null : e(Ao, { ...o, specialPrice: u != null && u.visible ? e(At, { ...u == null ? void 0 : u.final, locale: kt(_) }) : void 0, price: u != null && u.visible && u != null && u.regular && (u == null ? void 0 : u.final.amount) !== (u == null ? void 0 : u.regular.amount) ? e(At, { ...u == null ? void 0 : u.regular, locale: kt(_) }) : void 0, tiers: u != null && u.visible && ((s = u == null ? void 0 : u.tiers) == null ? void 0 : s.length) > 0 ? e(So, { tiers: u.tiers, locale: kt(_), regularPrice: (g = u.regular) == null ? void 0 : g.amount }) : void 0 });
};
mo.getInitialData = $;
mo.displayName = "ProductPrice";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ho = ({ initialData: d = { data: null, optionsUIDs: [] }, scope: t, hideSelectedValue: l = !1, transformer: o, slots: s, onValues: g, onErrors: v, children: f, ...n }) => {
  var c;
  const [a, _] = C(d.data), [r, b] = C(d.optionsUIDs), [y, k] = C({}), [u, A] = C(), O = yt(0), R = ct("PDP.Swatches.ChooseOption.label").label, H = rt(() => {
    if (a != null && a.options) {
      if (!o) return a.options;
      try {
        return o(a.options) ?? a.options;
      } catch (V) {
        return console.error("ProductOptions: transformer threw an error, using original options", V), a.options;
      }
    }
  }, [a == null ? void 0 : a.options, o]);
  M(() => {
    const V = j.on("pdp/data", _, { scope: t }), Q = j.on("pdp/values", ({ optionsUIDs: J, bundleOptionQuantities: Y }) => {
      J && b((q) => q.length === J.length && q.every((i, X) => i === J[X]) ? q : J), Y && k(Y);
    }, { scope: t });
    return () => {
      V == null || V.off(), Q == null || Q.off();
    };
  }, []);
  const ot = pt(async (V) => {
    var Q, J, Y;
    if (!(a != null && a.sku)) return;
    const { persistURLParams: q, anchors: i, acdl: X } = ut.getConfig() ?? {}, U = Object.fromEntries(Object.entries(V).filter(([, z]) => z.label !== R)), D = so(U, H);
    q && !(a != null && a.isBundle) && Bt({ optionsUIDs: D.join(",") });
    const dt = ((Q = ft({ scope: t })) == null ? void 0 : Q.optionsUIDs) ?? [], Z = dt.join("|") !== (at(a, dt, D) ?? []).join("|");
    Z && !(a != null && a.isBundle) && W((z) => ({ ...z, optionsUIDs: at(a, z.optionsUIDs, D) }), { scope: t }), g == null || g(D);
    const S = ++O.current, lt = (Y = (J = ut.getConfig()) == null ? void 0 : J.models) == null ? void 0 : Y.ProductDetails, Dt = !!((lt == null ? void 0 : lt.transformer) ?? (lt == null ? void 0 : lt.transform));
    if (a != null && a.isBundle && a.bundlePricing && !Dt && H && D.length > 0) {
      const z = ft({ scope: t }), G = St(z == null ? void 0 : z.bundleOptionQuantities, H, D), ht = at(a, z == null ? void 0 : z.optionsUIDs, D);
      b(D), k(G), W((Tt) => ({ ...Tt, optionsUIDs: ht, bundleOptionQuantities: G }), { scope: t });
      const Qt = Ht(a, G, D), Ct = { ...a, optionUIDs: D, prices: Qt ?? a.prices };
      _(Ct), j.emit("pdp/data", Ct, { scope: t }), Ut(() => bt(H, D, !0), { scope: t });
      return;
    }
    a != null && a.isBundle && Z && W((z) => ({ ...z, optionsUIDs: at(a, z.optionsUIDs, D) }), { scope: t });
    const N = await zt(a.sku, { optionsUIDs: D ?? [], isBundle: a == null ? void 0 : a.isBundle, anchors: i });
    if (S !== O.current) return;
    j.emit("pdp/data", N, { scope: t });
    const Pt = (z) => {
      !(a != null && a.isBundle) || !(N != null && N.options) || W((G) => {
        const ht = St(G.bundleOptionQuantities, N.options, z);
        return { ...G, optionsUIDs: at(a, G.optionsUIDs, z), bundleOptionQuantities: ht };
      }, { scope: t });
    };
    let mt = (N == null ? void 0 : N.optionUIDs) ?? D, Ot = bt(N == null ? void 0 : N.options, mt, N == null ? void 0 : N.isBundle);
    if (i != null && i.length) {
      const z = (N == null ? void 0 : N.optionUIDs) ?? [];
      D.every((G) => z.includes(G)) || (A(N == null ? void 0 : N.options), mt = z, a != null && a.isBundle || W((G) => ({ ...G, optionsUIDs: at(a, G.optionsUIDs, z) }), { scope: t }), Ot = bt(N == null ? void 0 : N.options, z, N == null ? void 0 : N.isBundle));
    }
    dt.join("|") !== mt.join("|") && Pt(mt), Ut(() => Ot, { scope: t }), X && N && (N == null ? void 0 : N.variantSku) !== a.sku && ro(N);
  }, [R, a, g, t, H]), gt = pt((V, Q) => {
    var J;
    const Y = H == null ? void 0 : H.flatMap((i) => i.items).find((i) => i.id === V);
    if (!(Y != null && Y.canEditQuantity)) return;
    const q = (J = ft({ scope: t })) == null ? void 0 : J.optionsUIDs;
    q && !q.includes(V) || W((i) => {
      const X = { ...i.bundleOptionQuantities ?? {}, [V]: Q };
      return { ...i, bundleOptionQuantities: X };
    }, { scope: t });
  }, [t, H]), _t = pt((V) => {
    Object.keys(V).length !== 0 && (Ut(() => !1, { scope: t }), v == null || v(V));
  }, [v, t]);
  return !a || !H ? null : e(T, { name: "Swatches", slot: s == null ? void 0 : s.Swatches, context: { data: a, optionsUIDs: r }, children: e(eo, { ...n, options: H, selectedUIDs: r, defaultOptions: r, selectionsToUpdate: u, hideSelectedValue: l, disablePreselections: !((c = ut.getConfig()) != null && c.preselectFirstOption), onValues: ot, onErrors: _t, bundleOptionQuantities: y, onBundleOptionQuantityChange: gt, imageSwatchNode: s != null && s.SwatchImage ? ({ imageSwatchContext: V, ...Q }) => e(T, { name: "SwatchImage", slot: s == null ? void 0 : s.SwatchImage, slotTag: "span", contentTag: "span", context: { data: a, optionsUIDs: r, defaultImageProps: Q, imageSwatchContext: V } }) : void 0 }) });
};
ho.getInitialData = async function(d) {
  var t;
  const l = await $({ scope: d == null ? void 0 : d.scope }), o = ((t = ft({ scope: d == null ? void 0 : d.scope })) == null ? void 0 : t.optionsUIDs) ?? [];
  return { data: l, optionsUIDs: o };
};
ho.displayName = "ProductOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const vo = ({ initialData: d = null, scope: t, onValue: l, children: o, ...s }) => {
  const g = ct("PDP.Product.Incrementer.label").label, [v, f] = C(d), [n, c] = C(() => io(1));
  M(() => {
    const _ = j.on("pdp/data", f, { scope: t }), r = j.on("pdp/values", ({ quantity: b }) => {
      c(b);
    }, { eager: !0, scope: t });
    return () => {
      _ == null || _.off(), r == null || r.off();
    };
  }, [t]);
  const a = (_) => {
    const r = parseInt(_, 10);
    W((y) => ({ ...y, quantity: r }), { scope: t });
    const { persistURLParams: b } = ut.getConfig() ?? {};
    b && Bt({ quantity: r }), l == null || l(r);
  };
  return v ? e($t, { name: "quantity", defaultValue: String(n), value: String(n), min: 1, "aria-label": g, onValue: a, ...s, className: vt(["pdp-quantity", s.className]) }, "quantity") : null;
};
vo.getInitialData = $;
vo.displayName = "ProductQuantity";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const _o = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  const [s, g] = C(d);
  return M(() => {
    const v = j.on("pdp/data", g, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), s ? e("div", { dangerouslySetInnerHTML: { __html: (s == null ? void 0 : s.shortDescription) ?? "" }, ...o, className: vt(["pdp-short-description", o.className]) }) : null;
};
_o.getInitialData = $;
_o.displayName = "ProductShortDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const bo = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  const [s, g] = C(d);
  return M(() => {
    const v = j.on("pdp/data", g, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), s ? e("div", { dangerouslySetInnerHTML: { __html: (s == null ? void 0 : s.description) ?? "" }, ...o, className: vt(["pdp-description", o.className]) }) : null;
};
bo.getInitialData = $;
bo.displayName = "ProductDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const fo = ({ initialData: d = null, scope: t, children: l, slots: o, formatValue: s, ...g }) => {
  var v;
  const f = ct("PDP.Product.Details.label").label, { globalLocale: n = "en-US" } = ut.getConfig(), [c, a] = C(n), [_, r] = C(d), b = rt(() => ({ data: _ }), [_]);
  return M(() => {
    const y = j.on("pdp/data", r, { scope: t }), k = j.on("locale", a);
    return () => {
      y == null || y.off(), k == null || k.off();
    };
  }, [t]), _ ? st("div", { ...g, className: vt(["pdp-attributes", g.className]), children: [e("h2", { className: "pdp-attributes__title", children: f }), o != null && o.Attributes ? e(T, { name: "Attributes", slot: o == null ? void 0 : o.Attributes, context: { ...b } }) : e("ul", { children: (v = _ == null ? void 0 : _.attributes) == null ? void 0 : v.map(({ id: y, label: k, value: u }, A) => {
    if (y != null && y.startsWith("ac_") || !u) return null;
    const O = to(u) ? oo(u, c) : u.toString(), R = s ? s(O, y, k) : O;
    return st("li", { children: [k, ": ", e("span", { dangerouslySetInnerHTML: { __html: R } })] }, `attribute-${A}`);
  }) })] }) : null;
};
fo.getInitialData = $;
fo.displayName = "ProductAttributes";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const yo = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  const { data: s, values: g } = Gt({ scope: t, initialData: d, initialValues: { enteredOptions: [] } }), v = (c, a) => {
    const _ = g.enteredOptions || [], r = _.findIndex((b) => b.uid === c) !== -1 ? _.map((b) => b.uid === c ? { ...b, value: a } : b) : [..._, { uid: c, value: a }];
    W((b) => ({ ...b, enteredOptions: r }));
  }, f = (c) => {
    Ut(() => c);
  };
  if (!s) return null;
  const n = Vt(s, "ac_giftcard");
  return n.length === 0 ? null : e("div", { ...o, className: vt(["pdp-gift-card-options", o.className]), children: n.map((c, a) => {
    var _, r, b;
    return e(no, { options: ((_ = c.value) == null ? void 0 : _.options) || [], className: o.className, optionValues: (g.enteredOptions || []).map((y) => ({ id: y.uid, value: y.value })), currency: (b = (r = s.prices) == null ? void 0 : r.final) == null ? void 0 : b.currency, onOptionChange: v, onValidationChange: f }, `giftcard-${a}`);
  }) });
};
yo.getInitialData = $;
yo.displayName = "ProductGiftCardOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const wo = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  const { data: s, values: g } = Gt({ scope: t, initialData: d, initialValues: { optionsUIDs: [] } }), v = (n, c) => {
    const a = g.optionsUIDs || [];
    let _;
    c ? a.includes(n) ? _ = a : _ = [...a, n] : _ = a.filter((r) => r !== n), W((r) => ({ ...r, optionsUIDs: _ }));
  }, f = Vt(s, "ac_downloadable");
  return !s || f.length === 0 ? null : e("div", { ...o, className: vt(["pdp-downloadable-options", o.className]), children: f.map((n, c) => {
    var a, _;
    return e(ao, { label: n.label, value: n.value, onLinkChange: v, currency: (_ = (a = s.prices) == null ? void 0 : a.final) == null ? void 0 : _.currency, className: o.className }, `downloadable-${c}`);
  }) });
};
wo.getInitialData = $;
wo.displayName = "ProductDownloadableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const xo = ({ initialData: d = null, scope: t, children: l, ...o }) => {
  var s, g, v, f;
  const { data: n, values: c } = Gt({ scope: t, initialData: d, initialValues: { optionsUIDs: [] } }), a = yt(n);
  M(() => {
    var b;
    const y = a.current;
    if (y && n && y.sku !== n.sku) {
      const k = new Set((b = Zt(y)) == null ? void 0 : b.shopperInput.map((u) => u.id));
      W((u) => {
        var A;
        return { ...u, enteredOptions: (A = u.enteredOptions) == null ? void 0 : A.filter((O) => !k.has(O.uid)) };
      }, { scope: t });
    }
    a.current = n;
  }, [n, t]);
  const _ = (b, y) => {
    W((k) => {
      const u = k.optionsUIDs || [], A = y ? u.includes(b) ? u : [...u, b] : u.filter((O) => O !== b);
      return { ...k, optionsUIDs: A };
    }, { scope: t });
  };
  if (!n) return null;
  const r = Zt(n);
  return !((s = r == null ? void 0 : r.selectable) != null && s.length) && !((g = r == null ? void 0 : r.shopperInput) != null && g.length) ? null : e("div", { ...o, className: vt(["pdp-product-customizable-options", o.className]), children: e(lo, { options: r.selectable, selectedUIDs: c.optionsUIDs || [], currency: (f = (v = n.prices) == null ? void 0 : v.final) == null ? void 0 : f.currency, onValueToggle: _, shopperInput: r.shopperInput, enteredOptions: c.enteredOptions, onEnteredValueChange: (b, y) => {
    W((k) => ({ ...k, enteredOptions: [...(k.enteredOptions || []).filter((u) => u.uid !== b), ...y === "" ? [] : [{ uid: b, value: y }]] }), { scope: t });
  }, className: o.className }) });
};
xo.getInitialData = $;
xo.displayName = "ProductCustomizableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Eo = 3e3;
function Fo(d, { enabled: t = !0, timeoutMs: l = Eo } = {}) {
  const o = d.join("\0"), s = !t || d.length === 0, [g, v] = C(null), [f, n] = C(null);
  return M(() => {
    if (s) {
      v(o), n(null);
      return;
    }
    let c = !1, a = d.length, _ = !1;
    const r = () => {
      c || (c = !0, _ && n(o), v(o));
    }, b = window.setTimeout(() => {
      _ = !0, r();
    }, l), y = (k) => {
      c || (k && (_ = !0), a -= 1, a <= 0 && (window.clearTimeout(b), r()));
    };
    return d.forEach((k) => {
      const u = new Image();
      u.src = k, typeof u.decode == "function" ? u.decode().then(() => y(!1)).catch(() => y(!0)) : (u.onload = () => y(!1), u.onerror = () => y(!0));
    }), () => {
      c = !0, window.clearTimeout(b);
    };
  }, [o, t, l, s]), { ready: s || g === o, error: f === o };
}
const Ho = 200, jt = (d, t) => ((d == null ? void 0 : d.gallery) ?? []).filter((l) => t || l.type === "image").map((l) => l.type === "image" ? { type: "image", url: l.url, label: l.label } : { type: "video", url: l.url, label: l.title ?? "", preview: l.preview }), Go = (d, t) => jt(d, t).flatMap((l) => {
  var o;
  const s = l.type === "image" ? l.url : wt(l.url, (o = l.preview) == null ? void 0 : o.url);
  return s ? [s] : [];
}), Jo = (d, t, l) => {
  if (d === t) return !0;
  if (!d || !t) return !1;
  const o = jt(d, l), s = jt(t, l);
  return o.length === s.length && o.every((g, v) => {
    var f, n;
    const c = s[v];
    return c ? g.type === c.type && g.url === c.url && (g.type !== "video" || c.type !== "video" || wt(g.url, (f = g.preview) == null ? void 0 : f.url) === wt(c.url, (n = c.preview) == null ? void 0 : n.url)) : !1;
  });
}, Ko = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, Xt = ({ data: d, videos: t, imageParams: l, thumbnailParams: o, zoom: s, slots: g, ImagesLabel: v, onZoom: f }) => {
  const n = rt(() => ({ data: d }), [d]), c = rt(() => jt(d, t), [d, t]), a = rt(() => c.length > 0 ? c.map((r, b) => {
    const y = ({ ...u }) => {
      var A;
      const O = { title: r.label, src: r.url, alt: v == null ? void 0 : v.replace("{product}", r.label).replace("{key}", String(b + 1)).replace("{total}", String(c.length)), width: (l == null ? void 0 : l.width) ?? 960, height: (l == null ? void 0 : l.height) ?? 1191, params: l ?? { width: 960 }, loading: b === 0 ? "eager" : "lazy", ...u }, R = r.type === "video" ? wt(r.url, (A = r.preview) == null ? void 0 : A.url) : void 0;
      return e(T, { name: "CarouselMainImage", slot: g == null ? void 0 : g.CarouselMainImage, context: { ...n, defaultImageProps: O, mediaType: r.type, previewUrl: R }, children: r.type === "video" ? po(r.url) ? st("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: R, width: (l == null ? void 0 : l.width) ?? 960, height: (l == null ? void 0 : l.height) ?? 1191, children: [e("source", { src: r.url, type: co(r.url) }), "Your browser does not support the video tag."] }) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: uo(r.url), title: r.label || "Product video", width: (l == null ? void 0 : l.width) ?? 960, height: (l == null ? void 0 : l.height) ?? 1191, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }) : e(Nt, { ...O }) });
    }, k = f ? { onClick: () => f(b), onKeyDown: (u) => {
      (u.key === "Enter" || u.key === " ") && (u.preventDefault(), f(b));
    }, role: "button", tabIndex: 0 } : {};
    return s && r.type === "image" ? e(Bo, { closeButton: typeof s == "object" ? s.closeButton : !1, children: e(y, {}) }, r.url) : e(y, { ...k }, r.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__images__placeholder", width: (l == null ? void 0 : l.width) ?? 960, height: (l == null ? void 0 : l.height) ?? 1191, "aria-hidden": !0 }, "pleaceholder"), [v, c, l, s, n, g == null ? void 0 : g.CarouselMainImage, f]), _ = rt(() => c.length > 0 ? c.map((r, b) => {
    var y;
    const k = { title: r.label, src: r.url, alt: v == null ? void 0 : v.replace("{product}", r.label).replace("{key}", String(b + 1)).replace("{total}", String(c.length)), width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, params: o ?? { width: 200 }, loading: "lazy" }, u = r.type === "video" ? wt(r.url, (y = r.preview) == null ? void 0 : y.url) : void 0;
    return e(T, { name: "CarouselThumbnail", slotTag: "span", contentTag: "span", slot: g == null ? void 0 : g.CarouselThumbnail, context: { ...n, defaultImageProps: k, mediaType: r.type, previewUrl: u }, children: r.type === "video" ? st("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${r.label || "Product video"}`, children: [u ? e("img", { src: u, alt: "", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", style: { width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248 }, "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) : e(Nt, { ...k }) }, r.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__thumbnail__placeholder", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, "aria-hidden": !0 }, "pleaceholder"), [v, c, o, n, g == null ? void 0 : g.CarouselThumbnail]);
  return { mediaItems: c, galleryItems: a, thumbnails: _ };
}, Io = ({ initialData: d = null, scope: t, controls: l = "dots", loop: o = !0, peak: s = !1, gap: g = null, arrows: v = !0, arrowsOnMainImage: f = !1, zoom: n = !1, videos: c = !1, imageParams: a, thumbnailParams: _, children: r, slots: b, ...y }) => {
  const k = ct("PDP.Product.Image.label").label, [u, A] = C(d), [O, R] = C(null), [H, ot] = C(!1), [gt, _t] = C(null), V = yt(d);
  M(() => {
    V.current = u;
  }, [u]);
  const Q = yt(c);
  Q.current = c, M(() => {
    const Z = j.on("pdp/data", (S) => {
      if (!S) {
        A(null), R(null), ot(!1);
        return;
      }
      if (Jo(V.current, S, Q.current)) {
        A(S), R(null), ot(!1);
        return;
      }
      R(S), ot(!1);
    }, { scope: t });
    return () => {
      Z == null || Z.off();
    };
  }, [t]);
  const J = rt(() => Go(O, c), [O, c]), { ready: Y } = Fo(J, { enabled: !!O });
  M(() => {
    if (!O || !Y) return;
    const Z = () => {
      A(O), R(null), ot(!1);
    };
    if (Ko()) {
      Z();
      return;
    }
    const S = window.requestAnimationFrame(() => ot(!0)), lt = window.setTimeout(Z, Ho + 50);
    return () => {
      window.cancelAnimationFrame(S), window.clearTimeout(lt);
    };
  }, [Y, O]);
  const { mediaItems: q, galleryItems: i, thumbnails: X } = Xt({ data: u, videos: c, imageParams: a, thumbnailParams: _, zoom: n, slots: b, ImagesLabel: k, onZoom: _t }), U = Xt({ data: O, videos: c, imageParams: a, thumbnailParams: _, zoom: n, slots: b, ImagesLabel: k });
  if (!u) return null;
  const D = ["pdp-product-gallery__stack", y.className].filter(Boolean).join(" "), dt = ["pdp-product-gallery__layer", "pdp-product-gallery__layer--pending", H ? "pdp-product-gallery__layer--entering" : ""].filter(Boolean).join(" ");
  return st("div", { ...y, className: D, children: [e("div", { className: "pdp-product-gallery__layer", children: e(Et, { arrows: !!q.length && v, arrowsOnMainImage: f, controls: q.length ? l : void 0, loop: o && !!q.length, peak: !!q.length && s, gap: g, defaultIndex: gt || 0, thumbnails: X, children: i }) }), O ? e("div", { className: dt, "aria-hidden": "true", children: e(Et, { arrows: !!U.mediaItems.length && v, arrowsOnMainImage: f, controls: U.mediaItems.length ? l : void 0, loop: o && !!U.mediaItems.length, peak: !!U.mediaItems.length && s, gap: g, defaultIndex: 0, thumbnails: U.thumbnails, children: U.galleryItems }) }) : null, gt === null ? null : e(zo, { onClose: () => _t(null), centered: !0, children: e(Et, { arrows: !!q.length, width: "100%", height: "100%", defaultIndex: gt, loop: o && !!q.length, controls: "dots", isZoomed: !0, children: i }) })] });
};
Io.getInitialData = $;
Io.displayName = "ProductGallery";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ko = ({ initialData: d = null, scope: t, hideSku: l = !1, showVariantSku: o = !1, showVariantName: s = !1, children: g, ...v }) => {
  const [f, n] = C(d);
  return M(() => {
    const c = j.on("pdp/data", n, { scope: t });
    return () => {
      c == null || c.off();
    };
  }, [t]), f ? e(Vo, { ...v, title: e(It, { children: f.name }), sku: e(It, { children: f.sku }), hideSku: l, variantName: s && f.variantName ? e(It, { children: f.variantName }) : void 0, variantSku: o && f.variantSku ? e(It, { children: f.variantSku }) : void 0 }) : null;
};
ko.getInitialData = $;
ko.displayName = "ProductHeader";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function Wt(d) {
  const t = Array.isArray(d) && d.length === 1 ? d[0] : d;
  if (typeof t == "number") return Number.isFinite(t) ? t : void 0;
  if (typeof t == "string" && t.trim() !== "") {
    const l = Number(t);
    return Number.isFinite(l) ? l : void 0;
  }
}
function Yo(d) {
  const [t] = Vt(d, Lo), [l] = Vt(d, Mo), o = Wt(t == null ? void 0 : t.value), s = Wt(l == null ? void 0 : l.value);
  return o === void 0 || s === void 0 || o < 0 || o > 100 || !Number.isSafeInteger(s) || s < 1 ? null : { rating: o / 20, reviewCount: s };
}
const Do = ({ initialData: d = null, scope: t, showCount: l = !0, ...o }) => {
  const [s, g] = C(d);
  M(() => {
    const f = j.on("pdp/data", g, { scope: t });
    return () => {
      f == null || f.off();
    };
  }, [t]);
  const v = rt(() => Yo(s), [s]);
  return v ? e(Uo, { ...o, rating: v.rating, reviewCount: v.reviewCount, showCount: l }) : null;
};
Do.getInitialData = $;
Do.displayName = "ProductRating";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(d, t) {
  try {
    if (typeof document < "u") {
      const l = t.styleId;
      if (document.querySelector(`style[data-dropin="${l}"]`)) return;
      const o = document.createElement("style");
      for (const g in t.attributes) o.setAttribute(g, t.attributes[g]);
      o.setAttribute("data-dropin", l), o.appendChild(document.createTextNode(d));
      const s = document.querySelector('style[data-dropin="sdk"]');
      if (s) s.after(o);
      else {
        const g = document.querySelector('link[rel="stylesheet"], style');
        g ? g.before(o) : document.head.append(o);
      }
    }
  } catch (l) {
    console.error("dropin-styles (injectCodeFunction)", l);
  }
})(`.pdp-carousel{--icon-size: 32px;--icon-extra-padding: 8px;--thumb-peak: 32px;--thumbnails-col-width: 18.6%;position:relative;display:flex;flex-direction:var(--flex-carousel);align-items:center;gap:var(--gap);width:var(--width)}.pdp-carousel .dropin-button--tertiary--disabled:hover{color:var(--color-neutral-500)}.pdp-carousel--thumbnailsColumn{justify-content:flex-end;align-items:start}.pdp-carousel--thumbnailsRow{align-items:center}.pdp-carousel--arrows{padding-left:calc(var(--icon-size) + var(--icon-extra-padding));padding-right:calc(var(--icon-size) + var(--icon-extra-padding));width:calc(var(--width) - 2 * var(--icon-size) - 2 * var(--icon-extra-padding))}.pdp-carousel__button{position:absolute;top:50%;transform:translateY(-50%);padding:0}.pdp-carousel__button--prev{left:0}[dir=rtl] .pdp-carousel__button--prev{left:auto;right:0}[dir=rtl] .pdp-carousel__button--next{right:auto;left:0}.pdp-carousel__button__icon--next{transform:rotate(-90deg)}.pdp-carousel__button--next{right:0}.pdp-carousel__button__icon--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--prev{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--next{transform:rotate(90deg)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsColumn .pdp-carousel__button--prev{left:var(--thumbnails-col-width)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--prev,.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--next{top:calc(var(--height) / 2)}.pdp-carousel__button--thumbnailsColumn{margin:auto;padding:0}.pdp-carousel__button--thumbnailsRow{padding:0}.pdp-carousel__button__icon--thumbnailsColumn--prev{transform:rotate(180deg)}.pdp-carousel__button__icon--thumbnailsRow--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--prev,.pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(90deg)}.pdp-carousel__wrapper{--peak: 0px;scroll-padding:var(--peak);width:var(--total-width);height:var(--height);display:flex;flex-wrap:nowrap;gap:var(--gap);-webkit-overflow-scrolling:touch}.pdp-carousel__wrapper--horizontal{overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory}.pdp-carousel__slide{display:grid;grid-gap:var(--gap);grid-auto-columns:1fr;grid-auto-rows:100%;scroll-snap-align:end;scroll-snap-stop:always;flex-shrink:0}.pdp-carousel__slide--horizontal{grid-auto-flow:column;width:calc(100% - var(--peak))}.pdp-carousel__slide--horizontal.pdp-carousel__slide--orphan{width:calc((100% / var(--per-page) * var(--length)) - var(--peak) / var(--per-page) * var(--length) - var(--gap) / var(--per-page) * (var(--per-page) - var(--length)))}.pdp-carousel__slide *{vertical-align:middle;max-width:100%;max-height:100%;width:100%;height:100%}.pdp-carousel__slide img{object-fit:contain;width:100%;height:100%}.pdp-carousel__wrapper--peak{--peak: calc(var(--spacing-medium) + var(--gap))}.pdp-carousel__wrapper--scrollbar{--scroll-foreground: var(--color-neutral-600);--scroll-background: var(--color-neutral-400);scrollbar-color:var(--scroll-foreground) var(--scroll-background);scrollbar-width:thin}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar){scrollbar-width:none}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar)::-webkit-scrollbar{display:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar{width:4px;height:4px}.pdp-carousel__slide--hidden{opacity:0;pointer-events:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-thumb{background:var(--scroll-foreground)}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-track{background:var(--scroll-background)}.pdp-carousel__controls__container--thumbnailsRow{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: calc( ( var(--width) - 2 * var(--icon-size) - 4 * var(--thumbnails-spacing) - var(--thumb-peak) - 2 * var(--thumbnails-box-width) ) / 4 );margin-top:var(--thumbnails-rest);width:var(--width);display:flex}.pdp-carousel__controls__container--thumbnailsColumn{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: 100%;margin-right:var(--thumbnails-rest);width:calc(var(--thumbnails-col-width) - var(--thumbnails-rest))}.pdp-carousel__controls__container--thumbnailsColumn:not(.pdp-carousel__controls__container--no-arrows){height:calc(max(var(--height),4 * var(--thumbnails-spacing)) - 4 * var(--thumbnails-spacing))}.pdp-carousel__controls__container--thumbnailsColumn.pdp-carousel__controls__container--no-arrows{height:var(--height)}.pdp-carousel__controls__wrapper--thumbnailsColumn{max-height:100%;overflow-y:scroll}.pdp-carousel__controls__wrapper--thumbnailsRow{max-width:100%;overflow-x:scroll}.pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:0;margin-right:var(--thumbnails-box-width)}[dir=rtl] .pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:var(--thumbnails-box-width);margin-right:0}.pdp-carousel__controls__wrapper::-webkit-scrollbar{display:none}.pdp-carousel__controls__wrapper{-ms-overflow-style:none;scrollbar-width:none}.pdp-carousel__controls{display:flex;flex-direction:row;gap:var(--spacing-xsmall)}.pdp-carousel__controls--thumbnailsColumn{display:grid;grid-template-columns:repeat(1,1fr);grid-auto-rows:1fr;grid-row-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls--thumbnailsRow{grid-column-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls__button{box-sizing:border-box;border-radius:50%;width:10px;height:10px;padding:0;border:var(--shape-border-width-1) solid var(--color-neutral-600);background:var(--color-neutral-400);cursor:pointer}.pdp-carousel__controls__button:hover{background:var(--color-neutral-500)}.pdp-carousel__controls__button:active,.pdp-carousel__controls__button--active{background:var(--color-neutral-800);border-color:var(--color-neutral-800);box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-50),0 0 0 var(--shape-border-width-3) var(--color-neutral-800)}.pdp-carousel__slide--last{width:100%}.pdp-carousel__thumbnail__container input[type=radio]{opacity:0;position:absolute;width:0;height:0}.pdp-carousel__thumbnail__container .pdp-carousel__thumbnail__span{--bg-color: var(--color-neutral-300);display:inline-block;box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-400);position:relative;cursor:pointer;background-color:var(--bg-color);background-image:var(--background-image);background-repeat:no-repeat;background-size:cover;height:100%;width:100%;overflow:hidden}.pdp-carousel__thumbnail__content{width:inherit;position:absolute;top:-9999px;bottom:-9999px;left:-9999px;right:-9999px;margin:auto;overflow:hidden}.pdp-carousel__thumbnail__span:hover{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-500);outline:none}.pdp-carousel__controls__wrapper--thumbnailsRow .pdp-carousel__thumbnail__container{min-width:100px}.pdp-carousel__thumbnail__container input[type=radio]:not(:checked):active~.pdp-carousel-thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-500);outline:none}.pdp-carousel__thumbnail__container input[type=radio]:checked~.pdp-carousel__thumbnail__span,.pdp-carousel__thumbnail--selected{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-800)}.pdp-carousel__thumbnail__container input[type=radio]:checked:active~.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-600)}.pdp-carousel__thumbnail__container input[type=radio]:focus-visible+.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-900),0 0 0 6px var(--color-neutral-400)}.pdp-carousel__thumbnail__span img{object-fit:cover;width:100%;height:100%}.pdp-product-gallery__video,.pdp-product-gallery__video-iframe{width:100%;height:100%;object-fit:contain}.pdp-product-gallery__video-iframe{border:none}.pdp-product-gallery__video-thumbnail{position:relative;display:inline-block;width:100%;height:100%}.pdp-product-gallery__video-thumbnail-placeholder{display:block;background-color:var(--color-neutral-300)}.pdp-product-gallery__video-icon{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:40px;height:40px;background-color:#0009;border-radius:50%;color:var(--color-neutral-50);font-size:16px;pointer-events:none;transition:background-color .2s ease}.pdp-product-gallery__video-thumbnail:hover .pdp-product-gallery__video-icon,.pdp-product-gallery__video-thumbnail:focus-visible .pdp-product-gallery__video-icon{background-color:#000c}.pdp-product-gallery__video-thumbnail img{width:100%;height:100%;object-fit:cover}.pdp-product{display:grid;grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);margin:0 var(--grid-1-margins)}.pdp-product__gallery-column{display:none}.pdp-product__content-column{grid-column:1 / span 4;color:var(--color-neutral-800)}.pdp-product__header{display:grid;grid-auto-rows:max-content;margin-bottom:var(--spacing-medium)}.pdp-product__breadcrumbs{grid-column:1 / -1;padding:var(--spacing-medium) 0 var(--spacing-xxbig)}.pdp-product__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-product__sku{font:var(--type-body-1-default-font);max-width:600px}.pdp-product__prices{display:flex;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-product__out-of-stock__text{font:var(--type-headline-2-strong-font)}.pdp-product__options{grid-column:1 / span 4}.pdp-product__price,.pdp-product__price-special{font:var(--type-headline-2-strong-font)}.pdp-product__price,.pdp-product__sku,.pdp-product__price-special,.pdp-product__out-of-stock__text{letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-product__price--grey{color:var(--color-neutral-700)}.pdp-product__actions,.pdp-product__actions--out-of-stock{display:grid;grid-auto-flow:row;gap:var(--grid-1-gutters);grid-auto-rows:max-content;margin-bottom:var(--spacing-xxbig);margin-top:var(--spacing-big)}.pdp-product__short_description,.pdp-product__attributes{font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-bottom:var(--spacing-small)}.pdp-product__description,.pdp-product__attributes li{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.pdp-product__attributes{margin-top:var(--spacing-xsmall)}.pdp-product__short_description p,.pdp-product__description p,.pdp-product__attributes li p{margin:0}.pdp-product__short_description figure,.pdp-product__description figure{margin:0}.pdp-product__short_description img,.pdp-product__description img{max-width:100%}.pdp-product__images--carousel{max-height:60vh}.pdp-product__images--carousel--thumbnails{max-height:90vh}.pdp-product__images__placeholder{background-color:var(--color-neutral-200)}.pdp-product__buttons{display:grid;grid-auto-rows:max-content;grid-gap:var(--grid-1-gutters)}.pdp-product__buttons a{text-align:center}.pdp-product__buttons a:hover{text-decoration:none}.pdp-product__overlay .pdp-overlay__content{width:100%;height:100%}.pdp-product__overlay__carousel{width:100%;height:100%;box-sizing:border-box}.pdp-product__overlay__carousel img{width:100%;height:100%;object-fit:contain}.pdp-carousel__controls__container--thumbnailsRow img,.pdp-carousel__controls__container--thumbnailsColumn img{object-fit:cover}.pdp-product__quantity,.pdp-product__buttons{grid-column:1 / span 4}@media only screen and (min-width: 1024px){.pdp-product__breadcrumbs{grid-column:2 / -2}.pdp-product{grid-template-columns:repeat(var(--grid-3-columns),1fr);grid-column-gap:var(--grid-3-gutters);margin:0 var(--grid-3-margins);position:relative}.pdp-product__column-container{position:relative;display:flex;flex-direction:column}.pdp-product__column-body{position:sticky;bottom:30%;align-self:flex-end}.pdp-product__gallery-column{display:block;grid-column:2 / span 6}.pdp-product__content-column{grid-column:8 / span 4;padding-top:var(--spacing-medium)}.pdp-product__images--carousel{display:none}.pdp-product__header{margin-bottom:var(--spacing-small)}.pdp-product__actions{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-xxbig)}.pdp-product__quantity{grid-column:1 / span 2;width:fit-content}.pdp-product__actions--out-of-stock{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-small)}.pdp-product__buttons{grid-column:1 / span 4}.pdp-product__out-of-stock__text{grid-column:1 / span 2}.pdp-product__gallery-content,.pdp-product__content{grid-column:2 / span 6}}.pdp-gallery-grid{display:grid;grid-gap:var(--gap);grid-template-columns:repeat(1,1fr);grid-auto-rows:max-content}.pdp-gallery-grid__item>*{height:100%;max-width:100%;min-width:100%;vertical-align:middle;width:100%;object-fit:contain}.pdp-gallery-grid__item:only-child{grid-column:1 / span 2}.pdp-gallery-grid__item:first-child:nth-last-child(2){grid-column:1 / span 2;grid-row:1}.pdp-gallery-grid__item:nth-child(2):last-child{grid-column:1 / 3;grid-row:2}@media only screen and (min-width: 1024px){.pdp-gallery-grid{grid-template-columns:repeat(2,1fr)}}.pdp-price-range .dropin-price{letter-spacing:var(--type-headline-2-strong-letter-spacing);font:var(--type-headline-2-strong-font)}.pdp-price-range__label{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-left:5px;margin-right:5px}.pdp-overlay{position:fixed;top:0;left:0;z-index:1000;right:0;bottom:0;background-color:var(--color-neutral-50);display:flex;padding:var(--spacing-medium)}.pdp-overlay--centered{align-items:center;justify-content:center}.pdp-overlay__content{display:flex;height:100%;width:100%}.pdp-overlay__close-button{position:absolute;top:var(--spacing-medium);right:var(--spacing-medium);z-index:1001}.pdp-swatches{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-swatches__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-xsmall)}.pdp-swatches__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800)}.pdp-swatches__options{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall)}.pdp-swatches__options--checkboxes{flex-direction:column;align-items:flex-start;gap:var(--spacing-small)}.pdp-swatches__options--bundle{flex-direction:column;align-items:flex-start}.pdp-swatches__bundle-option{display:flex;flex-direction:column;align-items:flex-start;gap:var(--spacing-xsmall);width:100%}.pdp-swatches__bundle-option__quantity{align-self:flex-start;width:fit-content;max-width:100%}.pdp-zoom{cursor:zoom-in;overflow:hidden;margin:0;position:relative}.pdp-zoom img{height:100%;max-width:100%;min-width:100%;object-fit:contain;position:relative;transition:transform .2s ease-out;transform:var(--transform);vertical-align:middle;width:100%;will-change:transform;backface-visibility:hidden;transform-style:preserve-3d}.pdp-zoom .pdp-zoom__close-button{background-color:var(--color-neutral-50);border-radius:50%;position:absolute;right:var(--spacing-small);top:var(--spacing-small);width:10px;height:10px}.pdp-zoom.pdp-zoom--zoomed{cursor:zoom-out}.pdp-zoom.pdp-zoom--no-effects{cursor:default}@media only screen and (max-width: 768px){.pdp-zoom img{display:block;width:100%;height:100%;transition:transform .2s ease-out;transform:var(--transform);will-change:transform;backface-visibility:hidden}}.pdp-header{display:grid;grid-auto-rows:max-content}.pdp-header__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-header__sku,.pdp-header__variant{font:var(--type-body-1-default-font);max-width:600px}.pdp-header__variant-separator{margin-inline:.25em}.pdp-header__variant-sku{font:var(--type-body-1-default-font)}.pdp-price{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-price__amount,.pdp-price__amount-special{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-price__amount--grey{color:var(--color-neutral-700)}.pdp-price__tiers{flex:0 0 100%}.pdp-price-tiers{display:flex;flex-direction:column;gap:8px;margin-top:8px}.pdp-price-tiers__tier{font:var(--type-body-2-font);color:var(--color-text-primary);line-height:1.4}.pdp-price-tiers__text{display:inline}.pdp-price-tiers__price{font-weight:600;color:var(--color-text-primary)}.pdp-price-tiers__savings{font-weight:600;color:var(--color-success)}.pdp-gift-card-options{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-gift-card-options__grid{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-gift-card-options__row{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-small)}.pdp-product__gift-card-options-container{grid-column:1 / -1}.pdp-gift-card-options__option-field{min-width:0;box-sizing:border-box}.pdp-gift-card-options__option-field--full-width{grid-column:1 / -1}.pdp-gift-card-options__label{font-weight:700;margin-bottom:var(--spacing-xsmall)}.pdp-downloadable-options{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-downloadable-options__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-small)}.pdp-downloadable-options__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800);margin-bottom:var(--spacing-xxsmall)}.pdp-downloadable-options__list{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--spacing-small)}.pdp-downloadable-options__item{position:relative;min-width:0;display:flex;flex-direction:row;align-items:stretch}.pdp-downloadable-options__item--disabled{cursor:not-allowed;opacity:.6}.pdp-downloadable-options__item--disabled .pdp-downloadable-options__clickable{cursor:not-allowed}.pdp-downloadable-options__item--disabled:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample{cursor:default}.pdp-downloadable-options__item--sample:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample .pdp-downloadable-options__clickable{cursor:default;pointer-events:none}.pdp-downloadable-options__clickable{padding:var(--spacing-xsmall);outline:none;border-radius:var(--shape-border-radius-2) 0 0 var(--shape-border-radius-2);border:2px solid var(--color-neutral-300);background-color:var(--color-neutral-50);font:inherit;color:inherit;text-align:left;width:100%;cursor:pointer;display:flex;flex-direction:column;flex:1;transition:all .15s ease}.pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-neutral-500);background-color:var(--color-neutral-100)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable{border-color:var(--color-brand-500);background-color:var(--color-brand-50)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-brand-600);background-color:var(--color-brand-100)}.pdp-downloadable-options__clickable:focus-visible{outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__item:has(.pdp-downloadable-options__clickable:focus-visible){outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__content{display:flex;flex-direction:column;gap:var(--spacing-xxsmall)}.pdp-downloadable-options__header{width:100%;display:flex;justify-content:space-between;align-items:baseline;gap:var(--spacing-small)}.pdp-downloadable-options__title{font:var(--type-body-2-font);color:var(--color-neutral-900);line-height:1.4;flex:1;min-width:0}.pdp-downloadable-options__sample-button{padding:var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);background-color:var(--color-neutral-50);border:2px solid var(--color-neutral-300);border-left:none;border-radius:0 var(--shape-border-radius-2) var(--shape-border-radius-2) 0;cursor:pointer;flex-shrink:0;white-space:nowrap;text-decoration:none;display:flex;align-items:center}.pdp-downloadable-options__price{font:var(--type-body-2-strong-font);color:var(--color-neutral-900);white-space:nowrap;flex-shrink:0}.pdp-downloadable-options__sample{display:inline-block;padding:0 var(--spacing-xsmall) var(--spacing-xsmall) var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);text-decoration:underline;text-underline-offset:2px;transition:color .15s ease;cursor:pointer}.pdp-downloadable-options__sample:hover{color:var(--color-brand-700);text-decoration-thickness:2px}.pdp-customizable-options{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-customizable-options__group{border:0;margin:0;padding:0;min-width:0}.pdp-customizable-options__group>legend{padding:0}.pdp-product__customizable-options-container{grid-column:1 / -1}.pdp-customizable-options__value-list{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-customizable-options__value-list .dropin-radio-button__label:before{margin-right:var(--spacing-xsmall)}.pdp-customizable-options__value-label{display:inline-flex;align-items:baseline;gap:var(--spacing-xxsmall)}.pdp-customizable-options__value-price{color:var(--color-neutral-700)}.pdp-customizable-options .pdp-customizable-options__shopper-input{min-width:0}.pdp-customizable-options .pdp-customizable-options__unsupported{color:var(--color-neutral-700);font:var(--type-body-2-default-font)}
.pdp-attributes__title{margin:0;font:inherit;font-weight:inherit}
.pdp-product-gallery__stack{position:relative}.pdp-product-gallery__layer{transition:opacity .18s ease-out}.pdp-product-gallery__layer--pending{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;pointer-events:none}.pdp-product-gallery__layer--pending.pdp-product-gallery__layer--entering{opacity:1}@media (prefers-reduced-motion: reduce){.pdp-product-gallery__layer{transition:none}}`, { styleId: "PDP" });
export {
  fo as ProductAttributes,
  xo as ProductCustomizableOptions,
  bo as ProductDescription,
  go as ProductDetails,
  wo as ProductDownloadableOptions,
  Io as ProductGallery,
  yo as ProductGiftCardOptions,
  ko as ProductHeader,
  ho as ProductOptions,
  mo as ProductPrice,
  vo as ProductQuantity,
  Do as ProductRating,
  _o as ProductShortDescription
};
//# sourceMappingURL=containers.js.map
