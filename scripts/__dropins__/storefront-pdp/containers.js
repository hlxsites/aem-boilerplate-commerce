/*! Copyright 2026 Adobe
All Rights Reserved. */
import { useState as C, useEffect as j, useCallback as it, useRef as ft, useMemo as at, jsxs as nt, jsx as e, Fragment as ht } from "@dropins/tools/preact-bundle.js";
import { Slot as B, toLanguageTag as vt, classes as ut } from "@dropins/tools/lib.js";
import { Incrementer as Ht, Button as qt, Icon as Nt, Breadcrumbs as St, Image as yt, StarRating as Co } from "@dropins/tools/components.js";
import { i as Ft, t as Gt, c as Ao, b as wt, S as Jt, G as Kt, D as Yt, C as Zt, P as No, a as So, d as Ut, O as Uo, Z as zo, H as Bo } from "./chunks/components.js";
import "@dropins/tools/preact.js";
import { config as pt, g as Xt, c as Vo, d as jo, i as _t, m as Bt, e as zt, fetchProductData as xt, b as Wt, a as to, s as kt, r as oo, t as To, p as Ro, getProductConfigurationValues as It, getFetchedProductData as G, setProductConfigurationValues as tt, setProductConfigurationValid as Vt, R as Qo, f as Lo } from "./api.js";
import { events as V } from "@dropins/tools/event-bus.js";
import { p as rt, u as jt, g as Dt, a as Mt } from "./chunks/useProductData.js";
import { g as gt, i as eo, a as ao, b as no } from "./chunks/videoUtils.js";
import { useText as st } from "@dropins/tools/i18n.js";
import "./fragments.js";
import "@dropins/tools/fetch-graphql.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function qo(s, t) {
  const n = !!(t && Object.keys(t).length > 0);
  return (s ?? []).map((o) => {
    var i, g, v, f, a, u, d;
    if (o.type === "image") return { type: "image", node: e(yt, { title: o.label, alt: o.label, src: o.url, width: ((i = t == null ? void 0 : t.imageParams) == null ? void 0 : i.width) ?? 960, height: ((g = t == null ? void 0 : t.imageParams) == null ? void 0 : g.height) ?? 1191, params: (t == null ? void 0 : t.imageParams) ?? { width: 960 } }, o.url), ...n && { thumbnail: e(yt, { title: o.label, alt: o.label, src: o.url, width: ((v = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : v.width) ?? 200, height: ((f = t == null ? void 0 : t.thumbnailParams) == null ? void 0 : f.height) ?? 248, params: (t == null ? void 0 : t.thumbnailParams) ?? { width: 200 } }, o.url) } };
    const _ = gt(o.url, (a = o.preview) == null ? void 0 : a.url), l = ((u = t == null ? void 0 : t.imageParams) == null ? void 0 : u.width) ?? 960, b = ((d = t == null ? void 0 : t.imageParams) == null ? void 0 : d.height) ?? 1191, w = o.title || "Product video";
    return { type: "video", node: eo(o.url) ? nt("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: _, width: l, height: b, children: [e("source", { src: o.url, type: ao(o.url) }), "Your browser does not support the video tag."] }, o.url) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: no(o.url), title: w, width: l, height: b, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }), ...n && { thumbnail: nt("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${w}`, children: [_ ? e("img", { src: _, alt: "", loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) } };
  });
}
const lo = ({ sku: s, hideSku: t, hideQuantity: n, hideShortDescription: o, hideDescription: i, hideAttributes: g, hideURLParams: v, hideSelectedOptionValue: f, slots: a, children: u, initialData: d, carousel: _, optionsConfig: l, useACDL: b, onAddToCart: w, zoomType: P, closeButton: c = !0, disableDropdownPreselection: A, ...O }) => {
  var N, ct;
  const K = st("PDP.Product.AddToCart.label").label, dt = st("PDP.Product.Incrementer.label").label, U = st("PDP.Product.Details.label").label, q = st("PDP.Swatches.ChooseOption.label").label, [T, R] = C(pt.getConfig().defaultLocale || "en-US"), [lt, Y] = C(), [r = null, Z] = C(d), [y, M] = C(() => {
    const m = Xt(1), h = { sku: s, quantity: m };
    if (r != null && r.optionUIDs && (h.optionsUIDs = r.optionUIDs), r != null && r.isBundle && r != null && r.options) {
      const p = Vo(r.options, r.optionUIDs ?? []);
      h.bundleOptionQuantities = p, h.enteredOptions = jo(p);
    }
    return h;
  }), [ot, H] = C(() => {
    var m;
    return (m = r == null ? void 0 : r.options) != null && m.length ? _t(r.options, r.optionUIDs, r.isBundle) : !0;
  }), D = { data: r, values: y, valid: ot };
  function F(m) {
    return m == null ? void 0 : m.some((h) => (h == null ? void 0 : h.typename) === "ProductViewOptionValueProduct");
  }
  j(() => {
    const m = V.on("pdp/data", (p) => {
      p && (Z(p), M((I) => {
        const x = { ...I, sku: p.sku, enteredOptions: I.sku === p.sku ? I.enteredOptions : void 0, optionsUIDs: rt(p, I.optionsUIDs, p.optionUIDs) };
        if (p.isBundle && p.options) {
          const k = Bt(I.sku === p.sku ? I.bundleOptionQuantities : void 0, p.options, p.optionUIDs ?? []);
          x.bundleOptionQuantities = k, x.enteredOptions = zt(x.enteredOptions, I.sku === p.sku ? I.bundleOptionQuantities : void 0, k);
        } else I.sku !== p.sku && (x.bundleOptionQuantities = void 0);
        return x;
      }));
    }), h = V.on("pdp/setValues", (p) => {
      M((I) => ({ ...I, ...p }));
    });
    return () => {
      h == null || h.off(), m == null || m.off();
    };
  }, []), j(() => {
    const m = V.on("locale", (h) => {
      h !== T && (R(h), xt(s, { preselectFirstOption: !A, anchors: l == null ? void 0 : l.anchorOptions }).then(Z));
    });
    return () => {
      m == null || m.off();
    };
  }, [A, T, l == null ? void 0 : l.anchorOptions, s]), j(() => {
    b && d && Object.keys(d).length > 0 && Wt(d);
  }, [d]);
  const bt = it((m) => {
    M((h) => ({ ...h, ...m }));
  }, []), fo = it((m, h) => {
    var p;
    const I = (p = r == null ? void 0 : r.options) == null ? void 0 : p.flatMap((x) => x.items).find((x) => x.id === m);
    I != null && I.canEditQuantity && M((x) => {
      const k = { ...x.bundleOptionQuantities ?? {}, [m]: h };
      return { ...x, bundleOptionQuantities: k, enteredOptions: zt(x.enteredOptions, x.bundleOptionQuantities, k) };
    });
  }, [r == null ? void 0 : r.options]);
  j(() => {
    V.emit("pdp/values", y);
  }, [JSON.stringify(y)]);
  const Tt = ft(r);
  Tt.current = r;
  const yo = it(async (m) => {
    var h;
    const p = Tt.current, I = Object.fromEntries(Object.entries(m).filter(([, S]) => S.label !== q)), x = to(I, p == null ? void 0 : p.options);
    !v && p != null && p.options && !F(p.options) && kt({ optionsUIDs: x.join(",") }), M((S) => ({ ...S, optionsUIDs: rt(p, S.optionsUIDs, x) }));
    const k = await xt(s, { anchors: l == null ? void 0 : l.anchorOptions, isBundle: p == null ? void 0 : p.isBundle, optionsUIDs: x, preselectFirstOption: !A });
    if (Z(k), k != null && k.isBundle && k.options) {
      const S = k.optionUIDs ?? x;
      M((Q) => {
        const z = Bt(Q.bundleOptionQuantities, k.options, S);
        return { ...Q, optionsUIDs: rt(k, Q.optionsUIDs, S), bundleOptionQuantities: z, enteredOptions: zt(Q.enteredOptions, Q.bundleOptionQuantities, z) };
      });
    }
    H(_t(k == null ? void 0 : k.options, (k == null ? void 0 : k.optionUIDs) ?? x, k == null ? void 0 : k.isBundle)), (h = l == null ? void 0 : l.anchorOptions) != null && h.length && wo(k, x);
  }, [s]), wo = it((m, h) => {
    const p = (m == null ? void 0 : m.optionUIDs) ?? [];
    h.every((I) => p.includes(I)) || (Y(m == null ? void 0 : m.options), M((I) => ({ ...I, optionsUIDs: rt(r, I.optionsUIDs, p) })), H(_t(m == null ? void 0 : m.options, p, m == null ? void 0 : m.isBundle)));
  }, [s]), Rt = it((m) => {
    Object.keys(m).length !== 0 && H(!1);
  }, []), Ot = at(() => {
    var m;
    return (m = r == null ? void 0 : r.attributes) == null ? void 0 : m.map(({ label: h, value: p, id: I }, x) => {
      if (I === "ac_giftcard" || I === "ac_customizable_options") return "";
      const k = Ft(p) ? Gt(p, T) : p.toString();
      return nt("li", { children: [h, ": ", e("span", { dangerouslySetInnerHTML: { __html: k } })] }, x);
    });
  }, [r == null ? void 0 : r.attributes, T]), xo = !n && r != null && r.inStock ? e(B, { name: "Quantity", slot: a == null ? void 0 : a.Quantity, context: { ...D }, children: e(Ht, { name: "quantity", defaultValue: y.quantity.toString(), value: y.quantity.toString(), min: 1, "aria-label": dt, className: "pdp-product__quantity", onValue: (m) => {
    const h = Number(m);
    bt({ quantity: h }), !v && r != null && r.options && (F(r.options) || kt({ quantity: h }));
  } }, "quantity") }) : void 0, ko = () => {
    if (r != null && r.options) return e(B, { name: "Options", slot: a == null ? void 0 : a.Options, context: { ...D }, children: e(Jt, { selectedUIDs: y.optionsUIDs, options: r.options, defaultOptions: y.optionsUIDs, selectionsToUpdate: lt, hideSelectedValue: f, disablePreselections: A, onValues: yo, onErrors: Rt, bundleOptionQuantities: y.bundleOptionQuantities, onBundleOptionQuantityChange: fo }) });
  }, Io = () => {
    if (r != null && r.attributes) {
      const m = r.attributes.filter((h) => h.id === "ac_giftcard");
      if (m.length > 0) {
        const h = m.map((p, I) => {
          var x;
          try {
            const k = JSON.parse(p.value), S = y.enteredOptions || [], Q = ((x = k.options) == null ? void 0 : x.map((z) => {
              const E = S.find((L) => L.uid === z.uid);
              return { id: z.uid, value: (E == null ? void 0 : E.value) || "" };
            })) || [];
            return e(Kt, { options: k.options || [], optionValues: Q, onOptionChange: (z, E) => {
              var L;
              const X = y.enteredOptions || [], et = X.findIndex((J) => J.uid === z);
              let W;
              if (et !== -1 ? W = X.map((J) => J.uid === z ? { ...J, value: E } : J) : W = [...X, { uid: z, value: E }], bt({ enteredOptions: W }), r) {
                const J = { ...r }, Ct = ((L = J.attributes) == null ? void 0 : L.map((mt) => {
                  var Qt;
                  if (mt.id === "ac_giftcard") try {
                    const Lt = JSON.parse(mt.value), Oo = ((Qt = Lt.options) == null ? void 0 : Qt.map((At) => At.uid === z ? { ...At, value: E } : At)) || [];
                    return { ...mt, value: JSON.stringify({ ...Lt, options: Oo }) };
                  } catch {
                    return mt;
                  }
                  return mt;
                })) || [];
                J.attributes = Ct, Z(J);
              }
            }, onValidationChange: (z) => {
              z || Rt({ giftCard: "Invalid gift card data" }), H(z);
            }, className: "pdp-product__gift-card-options" }, `giftcard-${I}`);
          } catch (k) {
            return console.warn("Invalid gift card data format:", k), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__gift-card-options-container", children: h }) : void 0;
      }
    }
  }, Do = () => {
    if (r != null && r.attributes) {
      const m = r.attributes.filter((h) => {
        var p;
        return h.id === "ac_downloadable" && ((p = h.roles) == null ? void 0 : p.includes("visible_in_pdp"));
      });
      if (m.length > 0) {
        const h = m.map((p, I) => {
          var x, k;
          try {
            const S = typeof p.value == "string" ? JSON.parse(p.value) : p.value;
            return e(Yt, { label: p.label, value: S, onLinkChange: (Q, z) => {
              M((E) => {
                const L = E.optionsUIDs || [], X = z ? L.includes(Q) ? L : [...L, Q] : L.filter((et) => et !== Q);
                return { ...E, optionsUIDs: X };
              });
            }, currency: (k = (x = r.prices) == null ? void 0 : x.final) == null ? void 0 : k.currency, className: "pdp-product__downloadable-options" }, `downloadable-${I}`);
          } catch (S) {
            return console.warn("Invalid downloadable data format:", S), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__downloadable-options-container", children: h }) : void 0;
      }
    }
  }, Po = () => {
    if (r != null && r.attributes) {
      const m = r.attributes.filter((h) => h.id === "ac_customizable_options");
      if (m.length > 0) {
        const h = m.map((p, I) => {
          var x, k, S, Q;
          try {
            const z = typeof p.value == "string" ? JSON.parse(p.value) : p.value, E = Ro(z);
            return !((x = E.selectable) != null && x.length) && !((k = E.shopperInput) != null && k.length) ? null : e(Zt, { options: E.selectable, selectedUIDs: y.optionsUIDs || [], currency: (Q = (S = r.prices) == null ? void 0 : S.final) == null ? void 0 : Q.currency, shopperInput: E.shopperInput, enteredOptions: y.enteredOptions, onEnteredValueChange: (L, X) => {
              M((et) => ({ ...et, enteredOptions: [...(et.enteredOptions || []).filter((W) => W.uid !== L), ...X === "" ? [] : [{ uid: L, value: X }]] }));
            }, onValueToggle: (L, X) => {
              M((et) => {
                const W = et.optionsUIDs || [], J = X ? W.includes(L) ? W : [...W, L] : W.filter((Ct) => Ct !== L);
                return { ...et, optionsUIDs: J };
              });
            }, className: "pdp-product__customizable-options" }, `customizable-options-${I}`);
          } catch (z) {
            return console.warn("Invalid customizable options data format:", z), null;
          }
        }).filter((p) => p !== null);
        return h.length > 0 ? e("div", { className: "pdp-product__customizable-options-container", children: h }) : void 0;
      }
    }
  }, $ = oo(r, y.bundleOptionQuantities, y.optionsUIDs);
  return e("div", { ...O, children: e(Ao, { title: e(B, { name: "Title", slot: a == null ? void 0 : a.Title, context: { ...D }, children: r == null ? void 0 : r.name }), sku: t ? void 0 : e(B, { name: "SKU", slot: a == null ? void 0 : a.SKU, context: { ...D }, children: r == null ? void 0 : r.sku }), options: ko(), giftCardOptions: Io(), downloadableOptions: Do(), customizableOptions: Po(), breadcrumbs: (a == null ? void 0 : a.Breadcrumbs) && e(B, { name: "Breadcrumbs", slot: a == null ? void 0 : a.Breadcrumbs, context: { ...D, setSeparator(m) {
    this._registerMethod((...h) => {
      const p = m(...h), I = p && e(Nt, { source: p });
      this._setProps((x) => ({ ...x, separator: I, children: [e(St, { separator: I, categories: x.categories })] }));
    });
  }, appendLink(m) {
    this._registerMethod((...h) => {
      const { text: p, ...I } = m(...h), x = e("a", { ...I, children: p });
      this._setProps((k) => {
        const S = [...k.categories || [], x];
        return { ...k, categories: S, children: [e(St, { separator: k.separator, categories: S })] };
      });
    });
  }, appendHTMLElement(m) {
    this._registerMethod((...h) => {
      const p = m(...h), I = this._htmlElementToVNode(p);
      this._setProps((x) => {
        const k = [...x.categories || [], I];
        return { ...x, categories: k, children: [e(St, { separator: x.separator, categories: k })] };
      });
    });
  } } }), quantity: xo, actions: e(B, { name: "Actions", slot: a == null ? void 0 : a.Actions, context: { ...D, appendButton(m) {
    this._registerMethod((...h) => {
      const p = m(...h);
      if (!p) return;
      const { text: I, icon: x, ...k } = p, S = e(qt, { type: "button", ...k, icon: x && e(Nt, { source: x }), children: I });
      this._setProps((Q) => ({ children: [...Q.children || [], S] }));
    });
  } }, children: !(a != null && a.Actions) && e(qt, { size: "medium", type: "submit", icon: e(Nt, { source: "Cart" }), disabled: !(r != null && r.inStock) || !ot, "aria-label": K, onClick: () => w == null ? void 0 : w(y), children: K }) }), shortDescription: o ? void 0 : e(B, { name: "ShortDescription", slot: a == null ? void 0 : a.ShortDescription, context: { ...D }, children: e("div", { dangerouslySetInnerHTML: { __html: (r == null ? void 0 : r.shortDescription) ?? "" } }) }), description: i ? void 0 : e(B, { name: "Description", slot: a == null ? void 0 : a.Description, context: { ...D }, children: e("div", { dangerouslySetInnerHTML: { __html: (r == null ? void 0 : r.description) ?? "" } }) }), media: qo(r == null ? void 0 : r.gallery, _), specialPrice: $ != null && $.visible ? e(B, { name: "SpecialPrice", slot: a == null ? void 0 : a.SpecialPrice, context: { ...D }, children: e(wt, { ...$ == null ? void 0 : $.final, locale: vt(T) }) }) : void 0, price: $ != null && $.visible && $ != null && $.regular && ((N = $ == null ? void 0 : $.final) == null ? void 0 : N.amount) !== ((ct = $ == null ? void 0 : $.regular) == null ? void 0 : ct.amount) ? e(B, { name: "RegularPrice", slot: a == null ? void 0 : a.RegularPrice, context: { ...D }, children: e(wt, { ...$ == null ? void 0 : $.regular, locale: vt(T) }) }) : void 0, zoomType: P, closeButton: c, carouselConfig: { ..._ }, outOfStock: !(r != null && r.inStock), attributes: g ? void 0 : e(B, { name: "Attributes", slot: a == null ? void 0 : a.Attributes, context: { ...D }, children: Ot != null && Ot.length ? nt(ht, { children: [U, e("ul", { children: Ot })] }) : null }), galleryContent: (a == null ? void 0 : a.GalleryContent) && e(B, { name: "GalleryContent", slot: a.GalleryContent, context: { ...D } }), infoContent: (a == null ? void 0 : a.InfoContent) && e(B, { name: "InfoContent", slot: a.InfoContent, context: { ...D } }), productContent: (a == null ? void 0 : a.Content) && e(B, { name: "Content", slot: a.Content, context: { ...D } }) }) });
};
lo.getInitialData = async function({ sku: s, disableDropdownPreselection: t = !1, optionsConfig: n }) {
  var o, i;
  const g = (i = (o = pt.getConfig().models) == null ? void 0 : o.ProductDetails) == null ? void 0 : i.initialData;
  return g ? To(g) : xt(s, { preselectFirstOption: !t, anchors: n == null ? void 0 : n.anchorOptions });
};
lo.displayName = "ProductDetails";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const io = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  var i, g;
  const { globalLocale: v = "en-US" } = pt.getConfig(), [f, a] = C(s), [u, d] = C(() => It({ scope: t })), [_, l] = C(v);
  j(() => {
    a(s);
  }, [s]), j(() => {
    d(It({ scope: t }));
    const A = V.on("pdp/data", a, { scope: t }), O = V.on("pdp/values", d, { scope: t }), N = V.on("locale", l);
    return () => {
      A == null || A.off(), O == null || O.off(), N == null || N.off();
    };
  }, [t]);
  const b = !(u != null && u.sku) || !(f != null && f.sku) || u.sku.toLowerCase() === f.sku.toLowerCase(), w = b ? u == null ? void 0 : u.bundleOptionQuantities : void 0, P = b ? u == null ? void 0 : u.optionsUIDs : void 0, c = oo(f, w, P);
  return !f || !c ? null : e(No, { ...o, specialPrice: c != null && c.visible ? e(wt, { ...c == null ? void 0 : c.final, locale: vt(_) }) : void 0, price: c != null && c.visible && c != null && c.regular && (c == null ? void 0 : c.final.amount) !== (c == null ? void 0 : c.regular.amount) ? e(wt, { ...c == null ? void 0 : c.regular, locale: vt(_) }) : void 0, tiers: c != null && c.visible && ((i = c == null ? void 0 : c.tiers) == null ? void 0 : i.length) > 0 ? e(So, { tiers: c.tiers, locale: vt(_), regularPrice: (g = c.regular) == null ? void 0 : g.amount }) : void 0 });
};
io.getInitialData = G;
io.displayName = "ProductPrice";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ro = ({ initialData: s = { data: null, optionsUIDs: [] }, scope: t, hideSelectedValue: n = !1, transformer: o, slots: i, onValues: g, onErrors: v, children: f, ...a }) => {
  var u;
  const [d, _] = C(s.data), [l, b] = C(s.optionsUIDs), [w, P] = C({}), [c, A] = C(), O = st("PDP.Swatches.ChooseOption.label").label, N = at(() => {
    if (d != null && d.options) {
      if (!o) return d.options;
      try {
        return o(d.options) ?? d.options;
      } catch (U) {
        return console.error("ProductOptions: transformer threw an error, using original options", U), d.options;
      }
    }
  }, [d == null ? void 0 : d.options, o]);
  j(() => {
    const U = V.on("pdp/data", _, { scope: t }), q = V.on("pdp/values", ({ optionsUIDs: T, bundleOptionQuantities: R }) => {
      T && b(T), R && P(R);
    }, { scope: t });
    return () => {
      U == null || U.off(), q == null || q.off();
    };
  }, []);
  const ct = it(async (U) => {
    var q;
    if (!(d != null && d.sku)) return;
    const { persistURLParams: T, anchors: R, acdl: lt } = pt.getConfig() ?? {}, Y = Object.fromEntries(Object.entries(U).filter(([, D]) => D.label !== O)), r = to(Y, N);
    T && !(d != null && d.isBundle) && kt({ optionsUIDs: r.join(",") });
    const Z = ((q = It({ scope: t })) == null ? void 0 : q.optionsUIDs) ?? [];
    Z.join("|") !== (rt(d, Z, r) ?? []).join("|") && !(d != null && d.isBundle) && tt((D) => ({ ...D, optionsUIDs: rt(d, D.optionsUIDs, r) }), { scope: t }), g == null || g(r);
    const y = await xt(d.sku, { optionsUIDs: r ?? [], isBundle: d == null ? void 0 : d.isBundle, anchors: R });
    V.emit("pdp/data", y, { scope: t });
    const M = (D) => {
      !(d != null && d.isBundle) || !(y != null && y.options) || tt((F) => {
        const bt = Bt(F.bundleOptionQuantities, y.options, D);
        return { ...F, optionsUIDs: rt(d, F.optionsUIDs, D), bundleOptionQuantities: bt };
      }, { scope: t });
    };
    let ot = (y == null ? void 0 : y.optionUIDs) ?? r, H = _t(y == null ? void 0 : y.options, ot, y == null ? void 0 : y.isBundle);
    if (R != null && R.length) {
      const D = (y == null ? void 0 : y.optionUIDs) ?? [];
      r.every((F) => D.includes(F)) || (A(y == null ? void 0 : y.options), ot = D, d != null && d.isBundle || tt((F) => ({ ...F, optionsUIDs: rt(d, F.optionsUIDs, D) }), { scope: t }), H = _t(y == null ? void 0 : y.options, D, y == null ? void 0 : y.isBundle));
    }
    Z.join("|") !== ot.join("|") && M(ot), Vt(() => H, { scope: t }), lt && y && (y == null ? void 0 : y.variantSku) !== d.sku && Wt(y);
  }, [O, d, g, t, N]), K = it((U, q) => {
    const T = N == null ? void 0 : N.flatMap((R) => R.items).find((R) => R.id === U);
    T != null && T.canEditQuantity && tt((R) => {
      const lt = { ...R.bundleOptionQuantities ?? {}, [U]: q };
      return { ...R, bundleOptionQuantities: lt };
    }, { scope: t });
  }, [t, N]), dt = it((U) => {
    Object.keys(U).length !== 0 && (Vt(() => !1, { scope: t }), v == null || v(U));
  }, [v, t]);
  return !d || !N ? null : e(B, { name: "Swatches", slot: i == null ? void 0 : i.Swatches, context: { data: d, optionsUIDs: l }, children: e(Jt, { ...a, options: N, selectedUIDs: l, defaultOptions: l, selectionsToUpdate: c, hideSelectedValue: n, disablePreselections: !((u = pt.getConfig()) != null && u.preselectFirstOption), onValues: ct, onErrors: dt, bundleOptionQuantities: w, onBundleOptionQuantityChange: K, imageSwatchNode: i != null && i.SwatchImage ? ({ imageSwatchContext: U, ...q }) => e(B, { name: "SwatchImage", slot: i == null ? void 0 : i.SwatchImage, slotTag: "span", contentTag: "span", context: { data: d, optionsUIDs: l, defaultImageProps: q, imageSwatchContext: U } }) : void 0 }) });
};
ro.getInitialData = async function(s) {
  var t;
  const n = await G({ scope: s == null ? void 0 : s.scope }), o = ((t = It({ scope: s == null ? void 0 : s.scope })) == null ? void 0 : t.optionsUIDs) ?? [];
  return { data: n, optionsUIDs: o };
};
ro.displayName = "ProductOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const so = ({ initialData: s = null, scope: t, onValue: n, children: o, ...i }) => {
  const g = st("PDP.Product.Incrementer.label").label, [v, f] = C(s), [a, u] = C(() => Xt(1));
  j(() => {
    const _ = V.on("pdp/data", f, { scope: t }), l = V.on("pdp/values", ({ quantity: b }) => {
      u(b);
    }, { eager: !0, scope: t });
    return () => {
      _ == null || _.off(), l == null || l.off();
    };
  }, [t]);
  const d = (_) => {
    const l = parseInt(_, 10);
    tt((w) => ({ ...w, quantity: l }), { scope: t });
    const { persistURLParams: b } = pt.getConfig() ?? {};
    b && kt({ quantity: l }), n == null || n(l);
  };
  return v ? e(Ht, { name: "quantity", defaultValue: String(a), value: String(a), min: 1, "aria-label": g, onValue: d, ...i, className: ut(["pdp-quantity", i.className]) }, "quantity") : null;
};
so.getInitialData = G;
so.displayName = "ProductQuantity";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const po = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  const [i, g] = C(s);
  return j(() => {
    const v = V.on("pdp/data", g, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), i ? e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.shortDescription) ?? "" }, ...o, className: ut(["pdp-short-description", o.className]) }) : null;
};
po.getInitialData = G;
po.displayName = "ProductShortDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const uo = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  const [i, g] = C(s);
  return j(() => {
    const v = V.on("pdp/data", g, { scope: t });
    return () => {
      v == null || v.off();
    };
  }, [t]), i ? e("div", { dangerouslySetInnerHTML: { __html: (i == null ? void 0 : i.description) ?? "" }, ...o, className: ut(["pdp-description", o.className]) }) : null;
};
uo.getInitialData = G;
uo.displayName = "ProductDescription";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const co = ({ initialData: s = null, scope: t, children: n, slots: o, formatValue: i, ...g }) => {
  var v;
  const f = st("PDP.Product.Details.label").label, { globalLocale: a = "en-US" } = pt.getConfig(), [u, d] = C(a), [_, l] = C(s), b = at(() => ({ data: _ }), [_]);
  return j(() => {
    const w = V.on("pdp/data", l, { scope: t }), P = V.on("locale", d);
    return () => {
      w == null || w.off(), P == null || P.off();
    };
  }, [t]), _ ? nt("div", { ...g, className: ut(["pdp-attributes", g.className]), children: [e("h2", { className: "pdp-attributes__title", children: f }), o != null && o.Attributes ? e(B, { name: "Attributes", slot: o == null ? void 0 : o.Attributes, context: { ...b } }) : e("ul", { children: (v = _ == null ? void 0 : _.attributes) == null ? void 0 : v.map(({ id: w, label: P, value: c }, A) => {
    if (w != null && w.startsWith("ac_") || !c) return null;
    const O = Ft(c) ? Gt(c, u) : c.toString(), N = i ? i(O, w, P) : O;
    return nt("li", { children: [P, ": ", e("span", { dangerouslySetInnerHTML: { __html: N } })] }, `attribute-${A}`);
  }) })] }) : null;
};
co.getInitialData = G;
co.displayName = "ProductAttributes";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const go = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  const { data: i, values: g } = jt({ scope: t, initialData: s, initialValues: { enteredOptions: [] } }), v = (u, d) => {
    const _ = g.enteredOptions || [], l = _.findIndex((b) => b.uid === u) !== -1 ? _.map((b) => b.uid === u ? { ...b, value: d } : b) : [..._, { uid: u, value: d }];
    tt((b) => ({ ...b, enteredOptions: l }));
  }, f = (u) => {
    Vt(() => u);
  };
  if (!i) return null;
  const a = Dt(i, "ac_giftcard");
  return a.length === 0 ? null : e("div", { ...o, className: ut(["pdp-gift-card-options", o.className]), children: a.map((u, d) => {
    var _, l, b;
    return e(Kt, { options: ((_ = u.value) == null ? void 0 : _.options) || [], className: o.className, optionValues: (g.enteredOptions || []).map((w) => ({ id: w.uid, value: w.value })), currency: (b = (l = i.prices) == null ? void 0 : l.final) == null ? void 0 : b.currency, onOptionChange: v, onValidationChange: f }, `giftcard-${d}`);
  }) });
};
go.getInitialData = G;
go.displayName = "ProductGiftCardOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const mo = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  const { data: i, values: g } = jt({ scope: t, initialData: s, initialValues: { optionsUIDs: [] } }), v = (a, u) => {
    const d = g.optionsUIDs || [];
    let _;
    u ? d.includes(a) ? _ = d : _ = [...d, a] : _ = d.filter((l) => l !== a), tt((l) => ({ ...l, optionsUIDs: _ }));
  }, f = Dt(i, "ac_downloadable");
  return !i || f.length === 0 ? null : e("div", { ...o, className: ut(["pdp-downloadable-options", o.className]), children: f.map((a, u) => {
    var d, _;
    return e(Yt, { label: a.label, value: a.value, onLinkChange: v, currency: (_ = (d = i.prices) == null ? void 0 : d.final) == null ? void 0 : _.currency, className: o.className }, `downloadable-${u}`);
  }) });
};
mo.getInitialData = G;
mo.displayName = "ProductDownloadableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ho = ({ initialData: s = null, scope: t, children: n, ...o }) => {
  var i, g, v, f;
  const { data: a, values: u } = jt({ scope: t, initialData: s, initialValues: { optionsUIDs: [] } }), d = ft(a);
  j(() => {
    var b;
    const w = d.current;
    if (w && a && w.sku !== a.sku) {
      const P = new Set((b = Mt(w)) == null ? void 0 : b.shopperInput.map((c) => c.id));
      tt((c) => {
        var A;
        return { ...c, enteredOptions: (A = c.enteredOptions) == null ? void 0 : A.filter((O) => !P.has(O.uid)) };
      }, { scope: t });
    }
    d.current = a;
  }, [a, t]);
  const _ = (b, w) => {
    tt((P) => {
      const c = P.optionsUIDs || [], A = w ? c.includes(b) ? c : [...c, b] : c.filter((O) => O !== b);
      return { ...P, optionsUIDs: A };
    }, { scope: t });
  };
  if (!a) return null;
  const l = Mt(a);
  return !((i = l == null ? void 0 : l.selectable) != null && i.length) && !((g = l == null ? void 0 : l.shopperInput) != null && g.length) ? null : e("div", { ...o, className: ut(["pdp-product-customizable-options", o.className]), children: e(Zt, { options: l.selectable, selectedUIDs: u.optionsUIDs || [], currency: (f = (v = a.prices) == null ? void 0 : v.final) == null ? void 0 : f.currency, onValueToggle: _, shopperInput: l.shopperInput, enteredOptions: u.enteredOptions, onEnteredValueChange: (b, w) => {
    tt((P) => ({ ...P, enteredOptions: [...(P.enteredOptions || []).filter((c) => c.uid !== b), ...w === "" ? [] : [{ uid: b, value: w }]] }), { scope: t });
  }, className: o.className }) });
};
ho.getInitialData = G;
ho.displayName = "ProductCustomizableOptions";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Mo = 3e3;
function $o(s, { enabled: t = !0, timeoutMs: n = Mo } = {}) {
  const o = s.join("\0"), i = !t || s.length === 0, [g, v] = C(null), [f, a] = C(null);
  return j(() => {
    if (i) {
      v(o), a(null);
      return;
    }
    let u = !1, d = s.length, _ = !1;
    const l = () => {
      u || (u = !0, _ && a(o), v(o));
    }, b = window.setTimeout(() => {
      _ = !0, l();
    }, n), w = (P) => {
      u || (P && (_ = !0), d -= 1, d <= 0 && (window.clearTimeout(b), l()));
    };
    return s.forEach((P) => {
      const c = new Image();
      c.src = P, typeof c.decode == "function" ? c.decode().then(() => w(!1)).catch(() => w(!0)) : (c.onload = () => w(!1), c.onerror = () => w(!0));
    }), () => {
      u = !0, window.clearTimeout(b);
    };
  }, [o, t, n, i]), { ready: i || g === o, error: f === o };
}
const Eo = 200, Pt = (s, t) => ((s == null ? void 0 : s.gallery) ?? []).filter((n) => t || n.type === "image").map((n) => n.type === "image" ? { type: "image", url: n.url, label: n.label } : { type: "video", url: n.url, label: n.title ?? "", preview: n.preview }), Ho = (s, t) => Pt(s, t).flatMap((n) => {
  var o;
  const i = n.type === "image" ? n.url : gt(n.url, (o = n.preview) == null ? void 0 : o.url);
  return i ? [i] : [];
}), Fo = (s, t, n) => {
  if (s === t) return !0;
  if (!s || !t) return !1;
  const o = Pt(s, n), i = Pt(t, n);
  return o.length === i.length && o.every((g, v) => {
    var f, a;
    const u = i[v];
    return u ? g.type === u.type && g.url === u.url && (g.type !== "video" || u.type !== "video" || gt(g.url, (f = g.preview) == null ? void 0 : f.url) === gt(u.url, (a = u.preview) == null ? void 0 : a.url)) : !1;
  });
}, Go = () => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, $t = ({ data: s, videos: t, imageParams: n, thumbnailParams: o, zoom: i, slots: g, ImagesLabel: v, onZoom: f }) => {
  const a = at(() => ({ data: s }), [s]), u = at(() => Pt(s, t), [s, t]), d = at(() => u.length > 0 ? u.map((l, b) => {
    const w = ({ ...c }) => {
      var A;
      const O = { title: l.label, src: l.url, alt: v == null ? void 0 : v.replace("{product}", l.label).replace("{key}", String(b + 1)).replace("{total}", String(u.length)), width: (n == null ? void 0 : n.width) ?? 960, height: (n == null ? void 0 : n.height) ?? 1191, params: n ?? { width: 960 }, loading: b === 0 ? "eager" : "lazy", ...c }, N = l.type === "video" ? gt(l.url, (A = l.preview) == null ? void 0 : A.url) : void 0;
      return e(B, { name: "CarouselMainImage", slot: g == null ? void 0 : g.CarouselMainImage, context: { ...a, defaultImageProps: O, mediaType: l.type, previewUrl: N }, children: l.type === "video" ? eo(l.url) ? nt("video", { className: "pdp-product-gallery__video", controls: !0, preload: "metadata", poster: N, width: (n == null ? void 0 : n.width) ?? 960, height: (n == null ? void 0 : n.height) ?? 1191, children: [e("source", { src: l.url, type: ao(l.url) }), "Your browser does not support the video tag."] }) : e("iframe", { className: "pdp-product-gallery__video-iframe", src: no(l.url), title: l.label || "Product video", width: (n == null ? void 0 : n.width) ?? 960, height: (n == null ? void 0 : n.height) ?? 1191, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: !0 }) : e(yt, { ...O }) });
    }, P = f ? { onClick: () => f(b), onKeyDown: (c) => {
      (c.key === "Enter" || c.key === " ") && (c.preventDefault(), f(b));
    }, role: "button", tabIndex: 0 } : {};
    return i && l.type === "image" ? e(zo, { closeButton: typeof i == "object" ? i.closeButton : !1, children: e(w, {}) }, l.url) : e(w, { ...P }, l.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__images__placeholder", width: (n == null ? void 0 : n.width) ?? 960, height: (n == null ? void 0 : n.height) ?? 1191, "aria-hidden": !0 }, "pleaceholder"), [v, u, n, i, a, g == null ? void 0 : g.CarouselMainImage, f]), _ = at(() => u.length > 0 ? u.map((l, b) => {
    var w;
    const P = { title: l.label, src: l.url, alt: v == null ? void 0 : v.replace("{product}", l.label).replace("{key}", String(b + 1)).replace("{total}", String(u.length)), width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, params: o ?? { width: 200 }, loading: "lazy" }, c = l.type === "video" ? gt(l.url, (w = l.preview) == null ? void 0 : w.url) : void 0;
    return e(B, { name: "CarouselThumbnail", slotTag: "span", contentTag: "span", slot: g == null ? void 0 : g.CarouselThumbnail, context: { ...a, defaultImageProps: P, mediaType: l.type, previewUrl: c }, children: l.type === "video" ? nt("span", { className: "pdp-product-gallery__video-thumbnail", role: "img", "aria-label": `Play video: ${l.label || "Product video"}`, children: [c ? e("img", { src: c, alt: "", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, loading: "lazy", "aria-hidden": "true" }) : e("span", { className: "pdp-product-gallery__video-thumbnail-placeholder", style: { width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248 }, "aria-hidden": "true" }), e("span", { className: "pdp-product-gallery__video-icon", "aria-hidden": "true", children: "▶" })] }) : e(yt, { ...P }) }, l.url);
  }) : e("img", { src: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", className: "pdp-product-gallery__thumbnail__placeholder", width: (o == null ? void 0 : o.width) ?? 200, height: (o == null ? void 0 : o.height) ?? 248, "aria-hidden": !0 }, "pleaceholder"), [v, u, o, a, g == null ? void 0 : g.CarouselThumbnail]);
  return { mediaItems: u, galleryItems: d, thumbnails: _ };
}, vo = ({ initialData: s = null, scope: t, controls: n = "dots", loop: o = !0, peak: i = !1, gap: g = null, arrows: v = !0, arrowsOnMainImage: f = !1, zoom: a = !1, videos: u = !1, imageParams: d, thumbnailParams: _, children: l, slots: b, ...w }) => {
  const P = st("PDP.Product.Image.label").label, [c, A] = C(s), [O, N] = C(null), [ct, K] = C(!1), [dt, U] = C(null), q = ft(s);
  j(() => {
    q.current = c;
  }, [c]);
  const T = ft(u);
  T.current = u, j(() => {
    const H = V.on("pdp/data", (D) => {
      if (!D) {
        A(null), N(null), K(!1);
        return;
      }
      if (Fo(q.current, D, T.current)) {
        A(D), N(null), K(!1);
        return;
      }
      N(D), K(!1);
    }, { scope: t });
    return () => {
      H == null || H.off();
    };
  }, [t]);
  const R = at(() => Ho(O, u), [O, u]), { ready: lt } = $o(R, { enabled: !!O });
  j(() => {
    if (!O || !lt) return;
    const H = () => {
      A(O), N(null), K(!1);
    };
    if (Go()) {
      H();
      return;
    }
    const D = window.requestAnimationFrame(() => K(!0)), F = window.setTimeout(H, Eo + 50);
    return () => {
      window.cancelAnimationFrame(D), window.clearTimeout(F);
    };
  }, [lt, O]);
  const { mediaItems: Y, galleryItems: r, thumbnails: Z } = $t({ data: c, videos: u, imageParams: d, thumbnailParams: _, zoom: a, slots: b, ImagesLabel: P, onZoom: U }), y = $t({ data: O, videos: u, imageParams: d, thumbnailParams: _, zoom: a, slots: b, ImagesLabel: P });
  if (!c) return null;
  const M = ["pdp-product-gallery__stack", w.className].filter(Boolean).join(" "), ot = ["pdp-product-gallery__layer", "pdp-product-gallery__layer--pending", ct ? "pdp-product-gallery__layer--entering" : ""].filter(Boolean).join(" ");
  return nt("div", { ...w, className: M, children: [e("div", { className: "pdp-product-gallery__layer", children: e(Ut, { arrows: !!Y.length && v, arrowsOnMainImage: f, controls: Y.length ? n : void 0, loop: o && !!Y.length, peak: !!Y.length && i, gap: g, defaultIndex: dt || 0, thumbnails: Z, children: r }) }), O ? e("div", { className: ot, "aria-hidden": "true", children: e(Ut, { arrows: !!y.mediaItems.length && v, arrowsOnMainImage: f, controls: y.mediaItems.length ? n : void 0, loop: o && !!y.mediaItems.length, peak: !!y.mediaItems.length && i, gap: g, defaultIndex: 0, thumbnails: y.thumbnails, children: y.galleryItems }) }) : null, dt === null ? null : e(Uo, { onClose: () => U(null), centered: !0, children: e(Ut, { arrows: !!Y.length, width: "100%", height: "100%", defaultIndex: dt, loop: o && !!Y.length, controls: "dots", isZoomed: !0, children: r }) })] });
};
vo.getInitialData = G;
vo.displayName = "ProductGallery";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const _o = ({ initialData: s = null, scope: t, hideSku: n = !1, showVariantSku: o = !1, showVariantName: i = !1, children: g, ...v }) => {
  const [f, a] = C(s);
  return j(() => {
    const u = V.on("pdp/data", a, { scope: t });
    return () => {
      u == null || u.off();
    };
  }, [t]), f ? e(Bo, { ...v, title: e(ht, { children: f.name }), sku: e(ht, { children: f.sku }), hideSku: n, variantName: i && f.variantName ? e(ht, { children: f.variantName }) : void 0, variantSku: o && f.variantSku ? e(ht, { children: f.variantSku }) : void 0 }) : null;
};
_o.getInitialData = G;
_o.displayName = "ProductHeader";
/*! Copyright 2026 Adobe
All Rights Reserved. */
function Et(s) {
  const t = Array.isArray(s) && s.length === 1 ? s[0] : s;
  if (typeof t == "number") return Number.isFinite(t) ? t : void 0;
  if (typeof t == "string" && t.trim() !== "") {
    const n = Number(t);
    return Number.isFinite(n) ? n : void 0;
  }
}
function Jo(s) {
  const [t] = Dt(s, Qo), [n] = Dt(s, Lo), o = Et(t == null ? void 0 : t.value), i = Et(n == null ? void 0 : n.value);
  return o === void 0 || i === void 0 || o < 0 || o > 100 || !Number.isSafeInteger(i) || i < 1 ? null : { rating: o / 20, reviewCount: i };
}
const bo = ({ initialData: s = null, scope: t, showCount: n = !0, ...o }) => {
  const [i, g] = C(s);
  j(() => {
    const f = V.on("pdp/data", g, { scope: t });
    return () => {
      f == null || f.off();
    };
  }, [t]);
  const v = at(() => Jo(i), [i]);
  return v ? e(Co, { ...o, rating: v.rating, reviewCount: v.reviewCount, showCount: n }) : null;
};
bo.getInitialData = G;
bo.displayName = "ProductRating";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(s, t) {
  try {
    if (typeof document < "u") {
      const n = t.styleId;
      if (document.querySelector(`style[data-dropin="${n}"]`)) return;
      const o = document.createElement("style");
      for (const g in t.attributes) o.setAttribute(g, t.attributes[g]);
      o.setAttribute("data-dropin", n), o.appendChild(document.createTextNode(s));
      const i = document.querySelector('style[data-dropin="sdk"]');
      if (i) i.after(o);
      else {
        const g = document.querySelector('link[rel="stylesheet"], style');
        g ? g.before(o) : document.head.append(o);
      }
    }
  } catch (n) {
    console.error("dropin-styles (injectCodeFunction)", n);
  }
})(`.pdp-carousel{--icon-size: 32px;--icon-extra-padding: 8px;--thumb-peak: 32px;--thumbnails-col-width: 18.6%;position:relative;display:flex;flex-direction:var(--flex-carousel);align-items:center;gap:var(--gap);width:var(--width)}.pdp-carousel .dropin-button--tertiary--disabled:hover{color:var(--color-neutral-500)}.pdp-carousel--thumbnailsColumn{justify-content:flex-end;align-items:start}.pdp-carousel--thumbnailsRow{align-items:center}.pdp-carousel--arrows{padding-left:calc(var(--icon-size) + var(--icon-extra-padding));padding-right:calc(var(--icon-size) + var(--icon-extra-padding));width:calc(var(--width) - 2 * var(--icon-size) - 2 * var(--icon-extra-padding))}.pdp-carousel__button{position:absolute;top:50%;transform:translateY(-50%);padding:0}.pdp-carousel__button--prev{left:0}[dir=rtl] .pdp-carousel__button--prev{left:auto;right:0}[dir=rtl] .pdp-carousel__button--next{right:auto;left:0}.pdp-carousel__button__icon--next{transform:rotate(-90deg)}.pdp-carousel__button--next{right:0}.pdp-carousel__button__icon--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--prev{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--next{transform:rotate(90deg)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsColumn .pdp-carousel__button--prev{left:var(--thumbnails-col-width)}.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--prev,.pdp-carousel--main-image-controls.pdp-carousel--thumbnailsRow .pdp-carousel__button--next{top:calc(var(--height) / 2)}.pdp-carousel__button--thumbnailsColumn{margin:auto;padding:0}.pdp-carousel__button--thumbnailsRow{padding:0}.pdp-carousel__button__icon--thumbnailsColumn--prev{transform:rotate(180deg)}.pdp-carousel__button__icon--thumbnailsRow--prev{transform:rotate(90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--prev,.pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(-90deg)}[dir=rtl] .pdp-carousel__button__icon--thumbnailsRow--next{transform:rotate(90deg)}.pdp-carousel__wrapper{--peak: 0px;scroll-padding:var(--peak);width:var(--total-width);height:var(--height);display:flex;flex-wrap:nowrap;gap:var(--gap);-webkit-overflow-scrolling:touch}.pdp-carousel__wrapper--horizontal{overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory}.pdp-carousel__slide{display:grid;grid-gap:var(--gap);grid-auto-columns:1fr;grid-auto-rows:100%;scroll-snap-align:end;scroll-snap-stop:always;flex-shrink:0}.pdp-carousel__slide--horizontal{grid-auto-flow:column;width:calc(100% - var(--peak))}.pdp-carousel__slide--horizontal.pdp-carousel__slide--orphan{width:calc((100% / var(--per-page) * var(--length)) - var(--peak) / var(--per-page) * var(--length) - var(--gap) / var(--per-page) * (var(--per-page) - var(--length)))}.pdp-carousel__slide *{vertical-align:middle;max-width:100%;max-height:100%;width:100%;height:100%}.pdp-carousel__slide img{object-fit:contain;width:100%;height:100%}.pdp-carousel__wrapper--peak{--peak: calc(var(--spacing-medium) + var(--gap))}.pdp-carousel__wrapper--scrollbar{--scroll-foreground: var(--color-neutral-600);--scroll-background: var(--color-neutral-400);scrollbar-color:var(--scroll-foreground) var(--scroll-background);scrollbar-width:thin}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar){scrollbar-width:none}.pdp-carousel__wrapper:not(.pdp-carousel__wrapper--scrollbar)::-webkit-scrollbar{display:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar{width:4px;height:4px}.pdp-carousel__slide--hidden{opacity:0;pointer-events:none}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-thumb{background:var(--scroll-foreground)}.pdp-carousel__wrapper--scrollbar::-webkit-scrollbar-track{background:var(--scroll-background)}.pdp-carousel__controls__container--thumbnailsRow{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: calc( ( var(--width) - 2 * var(--icon-size) - 4 * var(--thumbnails-spacing) - var(--thumb-peak) - 2 * var(--thumbnails-box-width) ) / 4 );margin-top:var(--thumbnails-rest);width:var(--width);display:flex}.pdp-carousel__controls__container--thumbnailsColumn{--thumbnails-spacing: var(--spacing-small);--thumbnails-box-width: var(--spacing-xxsmall);--thumbnails-rest: calc( var(--thumbnails-spacing) - var(--thumbnails-box-width) );--thumbnails-width: 100%;margin-right:var(--thumbnails-rest);width:calc(var(--thumbnails-col-width) - var(--thumbnails-rest))}.pdp-carousel__controls__container--thumbnailsColumn:not(.pdp-carousel__controls__container--no-arrows){height:calc(max(var(--height),4 * var(--thumbnails-spacing)) - 4 * var(--thumbnails-spacing))}.pdp-carousel__controls__container--thumbnailsColumn.pdp-carousel__controls__container--no-arrows{height:var(--height)}.pdp-carousel__controls__wrapper--thumbnailsColumn{max-height:100%;overflow-y:scroll}.pdp-carousel__controls__wrapper--thumbnailsRow{max-width:100%;overflow-x:scroll}.pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:0;margin-right:var(--thumbnails-box-width)}[dir=rtl] .pdp-carousel__controls--thumbnailsRow>label>span:nth-last-child(1){margin-left:var(--thumbnails-box-width);margin-right:0}.pdp-carousel__controls__wrapper::-webkit-scrollbar{display:none}.pdp-carousel__controls__wrapper{-ms-overflow-style:none;scrollbar-width:none}.pdp-carousel__controls{display:flex;flex-direction:row;gap:var(--spacing-xsmall)}.pdp-carousel__controls--thumbnailsColumn{display:grid;grid-template-columns:repeat(1,1fr);grid-auto-rows:1fr;grid-row-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls--thumbnailsRow{grid-column-gap:var(--thumbnails-spacing);padding:var(--thumbnails-box-width)}.pdp-carousel__controls__button{box-sizing:border-box;border-radius:50%;width:10px;height:10px;padding:0;border:var(--shape-border-width-1) solid var(--color-neutral-600);background:var(--color-neutral-400);cursor:pointer}.pdp-carousel__controls__button:hover{background:var(--color-neutral-500)}.pdp-carousel__controls__button:active,.pdp-carousel__controls__button--active{background:var(--color-neutral-800);border-color:var(--color-neutral-800);box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-50),0 0 0 var(--shape-border-width-3) var(--color-neutral-800)}.pdp-carousel__slide--last{width:100%}.pdp-carousel__thumbnail__container input[type=radio]{opacity:0;position:absolute;width:0;height:0}.pdp-carousel__thumbnail__container .pdp-carousel__thumbnail__span{--bg-color: var(--color-neutral-300);display:inline-block;box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-400);position:relative;cursor:pointer;background-color:var(--bg-color);background-image:var(--background-image);background-repeat:no-repeat;background-size:cover;height:100%;width:100%;overflow:hidden}.pdp-carousel__thumbnail__content{width:inherit;position:absolute;top:-9999px;bottom:-9999px;left:-9999px;right:-9999px;margin:auto;overflow:hidden}.pdp-carousel__thumbnail__span:hover{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-500);outline:none}.pdp-carousel__controls__wrapper--thumbnailsRow .pdp-carousel__thumbnail__container{min-width:100px}.pdp-carousel__thumbnail__container input[type=radio]:not(:checked):active~.pdp-carousel-thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-1) var(--color-neutral-500);outline:none}.pdp-carousel__thumbnail__container input[type=radio]:checked~.pdp-carousel__thumbnail__span,.pdp-carousel__thumbnail--selected{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-800)}.pdp-carousel__thumbnail__container input[type=radio]:checked:active~.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-50),0 0 0 var(--shape-border-width-4) var(--color-neutral-600)}.pdp-carousel__thumbnail__container input[type=radio]:focus-visible+.pdp-carousel__thumbnail__span{box-shadow:0 0 0 var(--shape-border-width-3) var(--color-neutral-900),0 0 0 6px var(--color-neutral-400)}.pdp-carousel__thumbnail__span img{object-fit:cover;width:100%;height:100%}.pdp-product-gallery__video,.pdp-product-gallery__video-iframe{width:100%;height:100%;object-fit:contain}.pdp-product-gallery__video-iframe{border:none}.pdp-product-gallery__video-thumbnail{position:relative;display:inline-block;width:100%;height:100%}.pdp-product-gallery__video-thumbnail-placeholder{display:block;background-color:var(--color-neutral-300)}.pdp-product-gallery__video-icon{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:40px;height:40px;background-color:#0009;border-radius:50%;color:var(--color-neutral-50);font-size:16px;pointer-events:none;transition:background-color .2s ease}.pdp-product-gallery__video-thumbnail:hover .pdp-product-gallery__video-icon,.pdp-product-gallery__video-thumbnail:focus-visible .pdp-product-gallery__video-icon{background-color:#000c}.pdp-product-gallery__video-thumbnail img{width:100%;height:100%;object-fit:cover}.pdp-product{display:grid;grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);margin:0 var(--grid-1-margins)}.pdp-product__gallery-column{display:none}.pdp-product__content-column{grid-column:1 / span 4;color:var(--color-neutral-800)}.pdp-product__header{display:grid;grid-auto-rows:max-content;margin-bottom:var(--spacing-medium)}.pdp-product__breadcrumbs{grid-column:1 / -1;padding:var(--spacing-medium) 0 var(--spacing-xxbig)}.pdp-product__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-product__sku{font:var(--type-body-1-default-font);max-width:600px}.pdp-product__prices{display:flex;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-product__out-of-stock__text{font:var(--type-headline-2-strong-font)}.pdp-product__options{grid-column:1 / span 4}.pdp-product__price,.pdp-product__price-special{font:var(--type-headline-2-strong-font)}.pdp-product__price,.pdp-product__sku,.pdp-product__price-special,.pdp-product__out-of-stock__text{letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-product__price--grey{color:var(--color-neutral-700)}.pdp-product__actions,.pdp-product__actions--out-of-stock{display:grid;grid-auto-flow:row;gap:var(--grid-1-gutters);grid-auto-rows:max-content;margin-bottom:var(--spacing-xxbig);margin-top:var(--spacing-big)}.pdp-product__short_description,.pdp-product__attributes{font:var(--type-body-1-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-bottom:var(--spacing-small)}.pdp-product__description,.pdp-product__attributes li{font:var(--type-body-1-default-font);letter-spacing:var(--type-body-1-default-letter-spacing)}.pdp-product__attributes{margin-top:var(--spacing-xsmall)}.pdp-product__short_description p,.pdp-product__description p,.pdp-product__attributes li p{margin:0}.pdp-product__short_description figure,.pdp-product__description figure{margin:0}.pdp-product__short_description img,.pdp-product__description img{max-width:100%}.pdp-product__images--carousel{max-height:60vh}.pdp-product__images--carousel--thumbnails{max-height:90vh}.pdp-product__images__placeholder{background-color:var(--color-neutral-200)}.pdp-product__buttons{display:grid;grid-auto-rows:max-content;grid-gap:var(--grid-1-gutters)}.pdp-product__buttons a{text-align:center}.pdp-product__buttons a:hover{text-decoration:none}.pdp-product__overlay .pdp-overlay__content{width:100%;height:100%}.pdp-product__overlay__carousel{width:100%;height:100%;box-sizing:border-box}.pdp-product__overlay__carousel img{width:100%;height:100%;object-fit:contain}.pdp-carousel__controls__container--thumbnailsRow img,.pdp-carousel__controls__container--thumbnailsColumn img{object-fit:cover}.pdp-product__quantity,.pdp-product__buttons{grid-column:1 / span 4}@media only screen and (min-width: 1024px){.pdp-product__breadcrumbs{grid-column:2 / -2}.pdp-product{grid-template-columns:repeat(var(--grid-3-columns),1fr);grid-column-gap:var(--grid-3-gutters);margin:0 var(--grid-3-margins);position:relative}.pdp-product__column-container{position:relative;display:flex;flex-direction:column}.pdp-product__column-body{position:sticky;bottom:30%;align-self:flex-end}.pdp-product__gallery-column{display:block;grid-column:2 / span 6}.pdp-product__content-column{grid-column:8 / span 4;padding-top:var(--spacing-medium)}.pdp-product__images--carousel{display:none}.pdp-product__header{margin-bottom:var(--spacing-small)}.pdp-product__actions{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-xxbig)}.pdp-product__quantity{grid-column:1 / span 2;width:fit-content}.pdp-product__actions--out-of-stock{grid-template-columns:repeat(var(--grid-1-columns),1fr);grid-column-gap:var(--grid-1-gutters);grid-row-gap:var(--spacing-xxbig);margin-top:var(--spacing-small)}.pdp-product__buttons{grid-column:1 / span 4}.pdp-product__out-of-stock__text{grid-column:1 / span 2}.pdp-product__gallery-content,.pdp-product__content{grid-column:2 / span 6}}.pdp-gallery-grid{display:grid;grid-gap:var(--gap);grid-template-columns:repeat(1,1fr);grid-auto-rows:max-content}.pdp-gallery-grid__item>*{height:100%;max-width:100%;min-width:100%;vertical-align:middle;width:100%;object-fit:contain}.pdp-gallery-grid__item:only-child{grid-column:1 / span 2}.pdp-gallery-grid__item:first-child:nth-last-child(2){grid-column:1 / span 2;grid-row:1}.pdp-gallery-grid__item:nth-child(2):last-child{grid-column:1 / 3;grid-row:2}@media only screen and (min-width: 1024px){.pdp-gallery-grid{grid-template-columns:repeat(2,1fr)}}.pdp-price-range .dropin-price{letter-spacing:var(--type-headline-2-strong-letter-spacing);font:var(--type-headline-2-strong-font)}.pdp-price-range__label{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-body-1-strong-letter-spacing);margin-left:5px;margin-right:5px}.pdp-overlay{position:fixed;top:0;left:0;z-index:1000;right:0;bottom:0;background-color:var(--color-neutral-50);display:flex;padding:var(--spacing-medium)}.pdp-overlay--centered{align-items:center;justify-content:center}.pdp-overlay__content{display:flex;height:100%;width:100%}.pdp-overlay__close-button{position:absolute;top:var(--spacing-medium);right:var(--spacing-medium);z-index:1001}.pdp-swatches{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-swatches__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-xsmall)}.pdp-swatches__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800)}.pdp-swatches__options{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall)}.pdp-swatches__options--checkboxes{flex-direction:column;align-items:flex-start;gap:var(--spacing-small)}.pdp-swatches__options--bundle{flex-direction:column;align-items:flex-start}.pdp-swatches__bundle-option{display:flex;flex-direction:column;align-items:flex-start;gap:var(--spacing-xsmall);width:100%}.pdp-swatches__bundle-option__quantity{align-self:flex-start;width:fit-content;max-width:100%}.pdp-zoom{cursor:zoom-in;overflow:hidden;margin:0;position:relative}.pdp-zoom img{height:100%;max-width:100%;min-width:100%;object-fit:contain;position:relative;transition:transform .2s ease-out;transform:var(--transform);vertical-align:middle;width:100%;will-change:transform;backface-visibility:hidden;transform-style:preserve-3d}.pdp-zoom .pdp-zoom__close-button{background-color:var(--color-neutral-50);border-radius:50%;position:absolute;right:var(--spacing-small);top:var(--spacing-small);width:10px;height:10px}.pdp-zoom.pdp-zoom--zoomed{cursor:zoom-out}.pdp-zoom.pdp-zoom--no-effects{cursor:default}@media only screen and (max-width: 768px){.pdp-zoom img{display:block;width:100%;height:100%;transition:transform .2s ease-out;transform:var(--transform);will-change:transform;backface-visibility:hidden}}.pdp-header{display:grid;grid-auto-rows:max-content}.pdp-header__title{font:var(--type-display-3-font);letter-spacing:var(--type-display-3-letter-spacing);margin:0}.pdp-header__sku,.pdp-header__variant{font:var(--type-body-1-default-font);max-width:600px}.pdp-header__variant-separator{margin-inline:.25em}.pdp-header__variant-sku{font:var(--type-body-1-default-font)}.pdp-price{display:flex;flex-wrap:wrap;gap:var(--spacing-xsmall);margin-top:var(--spacing-medium)}.pdp-price__amount,.pdp-price__amount-special{font:var(--type-headline-2-strong-font);letter-spacing:var(--type-headline-2-strong-letter-spacing)}.pdp-price__amount--grey{color:var(--color-neutral-700)}.pdp-price__tiers{flex:0 0 100%}.pdp-price-tiers{display:flex;flex-direction:column;gap:8px;margin-top:8px}.pdp-price-tiers__tier{font:var(--type-body-2-font);color:var(--color-text-primary);line-height:1.4}.pdp-price-tiers__text{display:inline}.pdp-price-tiers__price{font-weight:600;color:var(--color-text-primary)}.pdp-price-tiers__savings{font-weight:600;color:var(--color-success)}.pdp-gift-card-options{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-gift-card-options__grid{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-gift-card-options__row{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-small)}.pdp-product__gift-card-options-container{grid-column:1 / -1}.pdp-gift-card-options__option-field{min-width:0;box-sizing:border-box}.pdp-gift-card-options__option-field--full-width{grid-column:1 / -1}.pdp-gift-card-options__label{font-weight:700;margin-bottom:var(--spacing-xsmall)}.pdp-downloadable-options{display:grid;grid-auto-flow:row;grid-gap:var(--grid-1-gutters);grid-auto-rows:max-content;position:relative;z-index:0}.pdp-downloadable-options__field{display:grid;font:var(--type-body-2-strong-font);grid-auto-rows:max-content;gap:var(--spacing-small)}.pdp-downloadable-options__field__label{font:var(--type-details-caption-1-font);letter-spacing:var(--type-details-caption-1-letter-spacing);color:var(--color-neutral-800);margin-bottom:var(--spacing-xxsmall)}.pdp-downloadable-options__list{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--spacing-small)}.pdp-downloadable-options__item{position:relative;min-width:0;display:flex;flex-direction:row;align-items:stretch}.pdp-downloadable-options__item--disabled{cursor:not-allowed;opacity:.6}.pdp-downloadable-options__item--disabled .pdp-downloadable-options__clickable{cursor:not-allowed}.pdp-downloadable-options__item--disabled:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample{cursor:default}.pdp-downloadable-options__item--sample:hover{border-color:var(--color-neutral-300);background-color:var(--color-neutral-50)}.pdp-downloadable-options__item--sample .pdp-downloadable-options__clickable{cursor:default;pointer-events:none}.pdp-downloadable-options__clickable{padding:var(--spacing-xsmall);outline:none;border-radius:var(--shape-border-radius-2) 0 0 var(--shape-border-radius-2);border:2px solid var(--color-neutral-300);background-color:var(--color-neutral-50);font:inherit;color:inherit;text-align:left;width:100%;cursor:pointer;display:flex;flex-direction:column;flex:1;transition:all .15s ease}.pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-neutral-500);background-color:var(--color-neutral-100)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable{border-color:var(--color-brand-500);background-color:var(--color-brand-50)}.pdp-downloadable-options__item--selected .pdp-downloadable-options__clickable:hover:not(:disabled){border-color:var(--color-brand-600);background-color:var(--color-brand-100)}.pdp-downloadable-options__clickable:focus-visible{outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__item:has(.pdp-downloadable-options__clickable:focus-visible){outline:2px solid var(--color-brand-500);outline-offset:2px}.pdp-downloadable-options__content{display:flex;flex-direction:column;gap:var(--spacing-xxsmall)}.pdp-downloadable-options__header{width:100%;display:flex;justify-content:space-between;align-items:baseline;gap:var(--spacing-small)}.pdp-downloadable-options__title{font:var(--type-body-2-font);color:var(--color-neutral-900);line-height:1.4;flex:1;min-width:0}.pdp-downloadable-options__sample-button{padding:var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);background-color:var(--color-neutral-50);border:2px solid var(--color-neutral-300);border-left:none;border-radius:0 var(--shape-border-radius-2) var(--shape-border-radius-2) 0;cursor:pointer;flex-shrink:0;white-space:nowrap;text-decoration:none;display:flex;align-items:center}.pdp-downloadable-options__price{font:var(--type-body-2-strong-font);color:var(--color-neutral-900);white-space:nowrap;flex-shrink:0}.pdp-downloadable-options__sample{display:inline-block;padding:0 var(--spacing-xsmall) var(--spacing-xsmall) var(--spacing-xsmall);font:var(--type-details-caption-2-font);color:var(--color-brand-600);text-decoration:underline;text-underline-offset:2px;transition:color .15s ease;cursor:pointer}.pdp-downloadable-options__sample:hover{color:var(--color-brand-700);text-decoration-thickness:2px}.pdp-customizable-options{display:flex;flex-direction:column;gap:var(--spacing-small)}.pdp-customizable-options__group{border:0;margin:0;padding:0;min-width:0}.pdp-customizable-options__group>legend{padding:0}.pdp-product__customizable-options-container{grid-column:1 / -1}.pdp-customizable-options__value-list{display:flex;flex-direction:column;gap:var(--spacing-xsmall)}.pdp-customizable-options__value-list .dropin-radio-button__label:before{margin-right:var(--spacing-xsmall)}.pdp-customizable-options__value-label{display:inline-flex;align-items:baseline;gap:var(--spacing-xxsmall)}.pdp-customizable-options__value-price{color:var(--color-neutral-700)}.pdp-customizable-options .pdp-customizable-options__shopper-input{min-width:0}.pdp-customizable-options .pdp-customizable-options__unsupported{color:var(--color-neutral-700);font:var(--type-body-2-default-font)}
.pdp-attributes__title{margin:0;font:inherit;font-weight:inherit}
.pdp-product-gallery__stack{position:relative}.pdp-product-gallery__layer{transition:opacity .18s ease-out}.pdp-product-gallery__layer--pending{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;pointer-events:none}.pdp-product-gallery__layer--pending.pdp-product-gallery__layer--entering{opacity:1}@media (prefers-reduced-motion: reduce){.pdp-product-gallery__layer{transition:none}}`, { styleId: "PDP" });
export {
  co as ProductAttributes,
  ho as ProductCustomizableOptions,
  uo as ProductDescription,
  lo as ProductDetails,
  mo as ProductDownloadableOptions,
  vo as ProductGallery,
  go as ProductGiftCardOptions,
  _o as ProductHeader,
  ro as ProductOptions,
  io as ProductPrice,
  so as ProductQuantity,
  bo as ProductRating,
  po as ProductShortDescription
};
//# sourceMappingURL=containers.js.map
