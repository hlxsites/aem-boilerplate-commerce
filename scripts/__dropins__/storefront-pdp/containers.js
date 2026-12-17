/*! Copyright 2026 Adobe
All Rights Reserved. */
import { useState as N, useRef as xt, useEffect as E, useCallback as dt, useMemo as it, jsxs as rt, jsx as e, Fragment as Pt } from "@dropins/tools/preact-bundle.js";
import { Slot as L, toLanguageTag as Ot, classes as vt } from "@dropins/tools/lib.js";
import { Incrementer as eo, Button as Wt, Icon as Ft, Breadcrumbs as Ht, Image as St, StarRating as Uo } from "@dropins/tools/components.js";
import { i as no, t as lo, c as No, b as zt, S as ao, G as io, D as ro, C as so, P as Ao, a as So, d as Gt, O as zo, Z as Bo, H as Qo } from "./chunks/components.js";
import "@dropins/tools/preact.js";
import { config as ct, g as po, c as Vo, d as jo, i as yt, m as wt, e as Nt, fetchProductData as Bt, b as Jt, s as uo, a as Qt, r as Vt, t as To, p as Ro, getProductConfigurationValues as pt, getFetchedProductData as W, setProductConfigurationValues as Y, setProductConfigurationValid as At, R as Lo, f as Mo } from "./api.js";
import { events as j } from "@dropins/tools/event-bus.js";
import { p as ot, u as Zt, g as jt, a as Xt } from "./chunks/useProductData.js";
import { g as It, i as co, a as go, b as mo } from "./chunks/videoUtils.js";
import { useText as ut } from "@dropins/tools/i18n.js";
import "./fragments.js";
import "@dropins/tools/fetch-graphql.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function qo(u, t) {
  const a = !!(t && Object.keys(t).length > 0);
  return (u ?? []).map((o) => {
    var p, m, v, f, l, c, n;
    if (o.type === "image") return { type: "image", node: e(St, { title: o.label, alt: o.label, src: o.url, width: ((p = t == null ? void 0 : t.imageParams) == null ? void 0 : p.width) ?? 960, height: ((m = t == null ? void 0 : t.imageParams) == null ? void 0 : m.height) ?? 1191, params: (t == null ? void 0 : t.imageParams) ?? { width: 960 } }, o.url), ...a && { thumbnail: e(St, { title: o.label, alt: o.label, src: o.url, width: ((v = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : v.width) ?? 200, height: ((f = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : f.height) ?? 248, params: (t == null ? void 0 : t.thumbnailParams) ?? { width: 200 } }, o.url) } };
    const _ = It(o.url, (l = o.preview) == null ? void 0 : l.url), r = ((c = t == null ? void 0 : t.imageParams) == null ? void 0 : c.width) ?? 960, b = ((n = t == null ? void 0 : t.imageParams) == null ? void 0 : n.height) ?? 1191, w = o.title || "Product video";
    return { type: "video", node: co(o.url) ? rt("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: _, width: r, height: b, children: [e("source", { src: o.url, type: go(o.url) }), "Your browser does not support the video tag."] }, o.url) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: mo(o.url), title: w, width: r, height: b, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }), ...a && { thumbnail: rt("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${w}`, children: [_ ? e("img", { src: _, alt: "", loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) } };
  });
}
const ho = ({ sku: u, hideSku: t, hideQuantity: a, hideShortDescription: o, hideDescription: p, hideAttributes: m, hideURLParams: v, hideSelectedOptionValue: f, slots: l, children: c, initialData: n, carousel: _, optionsConfig: r, useACDL: b, onAddToCart: w, zoomType: k, closeButton: g = !0, disableDropdownPreselection: z, ...U }) => {
  var M, $;
  const et = ut("PDP.Product.AddToCart.label").label, gt = ut("PDP.Product.Incrementer.label").label, _t = ut("PDP.Product.Details.label").label, V = ut("PDP.Swatches.ChooseOption.label").label, [T, F] = N(ct.getConfig().defaultLocale || "en-US"), [J, q] = N(), [i = null, Z] = N(n), [A, H] = N(() => {
    const s = po(1), h = { sku: u, quantity: s };
    if (i != null && i.optionUIDs && (h.optionsUIDs = i.optionUIDs), i != null && i.isBundle && i != null && i.options) {
      const d = Vo(i.options, i.optionUIDs ?? []);
      h.bundleOptionQuantities = d, h.enteredOptions = jo(d);
    }
    return h;
  }), [st, K] = N(() => {
    var s;
    return (s = i == null ? void 0 : i.options) != null && s.length ? yt(i.options, i.optionUIDs, i.isBundle) : !0;
  }), B = { data: i, values: A, valid: st };
  function S(s) {
    return s == null ? void 0 : s.some((h) => (h == null ? void 0 : h.typename) === "ProductViewOptionValueProduct");
  }
  const bt = xt(0);
  E(() => {
    const s = j.on("pdp/data", (d) => {
      d && (bt.current += 1, Z(d), H((x) => {
        const y = { ...x, sku: d.sku, enteredOptions: x.sku === d.sku ? x.enteredOptions : void 0, optionsUIDs: ot(d, x.optionsUIDs, d.optionUIDs) };
        if (d.isBundle && d.options) {
          const D = wt(x.sku === d.sku ? x.bundleOptionQuantities : void 0, d.options, d.optionUIDs ?? []);
          y.bundleOptionQuantities = D, y.enteredOptions = Nt(y.enteredOptions, x.sku === d.sku ? x.bundleOptionQuantities : void 0, D);
        } else x.sku !== d.sku && (y.bundleOptionQuantities = void 0);
        return y;
      }));
    }), h = j.on("pdp/setValues", (d) => {
      H((x) => ({ ...x, ...d }));
    });
    return () => {
      h == null || h.off(), s == null || s.off();
    };
  }, []), E(() => {
    const s = j.on("locale", (h) => {
      h !== T && (F(h), Bt(u, { preselectFirstOption: !z, anchors: r == null ? void 0 : r.anchorOptions }).then(Z));
    });
    return () => {
      s == null || s.off();
    };
  }, [z, T, r == null ? void 0 : r.anchorOptions, u]), E(() => {
    b && n && Object.keys(n).length > 0 && Jt(n);
  }, [n]);
  const Dt = dt((s) => {
    H((h) => ({ ...h, ...s }));
  }, []), Rt = dt((s, h) => {
    var d;
    const x = (d = i == null ? void 0 : i.options) == null ? void 0 : d.flatMap((y) => y.items).find((y) => y.id === s);
    x != null && x.canEditQuantity && H((y) => {
      if (y.optionsUIDs && !y.optionsUIDs.includes(s)) return y;
      const D = { ...y.bundleOptionQuantities ?? {}, [s]: h };
      return { ...y, bundleOptionQuantities: D, enteredOptions: Nt(y.enteredOptions, y.bundleOptionQuantities, D) };
    });
  }, [i == null ? void 0 : i.options]);
  E(() => {
    j.emit("pdp/values", A);
  }, [JSON.stringify(A)]);
  const mt = xt(i);
  mt.current = i;
  const ft = dt(async (s) => {
    var h;
    const d = mt.current, x = ++bt.current, y = Object.fromEntries(Object.entries(s).filter(([, O]) => O.label !== V)), D = uo(y, d == null ? void 0 : d.options);
    !v && d != null && d.options && !S(d.options) && Qt({ optionsUIDs: D.join(",") }), H((O) => {
      const Q = { ...O, optionsUIDs: ot(d, O.optionsUIDs, D) };
      if (d != null && d.isBundle && d.options) {
        const R = wt(O.bundleOptionQuantities, d.options, D);
        Q.bundleOptionQuantities = R, Q.enteredOptions = Nt(O.enteredOptions, O.bundleOptionQuantities, R);
      }
      return Q;
    });
    const P = await Bt(u, { anchors: r == null ? void 0 : r.anchorOptions, isBundle: d == null ? void 0 : d.isBundle, optionsUIDs: D, preselectFirstOption: !z });
    if (x !== bt.current) return;
    Z(P);
    const G = D.length === 0 ? [] : (P == null ? void 0 : P.optionUIDs) ?? D;
    P != null && P.isBundle && P.options && H((O) => {
      const Q = wt(O.bundleOptionQuantities, P.options, G);
      return { ...O, optionsUIDs: ot(P, O.optionsUIDs, G), bundleOptionQuantities: Q, enteredOptions: Nt(O.enteredOptions, O.bundleOptionQuantities, Q) };
    }), K(yt(P == null ? void 0 : P.options, P != null && P.isBundle ? G : (P == null ? void 0 : P.optionUIDs) ?? D, P == null ? void 0 : P.isBundle)), (h = r == null ? void 0 : r.anchorOptions) != null && h.length && Lt(P, D);
  }, [u]), Lt = dt((s, h) => {
    const d = (s == null ? void 0 : s.optionUIDs) ?? [];
    h.every((x) => d.includes(x)) || (q(s == null ? void 0 : s.options), H((x) => ({ ...x, optionsUIDs: ot(i, x.optionsUIDs, d) })), K(yt(s == null ? void 0 : s.options, d, s == null ? void 0 : s.isBundle)));
  }, [u]), C = dt((s) => {
    Object.keys(s).length !== 0 && K(!1);
  }, []), X = it(() => {
    var s;
    return (s = i == null ? void 0 : i.attributes) == null ? void 0 : s.map(({ label: h, value: d, id: x }, y) => {
      if (x === "ac_giftcard" || x === "ac_customizable_options") return "";
      const D = no(d) ? lo(d, T) : d.toString();
      return rt("li", { children: [h, ": ", e("span", { dangerouslySetInnerHTML: { __html: D } })] }, y);
    });
  }, [i == null ? void 0 : i.attributes, T]), Mt = !a && i != null && i.inStock ? e(L, { name: "Quantity", slot: l == null ? void 0 : l.Quantity, context: { ...B }, children: e(eo, { name: "quantity", defaultValue: A.quantity.toString(), value: A.quantity.toString(), min: 1, "aria-label": gt, className: "pdp-product__quantity", onValue: (s) => {
    const h = Number(s);
    Dt({ quantity: h }), !v && i != null && i.options && (S(i.options) || Qt({ quantity: h }));
  } }, "quantity") }) : void 0, ht = () => {
    if (i != null && i.options) return e(L, { name: "Options", slot: l == null ? void 0 : l.Options, context: { ...B }, children: e(ao, { selectedUIDs: A.optionsUIDs, options: i.options, defaultOptions: A.optionsUIDs, selectionsToUpdate: J, hideSelectedValue: f, disablePreselections: z, onValues: ft, onErrors: C, bundleOptionQuantities: A.bundleOptionQuantities, onBundleOptionQuantityChange: Rt }) });
  }, Ct = () => {
    if (i != null && i.attributes) {
      const s = i.attributes.filter((h) => h.id === "ac_giftcard");
      if (s.length > 0) {
        const h = s.map((d, x) => {
          var y;
          try {
            const D = JSON.parse(d.value), P = A.enteredOptions || [], G = ((y = D.options) == null ? void 0 : y.map((O) => {
              const Q = P.find((R) => R.uid === O.uid);
              return { id: O.uid, value: (Q == null ? void 0 : Q.value) || "" };
            })) || [];
            return e(io, { options: D.options || [], optionValues: G, onOptionChange: (O, Q) => {
              var R;
              const nt = A.enteredOptions || [], at = nt.findIndex((tt) => tt.uid === O);
              let lt;
              if (at !== -1 ? lt = nt.map((tt) => tt.uid === O ? { ...tt, value: Q } : tt) : lt = [...nt, { uid: O, value: Q }], Dt({ enteredOptions: lt }), i) {
                const tt = { ...i }, Et = ((R = tt.attributes) == null ? void 0 : R.map((kt) => {
                  var Kt;
                  if (kt.id === "ac_giftcard") try {
                    const Yt = JSON.parse(kt.value), Co = ((Kt = Yt.options) == null ? void 0 : Kt.map(($t) => $t.uid === O ? { ...$t, value: Q } : $t)) || [];
                    return { ...kt, value: JSON.stringify({ ...Yt, options: Co }) };
                  } catch {
                    return kt;
                  }
                  return kt;
                })) || [];
                tt.attributes = Et, Z(tt);
              }
            }, onValidationChange: (O) => {
              O || C({ giftCard: "Invalid gift card data" }), K(O);
            }, className: "pdp-product__gift-card-options" }, `giftcard-${x}`);
          } catch (D) {
            return console.warn("Invalid gift card data format:", D), null;
          }
        }).filter((d) => d !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__gift-card-options-container", children: h }) : void 0;
      }
    }
  }, Ut = () => {
    if (i != null && i.attributes) {
      const s = i.attributes.filter((h) => {
        var d;
        return h.id === "ac_downloadable" && ((d = h.roles) == null ? void 0 : d.includes("visible_in_pdp"));
      });
      if (s.length > 0) {
        const h = s.map((d, x) => {
          var y, D;
          try {
            const P = typeof d.value == "string" ? JSON.parse(d.value) : d.value;
            return e(ro, { label: d.label, value: P, onLinkChange: (G, O) => {
              H((Q) => {
                const R = Q.optionsUIDs || [], nt = O ? R.includes(G) ? R : [...R, G] : R.filter((at) => at !== G);
                return { ...Q, optionsUIDs: nt };
              });
            }, currency: (D = (y = i.prices) == null ? void 0 : y.final) == null ? void 0 : D.currency, className: "pdp-product__downloadable-options" }, `downloadable-${x}`);
          } catch (P) {
            return console.warn("Invalid downloadable data format:", P), null;
          }
        }).filter((d) => d !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__downloadable-options-container", children: h }) : void 0;
      }
    }
  }, qt = () => {
    if (i != null && i.attributes) {
      const s = i.attributes.filter((h) => h.id === "ac_customizable_options");
      if (s.length > 0) {
        const h = s.map((d, x) => {
          var y, D, P, G;
          try {
            const O = typeof d.value == "string" ? JSON.parse(d.value) : d.value, Q = Ro(O);
            return !((y = Q.selectable) != null && y.length) && !((D = Q.shopperInput) != null && D.length) ? null : e(so, { options: Q.selectable, selectedUIDs: A.optionsUIDs || [], currency: (G = (P = i.prices) == null ? void 0 : P.final) == null ? void 0 : G.currency, shopperInput: Q.shopperInput, enteredOptions: A.enteredOptions, onEnteredValueChange: (R, nt) => {
              H((at) => ({ ...at, enteredOptions: [...(at.enteredOptions || []).filter((lt) => lt.uid !== R), ...nt === "" ? [] : [{ uid: R, value: nt }]] }));
            }, onValueToggle: (R, nt) => {
              H((at) => {
                const lt = at.optionsUIDs || [], tt = nt ? lt.includes(R) ? lt : [...lt, R] : lt.filter((Et) => Et !== R);
                return { ...at, optionsUIDs: tt };
              });
            }, className: "pdp-product__customizable-options" }, `customizable-options-${x}`);
          } catch (O) {
            return console.warn("Invalid customizable options data format:", O), null;
          }
        }).filter((d) => d !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__customizable-options-container", children: h }) : void 0;
      }
    }
  }, I = Vt(i, A.bundleOptionQuantities, A.optionsUIDs);
  return e("div", { ...U, children: e(No, { title: e(L, { name: "Title", slot: l == null ? void 0 : l.Title, context: { ...B }, children: i == null ? void 0 : i.name }), sku: t ? void 0 : e(L, { name: "SKU", slot: l == null ? void 0 : l.SKU, context: { ...B }, children: i == null ? void 0 : i.sku }), options: ht(), giftCardOptions: Ct(), downloadableOptions: Ut(), customizableOptions: qt(), breadcrumbs: (l == null ? void 0 : l.Breadcrumbs) && e(L, { name: "Breadcrumbs", slot: l == null ? void 0 : l.Breadcrumbs, context: { ...B, setSeparator(s) {
    this._registerMethod((...h) => {
      const d = s(...h), x = d && e(Ft, { source: d });
      this._setProps((y) => ({ ...y, separator: x, children: [e(Ht, { separator: x, categories: y.categories })] }));
    });
  }, appendLink(s) {
    this._registerMethod((...h) => {
      const { text: d, ...x } = s(...h), y = e("a", { ...x, children: d });
      this._setProps((D) => {
        const P = [...D.categories || [], y];
        return { ...D, categories: P, children: [e(Ht, { separator: D.separator, categories: P })] };
      });
    });
  }, appendHTMLElement(s) {
    this._registerMethod((...h) => {
      const d = s(...h), x = this._htmlElementToVNode(d);
      this._setProps((y) => {
        const D = [...y.categories || [], x];
        return { ...y, categories: D, children: [e(Ht, { separator: y.separator, categories: D })] };
      });
    });
  } } }), quantity: Mt, actions: e(L, { name: "Actions", slot: l == null ? void 0 : l.Actions, context: { ...B, appendButton(s) {
    this._registerMethod((...h) => {
      const d = s(...h);
      if (!d) return;
      const { text: x, icon: y, ...D } = d, P = e(Wt, { type: "button", ...D, icon: y && e(Ft, { source: y }), children: x });
      this._setProps((G) => ({ children: [...G.children || [], P] }));
    });
  } }, children: !(l != null && l.Actions) && e(Wt, { size: "medium", type: "submit", icon: e(Ft, { source: "Cart" }), disabled: !(i != null && i.inStock) || !st, "aria-label": et, onClick: () => w == null ? void 0 : w(A), children: et }) }), shortDescription: o ? void 0 : e(L, { name: "ShortDescription", slot: l == null ? void 0 : l.ShortDescription, context: { ...B }, children: e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.shortDescription) ?? "" } }) }), description: p ? void 0 : e(L, { name: "Description", slot: l == null ? void 0 : l.Description, context: { ...B }, children: e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.description) ?? "" } }) }), media: qo(i == null ? void 0 : i.gallery, _), specialPrice: I != null && I.visible ? e(L, { name: "SpecialPrice", slot: l == null ? void 0 : l.SpecialPrice, context: { ...B }, children: e(zt, { ...I == null ? void 0 : I.final, locale: Ot(T) }) }) : void 0, price: I != null && I.visible && I != null && I.regular && ((M = I == null ? void 0 : I.final) == null ? void 0 : M.amount) !== (($ = I == null ? void 0 : I.regular) == null ? void 0 : $.amount) ? e(L, { name: "RegularPrice", slot: l == null ? void 0 : l.RegularPrice, context: { ...B }, children: e(zt, { ...I == null ? void 0 : I.regular, locale: Ot(T) }) }) : void 0, zoomType: k, closeButton: g, carouselConfig: { ..._ }, outOfStock: !(i != null && i.inStock), attributes: m ? void 0 : e(L, { name: "Attributes", slot: l == null ? void 0 : l.Attributes, context: { ...B }, children: X != null && X.length ? rt(Pt, { children: [_t, e("ul", { children: X })] }) : null }), galleryContent: (l == null ? void 0 : l.GalleryContent) && e(L, { name: "GalleryContent", slot: l.GalleryContent, context: { ...B } }), infoContent: (l == null ? void 0 : l.InfoContent) && e(L, { name: "InfoContent", slot: l.InfoContent, context: { ...B } }), productContent: (l == null ? void 0 : l.Content) && e(L, { name: "Content", slot: l.Content, context: { ...B } }) }) });
};
ho.getInitialData = async function({ sku: u, disableDropdownPreselection: t = !1, optionsConfig: a }) {
  var o, p;
  const m = (p = (o = ct.getConfig().models) == null ? void 0 : o.ProductDetails) == null ? void 0 : p.initialData;
  return m ? To(m) : Bt(u, { preselectFirstOption: !t, anchors: a == null ? void 0 : a.anchorOptions });
};
ho.displayName = "ProductDetails";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const vo = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  var p, m;
  const { globalLocale: v = "en-US" } = ct.getConfig(), [f, l] = N(u), [c, n] = N(() => pt({ scope: t })), [_, r] = N(v);
  E(() => {
    n(pt({ scope: t }));
    const z = j.on("pdp/data", l, { scope: t }), U = j.on("pdp/values", n, { scope: t }), M = j.on("locale", r);
    return () => {
      z == null || z.off(), U == null || U.off(), M == null || M.off();
    };
  }, [t]);
  const b = !(c != null && c.sku) || !(f != null && f.sku) || c.sku.toLowerCase() === f.sku.toLowerCase(), w = b ? c == null ? void 0 : c.bundleOptionQuantities : void 0, k = b ? c == null ? void 0 : c.optionsUIDs : void 0, g = Vt(f, w, k);
  return !f || !g ? null : e(Ao, { ...o, specialPrice: g != null && g.visible ? e(zt, { ...g == null ? void 0 : g.final, locale: Ot(_) }) : void 0, price: g != null && g.visible && g != null && g.regular && (g == null ? void 0 : g.final.amount) !== (g == null ? void 0 : g.regular.amount) ? e(zt, { ...g == null ? void 0 : g.regular, locale: Ot(_) }) : void 0, tiers: g != null && g.visible && ((p = g == null ? void 0 : g.tiers) == null ? void 0 : p.length) > 0 ? e(So, { tiers: g.tiers, locale: Ot(_), regularPrice: (m = g.regular) == null ? void 0 : m.amount }) : void 0 });
};
vo.getInitialData = W;
vo.displayName = "ProductPrice";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const _o = ({ initialData: u = { data: null, optionsUIDs: [] }, scope: t, hideSelectedValue: a = !1, transformer: o, slots: p, onValues: m, onErrors: v, children: f, ...l }) => {
  var c;
  const [n, _] = N(u.data), [r, b] = N(u.optionsUIDs), [w, k] = N({}), [g, z] = N(), U = xt(0), M = ut("PDP.Swatches.ChooseOption.label").label, $ = it(() => {
    if (n != null && n.options) {
      if (!o) return n.options;
      try {
        return o(n.options) ?? n.options;
      } catch (V) {
        return console.error("ProductOptions: transformer threw an error, using original options", V), n.options;
      }
    }
  }, [n == null ? void 0 : n.options, o]);
  E(() => {
    const V = j.on("pdp/data", _, { scope: t }), T = j.on("pdp/values", ({ optionsUIDs: F, bundleOptionQuantities: J }) => {
      F && b((q) => q.length === F.length && q.every((i, Z) => i === F[Z]) ? q : F), J && k(J);
    }, { scope: t });
    return () => {
      V == null || V.off(), T == null || T.off();
    };
  }, []);
  const et = dt(async (V) => {
    var T, F, J, q, i, Z, A;
    if (!(n != null && n.sku)) return;
    const { persistURLParams: H, anchors: st, acdl: K } = ct.getConfig() ?? {}, B = Object.fromEntries(Object.entries(V).filter(([, I]) => I.label !== M)), S = uo(B, $);
    H && !(n != null && n.isBundle) && Qt({ optionsUIDs: S.join(",") });
    const bt = ((T = pt({ scope: t })) == null ? void 0 : T.optionsUIDs) ?? [], Dt = bt.join("|") !== (ot(n, bt, S) ?? []).join("|");
    Dt && !(n != null && n.isBundle) && Y((I) => ({ ...I, optionsUIDs: ot(n, I.optionsUIDs, S) }), { scope: t }), m == null || m(S);
    const Rt = ++U.current, mt = (F = ct.getConfig()) == null ? void 0 : F.models, ft = mt == null ? void 0 : mt.ProductDetails, Lt = !!((ft == null ? void 0 : ft.transformer) ?? (ft == null ? void 0 : ft.transform) ?? ((J = mt == null ? void 0 : mt.ProductOptions) == null ? void 0 : J.optionsTransformer));
    if (n != null && n.isBundle && n.bundlePricing && !Lt && $ && S.length > 0) {
      const I = pt({ scope: t }), s = wt(I == null ? void 0 : I.bundleOptionQuantities, n.options, S), h = ot(n, I == null ? void 0 : I.optionsUIDs, S);
      b(S), k(s), Y((y) => ({ ...y, optionsUIDs: h, bundleOptionQuantities: s }), { scope: t });
      const d = Vt(n, s, S), x = { ...n, optionUIDs: S, options: (q = n.options) == null ? void 0 : q.map((y) => ({ ...y, items: y.items.map((D) => ({ ...D, selected: S.includes(D.id) })) })), prices: d ?? n.prices };
      _(x), j.emit("pdp/data", x, { scope: t }), At(() => yt($, S, !0), { scope: t }), K && x.variantSku !== n.sku && Jt(x);
      return;
    }
    n != null && n.isBundle && Dt && Y((I) => {
      const s = wt(I.bundleOptionQuantities, n.options, S);
      return { ...I, optionsUIDs: ot(n, I.optionsUIDs, S), bundleOptionQuantities: s };
    }, { scope: t });
    const C = await Bt(n.sku, { optionsUIDs: S ?? [], isBundle: n == null ? void 0 : n.isBundle, anchors: st });
    if (Rt !== U.current) return;
    const X = n != null && n.isBundle && S.length === 0 && (i = C == null ? void 0 : C.optionUIDs) != null && i.length ? { ...C, optionUIDs: [], options: (Z = C.options) == null ? void 0 : Z.map((I) => ({ ...I, items: I.items.map((s) => ({ ...s, selected: !1 })) })) } : C;
    j.emit("pdp/data", X, { scope: t });
    const Mt = (I) => {
      !(n != null && n.isBundle) || !(C != null && C.options) || Y((s) => {
        const h = wt(s.bundleOptionQuantities, C.options, I);
        return { ...s, optionsUIDs: ot(C, s.optionsUIDs, I), bundleOptionQuantities: h };
      }, { scope: t });
    };
    let ht = n != null && n.isBundle && S.length === 0 ? [] : (C == null ? void 0 : C.optionUIDs) ?? S, Ct = yt(C == null ? void 0 : C.options, ht, C == null ? void 0 : C.isBundle);
    if (st != null && st.length) {
      const I = (C == null ? void 0 : C.optionUIDs) ?? [];
      S.every((s) => I.includes(s)) || (z(C == null ? void 0 : C.options), ht = I, n != null && n.isBundle || Y((s) => ({ ...s, optionsUIDs: ot(n, s.optionsUIDs, I) }), { scope: t }), Ct = yt(C == null ? void 0 : C.options, I, C == null ? void 0 : C.isBundle));
    }
    const Ut = ((A = pt({ scope: t })) == null ? void 0 : A.optionsUIDs) ?? [], qt = ot(C ?? n, Ut, ht) ?? [];
    if (Ut.join("|") !== qt.join("|") && Mt(ht), At(() => Ct, { scope: t }), K && X && (X == null ? void 0 : X.variantSku) !== n.sku) {
      const I = pt({ scope: t }), s = n != null && n.isBundle ? Vt(X, I == null ? void 0 : I.bundleOptionQuantities, ht) : void 0;
      Jt(s ? { ...X, prices: s } : X);
    }
  }, [M, n, m, t, $]), gt = dt((V, T) => {
    var F;
    const J = $ == null ? void 0 : $.flatMap((i) => i.items).find((i) => i.id === V);
    if (!(J != null && J.canEditQuantity)) return;
    const q = (F = pt({ scope: t })) == null ? void 0 : F.optionsUIDs;
    q && !q.includes(V) || Y((i) => {
      const Z = { ...i.bundleOptionQuantities ?? {}, [V]: T };
      return { ...i, bundleOptionQuantities: Z };
    }, { scope: t });
  }, [t, $]), _t = dt((V) => {
    Object.keys(V).length !== 0 && (At(() => !1, { scope: t }), v == null || v(V));
  }, [v, t]);
  return !n || !$ ? null : e(L, { name: "Swatches", slot: p == null ? void 0 : p.Swatches, context: { data: n, optionsUIDs: r }, children: e(ao, { ...l, options: $, selectedUIDs: r, defaultOptions: r, selectionsToUpdate: g, hideSelectedValue: a, disablePreselections: !((c = ct.getConfig()) != null && c.preselectFirstOption), onValues: et, onErrors: _t, bundleOptionQuantities: w, onBundleOptionQuantityChange: gt, imageSwatchNode: p != null && p.SwatchImage ? ({ imageSwatchContext: V, ...T }) => e(L, { name: "SwatchImage", slot: p == null ? void 0 : p.SwatchImage, slotTag: "span", contentTag: "span", context: { data: n, optionsUIDs: r, defaultImageProps: T, imageSwatchContext: V } }) : void 0 }) });
};
_o.getInitialData = async function(u) {
  var t;
  const a = await W({ scope: u == null ? void 0 : u.scope }), o = ((t = pt({ scope: u == null ? void 0 : u.scope })) == null ? void 0 : t.optionsUIDs) ?? [];
  return { data: a, optionsUIDs: o };
};
_o.displayName = "ProductOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const bo = ({ initialData: u = null, scope: t, onValue: a, children: o, ...p }) => {
  const m = ut("PDP.Product.Incrementer.label").label, [v, f] = N(u), [l, c] = N(() => po(1));
  E(() => {
    const _ = j.on("pdp/data", f, { scope: t }), r = j.on("pdp/values", ({ quantity: b }) => {
      c(b);
    }, { eager: !0, scope: t });
    return () => {
      _ == null || _.off(), r == null || r.off();
    };
  }, [t]);
  const n = (_) => {
    const r = parseInt(_, 10);
    Y((w) => ({ ...w, quantity: r }), { scope: t });
    const { persistURLParams: b } = ct.getConfig() ?? {};
    b && Qt({ quantity: r }), a == null || a(r);
  };
  return v ? e(eo, { name: "quantity", defaultValue: String(l), value: String(l), min: 1, "aria-label": m, onValue: n, ...p, className: vt(["pdp-quantity", p.className]) }, "quantity") : null;
};
bo.getInitialData = W;
bo.displayName = "ProductQuantity";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const fo = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  const [p, m] = N(u);
  return E(() => {
    const v = j.on("pdp/data", m, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), p ? e("div", { dangerouslySetInnerHTML: { __html: (p == null ? void 0 : p.shortDescription) ?? "" }, ...o, className: vt(["pdp-short-description", o.className]) }) : null;
};
fo.getInitialData = W;
fo.displayName = "ProductShortDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const yo = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  const [p, m] = N(u);
  return E(() => {
    const v = j.on("pdp/data", m, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), p ? e("div", { dangerouslySetInnerHTML: { __html: (p == null ? void 0 : p.description) ?? "" }, ...o, className: vt(["pdp-description", o.className]) }) : null;
};
yo.getInitialData = W;
yo.displayName = "ProductDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const wo = ({ initialData: u = null, scope: t, children: a, slots: o, formatValue: p, ...m }) => {
  var v;
  const f = ut("PDP.Product.Details.label").label, { globalLocale: l = "en-US" } = ct.getConfig(), [c, n] = N(l), [_, r] = N(u), b = it(() => ({ data: _ }), [_]);
  return E(() => {
    const w = j.on("pdp/data", r, { scope: t }), k = j.on("locale", n);
    return () => {
      w == null || w.off(), k == null || k.off();
    };
  }, [t]), _ ? rt("div", { ...m, className: vt(["pdp-attributes", m.className]), children: [e("h2", { className: "pdp-attributes__title", children: f }), o != null && o.Attributes ? e(L, { name: "Attributes", slot: o == null ? void 0 : o.Attributes, context: { ...b } }) : e("ul", { children: (v = _ == null ? void 0 : _.attributes) == null ? void 0 : v.map(({ id: w, label: k, value: g }, z) => {
    if (w != null && w.startsWith("ac_") || !g) return null;
    const U = no(g) ? lo(g, c) : g.toString(), M = p ? p(U, w, k) : U;
    return rt("li", { children: [k, ": ", e("span", { dangerouslySetInnerHTML: { __html: M } })] }, `attribute-${z}`);
  }) })] }) : null;
};
wo.getInitialData = W;
wo.displayName = "ProductAttributes";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const xo = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  const { data: p, values: m } = Zt({ scope: t, initialData: u, initialValues: { enteredOptions: [] } }), v = (c, n) => {
    const _ = m.enteredOptions || [], r = _.findIndex((b) => b.uid === c) !== -1 ? _.map((b) => b.uid === c ? { ...b, value: n } : b) : [..._, { uid: c, value: n }];
    Y((b) => ({ ...b, enteredOptions: r }));
  }, f = (c) => {
    At(() => c);
  };
  if (!p) return null;
  const l = jt(p, "ac_giftcard");
  return l.length === 0 ? null : e("div", { ...o, className: vt(["pdp-gift-card-options", o.className]), children: l.map((c, n) => {
    var _, r, b;
    return e(io, { options: ((_ = c.value) == null ? void 0 : _.options) || [], className: o.className, optionValues: (m.enteredOptions || []).map((w) => ({ id: w.uid, value: w.value })), currency: (b = (r = p.prices) == null ? void 0 : r.final) == null ? void 0 : b.currency, onOptionChange: v, onValidationChange: f }, `giftcard-${n}`);
  }) });
};
xo.getInitialData = W;
xo.displayName = "ProductGiftCardOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Io = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  const { data: p, values: m } = Zt({ scope: t, initialData: u, initialValues: { optionsUIDs: [] } }), v = (l, c) => {
    const n = m.optionsUIDs || [];
    let _;
    c ? n.includes(l) ? _ = n : _ = [...n, l] : _ = n.filter((r) => r !== l), Y((r) => ({ ...r, optionsUIDs: _ }));
  }, f = jt(p, "ac_downloadable");
  return !p || f.length === 0 ? null : e("div", { ...o, className: vt(["pdp-downloadable-options", o.className]), children: f.map((l, c) => {
    var n, _;
    return e(ro, { label: l.label, value: l.value, onLinkChange: v, currency: (_ = (n = p.prices) == null ? void 0 : n.final) == null ? void 0 : _.currency, className: o.className }, `downloadable-${c}`);
  }) });
};
Io.getInitialData = W;
Io.displayName = "ProductDownloadableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Do = ({ initialData: u = null, scope: t, children: a, ...o }) => {
  var p, m, v, f;
  const { data: l, values: c } = Zt({ scope: t, initialData: u, initialValues: { optionsUIDs: [] } }), n = xt(l);
  E(() => {
    var b;
    const w = n.current;
    if (w && l && w.sku !== l.sku) {
      const k = new Set((b = Xt(w)) == null ? void 0 : b.shopperInput.map((g) => g.id));
      Y((g) => {
        var z;
        return { ...g, enteredOptions: (z = g.enteredOptions) == null ? void 0 : z.filter((U) => !k.has(U.uid)) };
      }, { scope: t });
    }
    n.current = l;
  }, [l, t]);
  const _ = (b, w) => {
    Y((k) => {
      const g = k.optionsUIDs || [], z = w ? g.includes(b) ? g : [...g, b] : g.filter((U) => U !== b);
      return { ...k, optionsUIDs: z };
    }, { scope: t });
  };
  if (!l) return null;
  const r = Xt(l);
  return !((p = r == null ? void 0 : r.selectable) != null && p.length) && !((m = r == null ? void 0 : r.shopperInput) != null && m.length) ? null : e("div", { ...o, className: vt(["pdp-product-customizable-options", o.className]), children: e(so, { options: r.selectable, selectedUIDs: c.optionsUIDs || [], currency: (f = (v = l.prices) == null ? void 0 : v.final) == null ? void 0 : f.currency, onValueToggle: _, shopperInput: r.shopperInput, enteredOptions: c.enteredOptions, onEnteredValueChange: (b, w) => {
    Y((k) => ({ ...k, enteredOptions: [...(k.enteredOptions || []).filter((g) => g.uid !== b), ...w === "" ? [] : [{ uid: b, value: w }]] }), { scope: t });
  }, className: o.className }) });
};
Do.getInitialData = W;
Do.displayName = "ProductCustomizableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Eo = 3e3;
function $o(u, { enabled: t = !0, timeoutMs: a = Eo } = {}) {
  const o = u.join("\0"), p = !t || u.length === 0, [m, v] = N(null), [f, l] = N(null);
  return E(() => {
    if (p) {
      v(o), l(null);
      return;
    }
    let c = !1, n = u.length, _ = !1;
    const r = () => {
      c || (c = !0, _ && l(o), v(o));
    }, b = window.setTimeout(() => {
      _ = !0, r();
    }, a), w = (k) => {
      c || (k && (_ = !0), n -= 1, n <= 0 && (window.clearTimeout(b), r()));
    };
    return u.forEach((k) => {
      const g = new Image();
      g.src = k, typeof g.decode == "function" ? g.decode().then(() => w(!1)).catch(() => w(!0)) : (g.onload = () => w(!1), g.onerror = () => w(!0));
    }), () => {
      c = !0, window.clearTimeout(b);
    };
  }, [o, t, a, p]), { ready: p || m === o, error: f === o };
}
const Fo = 200, Tt = (u, t) => ((u == null ? void 0 : u.gallery) ?? []).filter((a) => t || a.type === "image").map((a) => a.type === "image" ? { type: "image", url: a.url, label: a.label } : { type: "video", url: a.url, label: a.title ?? "", preview: a.preview }), Ho = (u, t) => Tt(u, t).flatMap((a) => {
  var o;
  const p = a.type === "image" ? a.url : It(a.url, (o = a.preview) == null ? void 0 : o.url);
  return p ? [p] : [];
}), Go = (u, t, a) => {
  if (u === t) return !0;
  if (!u || !t) return !1;
  const o = Tt(u, a), p = Tt(t, a);
  return o.length === p.length && o.every((m, v) => {
    var f, l;
    const c = p[v];
    return c ? m.type === c.type && m.url === c.url && (m.type !== "video" || c.type !== "video" || It(m.url, (f = m.preview) == null ? void 0 : f.url) === It(c.url, (l = c.preview) == null ? void 0 : l.url)) : !1;
  });
}, Jo = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, to = ({ data: u, videos: t, imageParams: a, thumbnailParams: o, zoom: p, slots: m, ImagesLabel: v, onZoom: f }) => {
  const l = it(() => ({ data: u }), [u]), c = it(() => Tt(u, t), [u, t]), n = it(() => c.length > 0 ? c.map((r, b) => {
    const w = ({ ...g }) => {
      var z;
      const U = { title: r.label, src: r.url, alt: v == null ? void 0 : v.replace("{product}", r.label).replace("{key}", String(b + 1)).replace("{total}", String(c.length)), width: (a == null ? void 0 : a.width) ?? 960, height: (a == null ? void 0 : a.height) ?? 1191, params: a ?? { width: 960 }, loading: b === 0 ? "eager" : "lazy", ...g }, M = r.type === "video" ? It(r.url, (z = r.preview) == null ? void 0 : z.url) : void 0;
      return e(L, { name: "CarouselMainImage", slot: m == null ? void 0 : m.CarouselMainImage, context: { ...l, defaultImageProps: U, mediaType: r.type, previewUrl: M }, children: r.type === "video" ? co(r.url) ? rt("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: M, width: (a == null ? void 0 : a.width) ?? 960, height: (a == null ? void 0 : a.height) ?? 1191, children: [e("source", { src: r.url, type: go(r.url) }), "Your browser does not support the video tag."] }) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: mo(r.url), title: r.label || "Product video", width: (a == null ? void 0 : a.width) ?? 960, height: (a == null ? void 0 : a.height) ?? 1191, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }) : e(St, { ...U }) });
    }, k = f ? { onClick: () => f(b), onKeyDown: (g) => {
      (g.key === "Enter" || g.key === " ") && (g.preventDefault(), f(b));
    }, role: "button", tabIndex: 0 } : {};
    return p && r.type === "image" ? e(Bo, { closeButton: typeof p == "object" ? p.closeButton : !1, children: e(w, {}) }, r.url) : e(w, { ...k }, r.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__images__placeholder", width: (a == null ? void 0 : a.width) ?? 960, height: (a == null ? void 0 : a.height) ?? 1191, "aria-hidden": !0 }, "pleaceholder"), [v, c, a, p, l, m == null ? void 0 : m.CarouselMainImage, f]), _ = it(() => c.length > 0 ? c.map((r, b) => {
    var w;
    const k = { title: r.label, src: r.url, alt: v == null ? void 0 : v.replace("{product}", r.label).replace("{key}", String(b + 1)).replace("{total}", String(c.length)), width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, params: o ?? { width: 200 }, loading: "lazy" }, g = r.type === "video" ? It(r.url, (w = r.preview) == null ? void 0 : w.url) : void 0;
    return e(L, { name: "CarouselThumbnail", slotTag: "span", contentTag: "span", slot: m == null ? void 0 : m.CarouselThumbnail, context: { ...l, defaultImageProps: k, mediaType: r.type, previewUrl: g }, children: r.type === "video" ? rt("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${r.label || "Product video"}`, children: [g ? e("img", { src: g, alt: "", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", style: { width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248 }, "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) : e(St, { ...k }) }, r.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__thumbnail__placeholder", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, "aria-hidden": !0 }, "pleaceholder"), [v, c, o, l, m == null ? void 0 : m.CarouselThumbnail]);
  return { mediaItems: c, galleryItems: n, thumbnails: _ };
}, ko = ({ initialData: u = null, scope: t, controls: a = "dots", loop: o = !0, peak: p = !1, gap: m = null, arrows: v = !0, arrowsOnMainImage: f = !1, zoom: l = !1, videos: c = !1, imageParams: n, thumbnailParams: _, children: r, slots: b, ...w }) => {
  const k = ut("PDP.Product.Image.label").label, [g, z] = N(u), [U, M] = N(null), [$, et] = N(!1), [gt, _t] = N(null), V = xt(u);
  E(() => {
    V.current = g;
  }, [g]);
  const T = xt(c);
  T.current = c, E(() => {
    const K = j.on("pdp/data", (B) => {
      if (!B) {
        z(null), M(null), et(!1);
        return;
      }
      if (Go(V.current, B, T.current)) {
        z(B), M(null), et(!1);
        return;
      }
      M(B), et(!1);
    }, { scope: t });
    return () => {
      K == null || K.off();
    };
  }, [t]);
  const F = it(() => Ho(U, c), [U, c]), { ready: J } = $o(F, { enabled: !!U });
  E(() => {
    if (!U || !J) return;
    const K = () => {
      z(U), M(null), et(!1);
    };
    if (Jo()) {
      K();
      return;
    }
    const B = window.requestAnimationFrame(() => et(!0)), S = window.setTimeout(K, Fo + 50);
    return () => {
      window.cancelAnimationFrame(B), window.clearTimeout(S);
    };
  }, [J, U]);
  const { mediaItems: q, galleryItems: i, thumbnails: Z } = to({ data: g, videos: c, imageParams: n, thumbnailParams: _, zoom: l, slots: b, ImagesLabel: k, onZoom: _t }), A = to({ data: U, videos: c, imageParams: n, thumbnailParams: _, zoom: l, slots: b, ImagesLabel: k });
  if (!g) return null;
  const H = ["pdp-product-gallery__stack", w.className].filter(Boolean).join(" "), st = ["pdp-product-gallery__layer", "pdp-product-gallery__layer--pending", $ ? "pdp-product-gallery__layer--entering" : ""].filter(Boolean).join(" ");
  return rt("div", { ...w, className: H, children: [e("div", { className: "pdp-product-gallery__layer", children: e(Gt, { arrows: !!q.length && v, arrowsOnMainImage: f, controls: q.length ? a : void 0, loop: o && !!q.length, peak: !!q.length && p, gap: m, defaultIndex: gt || 0, thumbnails: Z, children: i }) }), U ? e("div", { className: st, "aria-hidden": "true", children: e(Gt, { arrows: !!A.mediaItems.length && v, arrowsOnMainImage: f, controls: A.mediaItems.length ? a : void 0, loop: o && !!A.mediaItems.length, peak: !!A.mediaItems.length && p, gap: m, defaultIndex: 0, thumbnails: A.thumbnails, children: A.galleryItems }) }) : null, gt === null ? null : e(zo, { onClose: () => _t(null), centered: !0, children: e(Gt, { arrows: !!q.length, width: "100%", height: "100%", defaultIndex: gt, loop: o && !!q.length, controls: "dots", isZoomed: !0, children: i }) })] });
};
ko.getInitialData = W;
ko.displayName = "ProductGallery";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Po = ({ initialData: u = null, scope: t, hideSku: a = !1, showVariantSku: o = !1, showVariantName: p = !1, children: m, ...v }) => {
  const [f, l] = N(u);
  return E(() => {
    const c = j.on("pdp/data", l, { scope: t });
    return () => {
      c == null || c.off();
    };
  }, [t]), f ? e(Qo, { ...v, title: e(Pt, { children: f.name }), sku: e(Pt, { children: f.sku }), hideSku: a, variantName: p && f.variantName ? e(Pt, { children: f.variantName }) : void 0, variantSku: o && f.variantSku ? e(Pt, { children: f.variantSku }) : void 0 }) : null;
};
Po.getInitialData = W;
Po.displayName = "ProductHeader";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function oo(u) {
  const t = Array.isArray(u) && u.length === 1 ? u[0] : u;
  if (typeof t == "number") return Number.isFinite(t) ? t : void 0;
  if (typeof t == "string" && t.trim() !== "") {
    const a = Number(t);
    return Number.isFinite(a) ? a : void 0;
  }
}
function Zo(u) {
  const [t] = jt(u, Lo), [a] = jt(u, Mo), o = oo(t == null ? void 0 : t.value), p = oo(a == null ? void 0 : a.value);
  return o === void 0 || p === void 0 || o < 0 || o > 100 || !Number.isSafeInteger(p) || p < 1 ? null : { rating: o / 20, reviewCount: p };
}
const Oo = ({ initialData: u = null, scope: t, showCount: a = !0, ...o }) => {
  const [p, m] = N(u);
  E(() => {
    const f = j.on("pdp/data", m, { scope: t });
    return () => {
      f == null || f.off();
    };
  }, [t]);
  const v = it(() => Zo(p), [p]);
  return v ? e(Uo, { ...o, rating: v.rating, reviewCount: v.reviewCount, showCount: a }) : null;
};
Oo.getInitialData = W;
Oo.displayName = "ProductRating";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(u, t) {
  try {
    if (typeof document < "u") {
      const a = t.styleId;
      if (document.querySelector(`style[data-dropin="${a}"]`)) return;
      const o = document.createElement("style");
      for (const m in t.attributes) o.setAttribute(m, t.attributes[m]);
      o.setAttribute("data-dropin", a), o.appendChild(document.createTextNode(u));
      const p = document.querySelector('style[data-dropin="sdk"]');
      if (p) p.after(o);
      else {
        const m = document.querySelector('link[rel="stylesheet"], style');
        m ? m.before(o) : document.head.append(o);
      }
    }
  } catch (a) {
    console.error("dropin-styles (injectCodeFunction)", a);
  }
})(`.pdp-carousel{--icon-size: 32px;--icon-extra-padding: 8px;--thumb-peak: 32px;--thumbnails-col-width: 18.6%;position:relative;display:flex;flex-direction:var(--flex-carousel);align-items:center;gap:var(--gap);width:var(--width)}.pdp-carousel .dropin-button--tertiary--disabled:hover{color:var(--color-neutral-500)}.pdp-carousel--thumbnailsColumn{justify-content:flex-end;align-items:start}.pdp-carousel--thumbnailsRow{align-items:center}.pdp-carousel--arrows{padding-left:calc(var(--icon-size) + var(--icon-extra-padding));padding-right:calc(var(--icon-size) + var(--icon-extra-padding));width:calc(var(--width) - 2 * var(--icon-size) - 2 * var(--icon-extra-padding))}.pdp-carousel__button{position:absolute;top:50%;transform:translateY(-50%);padding:0}.pdp-carousel__button--prev{left:0}[dir=rtl] .pdp-carousel__button--prev{left:auto;right:0}[dir=rtl] .pdp-carousel__button--next{right:auto;left:0}.pdp-carousel__button__icon--next{transform:rotate(-90deg)}.pdp-carousel__button--next{right:0}.pdp-carousel__button__icon--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--prev{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--next{transform:rotate(90deg)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsColumn .pdp-carousel__button--prev{left:var(--thumbnails-col-width)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--prev,.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--next{top:calc(var(--height) / 2)}.pdp-carousel__button--thumbnailsColumn{margin:auto;padding:0}.pdp-carousel__button--thumbnailsRow{padding:0}.pdp-carousel__button__icon--thumbnailsColumn--prev{transform:rotate(180deg)}.pdp-carousel__button__icon--thumbnailsRow--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--prev,.pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(90deg)}.pdp-carousel__wrapper{--peak: 0px;scroll-padding:var(--peak);width:var(--total-width);height:var(--height);display:flex;flex-wrap:nowrap;gap:var(--gap);-webkit-overflow-scrolling:touch}.pdp-carousel__wrapper--horizontal{overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory}.pdp-carousel__slide{display:grid;grid-gap:var(--gap);grid-auto-columns:1fr;grid-auto-rows:100%;scroll-snap-align:end;scroll-snap-stop:always;flex-shrink:0}.pdp-carousel__slide--horizontal{grid-auto-flow:column;width:calc(100% - var(--peak))}.pdp-carousel__slide--horizontal.pdp-carousel__slide--orphan{width:calc((100% / var(--per-page) * var(--length)) - var(--peak) / var(--per-page) * var(--length) - var(--gap) / var(--per-page) * (var(--per-page) - var(--length)))}.pdp-carousel__slide *{vertical-align:middle;max-width:100%;max-height:100%;width:100%;height:100%}.pdp-carousel__slide img{object-fit:contain;width:100%;height:100%}.pdp-carousel__wrapper--peak{--peak: calc(var(--spacing-medium) + var(--gap))}.pdp-carousel__wrapper--scrollbar{--scroll-foreground: var(--color-neutral-600);--scroll-background: var(--color-neutral-400);scrollbar-color:var(--scroll-foreground) var(--scroll-background);scrollbar-width:thin}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar){scrollbar-width:none}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar)::-webkit-scrollbar{display:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar{width:4px;height:4px}.pdp-carousel__slide--hidden{opacity:0;pointer-events:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-thumb{background:var(--scroll-foreground)}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-track{background:var(--scroll-background)}.pdp-carousel__controls__container--thumbnailsRow{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: calc( ( var(--width) - 2 * var(--icon-size) - 4 * var(--thumbnails-spacing) - var(--thumb-peak) - 2 * var(--thumbnails-box-width) ) / 4 );margin-top:var(--thumbnails-rest);width:var(--width);display:flex}.pdp-carousel__controls__container--thumbnailsColumn{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: 100%;margin-right:var(--thumbnails-rest);width:calc(var(--thumbnails-col-width) - var(--thumbnails-rest))}.pdp-carousel__controls__container--thumbnailsColumn:not(.pdp-carousel__controls__container--no-arrows){height:calc(max(var(--height),4 * var(--thumbnails-spacing)) - 4 * var(--thumbnails-spacing))}.pdp-carousel__controls__container--thumbnailsColumn.pdp-carousel__controls__container--no-arrows{height:var(--height)}.pdp-carousel__controls__wrapper--thumbnailsColumn{max-height:100%;overflow-y:scroll}.pdp-carousel__controls__wrapper--thumbnailsRow{max-width:100%;overflow-x:scroll}.pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:0;margin-right:var(--thumbnails-box-width)}[dir=rtl] .pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:var(--thumbnails-box-width);margin-right:0}.pdp-carousel__controls__wrapper::-webkit-scrollbar{display:none}.pdp-carousel__controls__wrapper{-ms-overflow-style:none;scrollbar-width:none}.pdp-carousel__controls{display:flex;flex-direction:row;gap:var(--spacing-xsmall)}.pdp-carousel__controls--thumbnailsColumn{display:grid;grid-template-columns:repeat(1,1fr);grid-auto-rows:1fr;grid-row-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls--thumbnailsRow{grid-column-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls__button{box-sizing:border-box;border-radius:50%;width:10px;height:10px;padding:0;border:var(--shape-border-width-1) solid var(--color-neutral-600);background:var(--color-neutral-400);cursor:pointer}.pdp-carousel__controls__button:hover{background:var(--color-neutral-500)}.pdp-carousel__controls__button:active,.pdp-carousel__controls__button--active{background:var(--color-neutral-800);border-color:var(--color-neutral-800);box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-50),0 0 0 var(--shape-border-width-3) var(--color-neutral-800)}.pdp-carousel__slide--last{width:100%}.pdp-carousel__thumbnail__container input[type=radio]{opacity:0;position:absolute;width:0;height:0}.pdp-carousel__thumbnail__container .pdp-carousel__thumbnail__span{--bg-color: var(--color-neutral-300);display:inline-block;box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-400);position:relative;cursor:pointer;background-color:var(--bg-color);background-image:var(--background-image);background-repeat:no-repeat;background-size:cover;height:100%;width:100%;overflow:hidden}.pdp-carousel__thumbnail__content{width:inherit;position:absolute;top:-9999px;bottom:-9999px;left:-9999px;right:-9999px;margin:auto;overflow:hidden}.pdp-carousel__thumbnail__span:hover{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-500);outline:none}.pdp-carousel__controls__wrapper--thumbnailsRow .pdp-carousel__thumbnail__container{min-width:100px}.pdp-carousel__thumbnail__container input[type=radio]:not(:checked):active~.pdp-carousel-thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-500);outline:none}.pdp-carousel__thumbnail__container input[type=radio]:checked~.pdp-carousel__thumbnail__span,.pdp-carousel__thumbnail--selected{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-800)}.pdp-carousel__thumbnail__container input[type=radio]:checked:active~.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-600)}.pdp-carousel__thumbnail__container input[type=radio]:focus-visible+.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-900),0 0 0 6px var(--color-neutral-400)}.pdp-carousel__thumbnail__span img{object-fit:cover;width:100%;height:100%}.pdp-product-gallery__video,.pdp-product-gallery__video-iframe{width:100%;height:100%;object-fit:contain}.pdp-product-gallery__video-iframe{border:none}.pdp-product-gallery__video-thumbnail{position:relative;display:inline-block;width:100%;height:100%}.pdp-product-gallery__video-thumbnail-placeholder{display:block;background-color:var(--color-neutral-300)}.pdp-product-gallery__video-icon{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:40px;height:40px;background-color:#0009;border-radius:50%;color:var(--color-neutral-50);font-size:16px;pointer-events:none;transition:background-color .2s ease}.pdp-product-gallery__video-thumbnail:hover .pdp-product-gallery__video-icon,.pdp-product-gallery__video-thumbnail:focus-visible .pdp-product-gallery__video-icon{background-color:#000c}.pdp-product-gallery__video-thumbnail img{width:100%;height:100%;object-fit:cover}.pdp-product{display:grid;grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);margin:0 var(--grid-1-margins)}.pdp-product__gallery-column{display:none}.pdp-product__content-column{grid-column:1 / span 4;color:var(--color-neutral-800)}.pdp-product__header{display:grid;grid-auto-rows:max-content;margin-bottom:var(--spacing-medium)}.pdp-product__breadcrumbs{grid-column:1 / -1;padding:var(--spacing-medium) 0 var(--spacing-xxbig)}.pdp-product__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-product__sku{font:var(--type-body-1-default-font);max-width:600px}.pdp-product__prices{display:flex;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-product__out-of-stock__text{font:var(--type-headline-2-strong-font)}.pdp-product__options{grid-column:1 / span 4}.pdp-product__price,.pdp-product__price-special{font:var(--type-headline-2-strong-font)}.pdp-product__price,.pdp-product__sku,.pdp-product__price-special,.pdp-product__out-of-stock__text{letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-product__price--grey{color:var(--color-neutral-700)}.pdp-product__actions,.pdp-product__actions--out-of-stock{display:grid;grid-auto-flow:row;gap:var(--grid-1-gutters);grid-auto-rows:max-content;margin-bottom:var(--spacing-xxbig);margin-top:var(--spacing-big)}.pdp-product__short_description,.pdp-product__attributes{font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-bottom:var(--spacing-small)}.pdp-product__description,.pdp-product__attributes li{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.pdp-product__attributes{margin-top:var(--spacing-xsmall)}.pdp-product__short_description p,.pdp-product__description p,.pdp-product__attributes li p{margin:0}.pdp-product__short_description figure,.pdp-product__description figure{margin:0}.pdp-product__short_description img,.pdp-product__description img{max-width:100%}.pdp-product__images--carousel{max-height:60vh}.pdp-product__images--carousel--thumbnails{max-height:90vh}.pdp-product__images__placeholder{background-color:var(--color-neutral-200)}.pdp-product__buttons{display:grid;grid-auto-rows:max-content;grid-gap:var(--grid-1-gutters)}.pdp-product__buttons a{text-align:center}.pdp-product__buttons a:hover{text-decoration:none}.pdp-product__overlay .pdp-overlay__content{width:100%;height:100%}.pdp-product__overlay__carousel{width:100%;height:100%;box-sizing:border-box}.pdp-product__overlay__carousel img{width:100%;height:100%;object-fit:contain}.pdp-carousel__controls__container--thumbnailsRow img,.pdp-carousel__controls__container--thumbnailsColumn img{object-fit:cover}.pdp-product__quantity,.pdp-product__buttons{grid-column:1 / span 4}@media only screen and (min-width: 1024px){.pdp-product__breadcrumbs{grid-column:2 / -2}.pdp-product{grid-template-columns:repeat(var(--grid-3-columns),1fr);grid-column-gap:var(--grid-3-gutters);margin:0 var(--grid-3-margins);position:relative}.pdp-product__column-container{position:relative;display:flex;flex-direction:column}.pdp-product__column-body{position:sticky;bottom:30%;align-self:flex-end}.pdp-product__gallery-column{display:block;grid-column:2 / span 6}.pdp-product__content-column{grid-column:8 / span 4;padding-top:var(--spacing-medium)}.pdp-product__images--carousel{display:none}.pdp-product__header{margin-bottom:var(--spacing-small)}.pdp-product__actions{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-xxbig)}.pdp-product__quantity{grid-column:1 / span 2;width:fit-content}.pdp-product__actions--out-of-stock{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-small)}.pdp-product__buttons{grid-column:1 / span 4}.pdp-product__out-of-stock__text{grid-column:1 / span 2}.pdp-product__gallery-content,.pdp-product__content{grid-column:2 / span 6}}.pdp-gallery-grid{display:grid;grid-gap:var(--gap);grid-template-columns:repeat(1,1fr);grid-auto-rows:max-content}.pdp-gallery-grid__item>*{height:100%;max-width:100%;min-width:100%;vertical-align:middle;width:100%;object-fit:contain}.pdp-gallery-grid__item:only-child{grid-column:1 / span 2}.pdp-gallery-grid__item:first-child:nth-last-child(2){grid-column:1 / span 2;grid-row:1}.pdp-gallery-grid__item:nth-child(2):last-child{grid-column:1 / 3;grid-row:2}@media only screen and (min-width: 1024px){.pdp-gallery-grid{grid-template-columns:repeat(2,1fr)}}.pdp-price-range .dropin-price{letter-spacing:var(--type-headline-2-strong-letter-spacing);font:var(--type-headline-2-strong-font)}.pdp-price-range__label{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-left:5px;margin-right:5px}.pdp-overlay{position:fixed;top:0;left:0;z-index:1000;right:0;bottom:0;background-color:var(--color-neutral-50);display:flex;padding:var(--spacing-medium)}.pdp-overlay--centered{align-items:center;justify-content:center}.pdp-overlay__content{display:flex;height:100%;width:100%}.pdp-overlay__close-button{position:absolute;top:var(--spacing-medium);right:var(--spacing-medium);z-index:1001}.pdp-swatches{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-swatches__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-xsmall)}.pdp-swatches__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800)}.pdp-swatches__options{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall)}.pdp-swatches__options--checkboxes{flex-direction:column;align-items:flex-start;gap:var(--spacing-small)}.pdp-swatches__options--bundle{flex-direction:column;align-items:flex-start}.pdp-swatches__bundle-option{display:flex;flex-direction:column;align-items:flex-start;gap:var(--spacing-xsmall);width:100%}.pdp-swatches__bundle-option__quantity{align-self:flex-start;width:fit-content;max-width:100%}.pdp-zoom{cursor:zoom-in;overflow:hidden;margin:0;position:relative}.pdp-zoom img{height:100%;max-width:100%;min-width:100%;object-fit:contain;position:relative;transition:transform .2s ease-out;transform:var(--transform);vertical-align:middle;width:100%;will-change:transform;backface-visibility:hidden;transform-style:preserve-3d}.pdp-zoom .pdp-zoom__close-button{background-color:var(--color-neutral-50);border-radius:50%;position:absolute;right:var(--spacing-small);top:var(--spacing-small);width:10px;height:10px}.pdp-zoom.pdp-zoom--zoomed{cursor:zoom-out}.pdp-zoom.pdp-zoom--no-effects{cursor:default}@media only screen and (max-width: 768px){.pdp-zoom img{display:block;width:100%;height:100%;transition:transform .2s ease-out;transform:var(--transform);will-change:transform;backface-visibility:hidden}}.pdp-header{display:grid;grid-auto-rows:max-content}.pdp-header__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-header__sku,.pdp-header__variant{font:var(--type-body-1-default-font);max-width:600px}.pdp-header__variant-separator{margin-inline:.25em}.pdp-header__variant-sku{font:var(--type-body-1-default-font)}.pdp-price{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-price__amount,.pdp-price__amount-special{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-price__amount--grey{color:var(--color-neutral-700)}.pdp-price__tiers{flex:0 0 100%}.pdp-price-tiers{display:flex;flex-direction:column;gap:8px;margin-top:8px}.pdp-price-tiers__tier{font:var(--type-body-2-font);color:var(--color-text-primary);line-height:1.4}.pdp-price-tiers__text{display:inline}.pdp-price-tiers__price{font-weight:600;color:var(--color-text-primary)}.pdp-price-tiers__savings{font-weight:600;color:var(--color-success)}.pdp-gift-card-options{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-gift-card-options__grid{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-gift-card-options__row{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-small)}.pdp-product__gift-card-options-container{grid-column:1 / -1}.pdp-gift-card-options__option-field{min-width:0;box-sizing:border-box}.pdp-gift-card-options__option-field--full-width{grid-column:1 / -1}.pdp-gift-card-options__label{font-weight:700;margin-bottom:var(--spacing-xsmall)}.pdp-downloadable-options{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-downloadable-options__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-small)}.pdp-downloadable-options__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800);margin-bottom:var(--spacing-xxsmall)}.pdp-downloadable-options__list{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--spacing-small)}.pdp-downloadable-options__item{position:relative;min-width:0;display:flex;flex-direction:row;align-items:stretch}.pdp-downloadable-options__item--disabled{cursor:not-allowed;opacity:.6}.pdp-downloadable-options__item--disabled .pdp-downloadable-options__clickable{cursor:not-allowed}.pdp-downloadable-options__item--disabled:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample{cursor:default}.pdp-downloadable-options__item--sample:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample .pdp-downloadable-options__clickable{cursor:default;pointer-events:none}.pdp-downloadable-options__clickable{padding:var(--spacing-xsmall);outline:none;border-radius:var(--shape-border-radius-2) 0 0 var(--shape-border-radius-2);border:2px solid var(--color-neutral-300);background-color:var(--color-neutral-50);font:inherit;color:inherit;text-align:left;width:100%;cursor:pointer;display:flex;flex-direction:column;flex:1;transition:all .15s ease}.pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-neutral-500);background-color:var(--color-neutral-100)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable{border-color:var(--color-brand-500);background-color:var(--color-brand-50)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-brand-600);background-color:var(--color-brand-100)}.pdp-downloadable-options__clickable:focus-visible{outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__item:has(.pdp-downloadable-options__clickable:focus-visible){outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__content{display:flex;flex-direction:column;gap:var(--spacing-xxsmall)}.pdp-downloadable-options__header{width:100%;display:flex;justify-content:space-between;align-items:baseline;gap:var(--spacing-small)}.pdp-downloadable-options__title{font:var(--type-body-2-font);color:var(--color-neutral-900);line-height:1.4;flex:1;min-width:0}.pdp-downloadable-options__sample-button{padding:var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);background-color:var(--color-neutral-50);border:2px solid var(--color-neutral-300);border-left:none;border-radius:0 var(--shape-border-radius-2) var(--shape-border-radius-2) 0;cursor:pointer;flex-shrink:0;white-space:nowrap;text-decoration:none;display:flex;align-items:center}.pdp-downloadable-options__price{font:var(--type-body-2-strong-font);color:var(--color-neutral-900);white-space:nowrap;flex-shrink:0}.pdp-downloadable-options__sample{display:inline-block;padding:0 var(--spacing-xsmall) var(--spacing-xsmall) var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);text-decoration:underline;text-underline-offset:2px;transition:color .15s ease;cursor:pointer}.pdp-downloadable-options__sample:hover{color:var(--color-brand-700);text-decoration-thickness:2px}.pdp-customizable-options{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-customizable-options__group{border:0;margin:0;padding:0;min-width:0}.pdp-customizable-options__group>legend{padding:0}.pdp-product__customizable-options-container{grid-column:1 / -1}.pdp-customizable-options__value-list{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-customizable-options__value-list .dropin-radio-button__label:before{margin-right:var(--spacing-xsmall)}.pdp-customizable-options__value-label{display:inline-flex;align-items:baseline;gap:var(--spacing-xxsmall)}.pdp-customizable-options__value-price{color:var(--color-neutral-700)}.pdp-customizable-options .pdp-customizable-options__shopper-input{min-width:0}.pdp-customizable-options .pdp-customizable-options__unsupported{color:var(--color-neutral-700);font:var(--type-body-2-default-font)}
.pdp-attributes__title{margin:0;font:inherit;font-weight:inherit}
.pdp-product-gallery__stack{position:relative}.pdp-product-gallery__layer{transition:opacity .18s ease-out}.pdp-product-gallery__layer--pending{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;pointer-events:none}.pdp-product-gallery__layer--pending.pdp-product-gallery__layer--entering{opacity:1}@media (prefers-reduced-motion: reduce){.pdp-product-gallery__layer{transition:none}}`, { styleId: "PDP" });
export {
  wo as ProductAttributes,
  Do as ProductCustomizableOptions,
  yo as ProductDescription,
  ho as ProductDetails,
  Io as ProductDownloadableOptions,
  ko as ProductGallery,
  xo as ProductGiftCardOptions,
  Po as ProductHeader,
  _o as ProductOptions,
  vo as ProductPrice,
  bo as ProductQuantity,
  Oo as ProductRating,
  fo as ProductShortDescription
};
//# sourceMappingURL=containers.js.map
