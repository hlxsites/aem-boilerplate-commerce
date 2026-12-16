/*! Copyright 2026 Adobe
All Rights Reserved. */
import { useState as F, useRef as te, jsx as n, useEffect as V, Fragment as J, jsxs as q } from "@dropins/tools/preact-bundle.js";
import { Slot as R } from "@dropins/tools/lib.js";
import { Button as K, Icon as re, Checkbox as le, RadioButton as ne, PriceRange as D, Pagination as ie, ProductItemCard as Q, Image as oe, StarRating as ae, Picker as ce } from "@dropins/tools/components.js";
import { F as ue, S as se, a as de, P as X, b as pe } from "./chunks/components.js";
import { events as U } from "@dropins/tools/event-bus.js";
import { search as W, s as me, S as ve, P as ge, c as he, a as fe } from "./api.js";
import { useText as M } from "@dropins/tools/i18n.js";
import "./fragments.js";
import "@dropins/tools/fetch-graphql.js";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const ye = "no", be = "yes", xe = (e) => {
  const t = e.buckets.find((l) => l.selected);
  return t ? { attribute: e.attribute, range: { from: t.from, to: t.to } } : null;
}, _e = (e) => {
  const t = e.buckets.reduce((l, o) => (o.selected && l.push(o.title), l), []);
  return t.length === 0 ? null : { attribute: e.attribute, in: t };
}, Y = (e) => {
  var t;
  switch ((t = e.buckets[0]) == null ? void 0 : t.__typename) {
    case "RangeBucket":
      return xe(e);
    case "ScalarBucket":
    case "CategoryView":
      return _e(e);
  }
}, Se = (e) => {
  var t, l, o, u, h, S, _, w, b, a, g;
  const v = e[0];
  return (o = (l = (t = v == null ? void 0 : v.price) == null ? void 0 : t.regular) == null ? void 0 : l.amount) != null && o.currency ? v.price.regular.amount.currency : (_ = (S = (h = (u = v == null ? void 0 : v.priceRange) == null ? void 0 : u.minimum) == null ? void 0 : h.regular) == null ? void 0 : S.amount) != null && _.currency ? (g = (a = (b = (w = v == null ? void 0 : v.priceRange) == null ? void 0 : w.minimum) == null ? void 0 : b.regular) == null ? void 0 : a.amount) == null ? void 0 : g.currency : "USD";
}, ke = (e, t, l) => (t == null ? void 0 : t.attribute) === "price" ? e.from === 0 ? q("div", { style: "display:flex", children: [n(D, { amount: e.from, currency: l || "USD" }), n("span", { style: "padding: 0 2px", children: "-" }), n(D, { amount: e.to, currency: l || "USD" })] }) : n(D, { minimumAmount: e.from, maximumAmount: e.to, currency: l || "USD", display: "dash" }) : e.title, we = (e, t) => e.title === ye ? `Not ${t.title}` : e.title === be ? t.title : e.title, ee = (e, t, l) => {
  switch (e.__typename) {
    case "RangeBucket":
      return ke(e, t, l);
    case "ScalarBucket":
    case "CategoryView":
      return we(e, t);
  }
}, Pe = ({ scope: e, slots: t }) => {
  const l = M({ clearAll: "Search.Facet.clearAll", clearAllFilters: "Search.Facet.clearAllFilters" }), [o, u] = F([]), [h, S] = F(null), [_, w] = F(), [b, a] = F(null), g = te(null), v = (i) => {
    const f = new Set(o.map((m) => m.attribute)), x = [...((_ == null ? void 0 : _.filter) || []).filter((m) => !f.has(m.attribute)), ...i.filter || []];
    W({ ...i, filter: x }, { scope: e });
  }, A = (i) => {
    if (!i || !i.result.facets && !i.result.items && !i.request.filter) {
      u([]);
      return;
    }
    w(i.request);
    const { facets: f, items: x } = i.result;
    S(Se(x));
    const m = i.request.filter;
    if (f) {
      const s = f.map((y) => {
        const d = y.buckets.map((k) => {
          const r = m == null ? void 0 : m.find((p) => p.attribute === y.attribute);
          if (r) {
            const p = r.range;
            if (p && k.from === p.from && k.to === p.to) return { ...k, selected: !0 };
            if (r.in && r.in.includes(k.title)) return { ...k, selected: !0 };
          }
          return { ...k, selected: !1 };
        });
        return { ...y, buckets: d };
      });
      u(s);
    }
  }, C = (i) => {
    u((f) => {
      const x = f.map((s) => i.find((d) => d.attribute === s.attribute) || s), m = x.reduce((s, y) => {
        const d = Y(y);
        return d && s.push(d), s;
      }, []);
      return a(m), x;
    });
  }, E = (i, f) => {
    const x = i.buckets.map((s) => s.title === f ? { ...s, selected: !1 } : s), m = { ...i, buckets: x };
    C([m]);
  }, B = () => {
    const i = o.map((f) => {
      const x = f.buckets.map((m) => ({ ...m, selected: !1 }));
      return { ...f, buckets: x };
    });
    u(i), a([]);
  }, L = (i, f) => {
    const x = i.target.value, m = i.target.checked;
    u((s) => {
      const y = s.find((c) => c.attribute === f);
      if (!y) return s;
      const d = y.buckets.map((c) => {
        var P;
        return ((P = y.buckets[0]) == null ? void 0 : P.__typename) === "RangeBucket" ? c.title === x ? { ...c, selected: m } : { ...c, selected: !1 } : c.title === x ? { ...c, selected: m } : { ...c };
      }), k = { ...y, buckets: d }, r = s.map((c) => c.attribute === f ? k : c), p = r.reduce((c, P) => {
        const $ = Y(P);
        return $ && c.push($), c;
      }, []);
      return a(p), r;
    });
  }, H = (i, f) => {
    var x;
    const m = n(R, { name: "FacetHeading", slot: t == null ? void 0 : t.FacetHeading, context: { data: i }, children: n("h3", { children: i.title }) }), s = i.buckets.map((d) => {
      var k;
      const r = ee(d, i, h), p = (c) => q(R, { name: "FacetBucketLabel", slot: t == null ? void 0 : t.FacetBucketLabel, context: { data: d }, children: [r, " ", c ? `(${c})` : ""] });
      switch ((k = i.buckets[0]) == null ? void 0 : k.__typename) {
        case "RangeBucket":
          return n(R, { name: "FacetBucket", slot: t == null ? void 0 : t.FacetBucket, context: { data: d }, children: n(ne, { "data-testid": `${d.title}-radio`, label: p(), name: i.attribute, value: d.title, checked: d.selected, onChange: (c) => {
            L(c, i.attribute);
          } }) });
        case "ScalarBucket":
        case "CategoryView":
          return n(R, { name: "FacetBucket", slot: t == null ? void 0 : t.FacetBucket, context: { data: d }, children: n(le, { id: `${i.attribute}-${d.title.replace(/[^a-zA-Z0-9_-]/g, "")}`, "data-testid": `${d.title}-checkbox`, label: p(d.count), name: `${i.attribute}-${d.title.replace(/[^a-zA-Z0-9_-]/g, "")}`, value: d.title, checked: d.selected, onChange: (c) => {
            L(c, i.attribute);
          } }) });
        default:
          return null;
      }
    }).filter((d) => d !== null), y = ((x = i.buckets[0]) == null ? void 0 : x.__typename) === "RangeBucket" ? "radiogroup" : "group";
    return n(de, { header: m, buckets: s, last: f === o.length - 1, groupRole: y });
  }, N = () => n(R, { name: "Facets", slot: t == null ? void 0 : t.Facets, context: { data: o }, children: o.map((i, f) => i.buckets.length > 0 ? n(J, { children: n(R, { name: "Facet", slot: t == null ? void 0 : t.Facet, context: { data: i }, children: H(i, f) }) }) : null) }), T = () => {
    const i = o.reduce((m, s) => (s.buckets.filter((y) => y.selected).length > 0 && m.push(s), m), []), f = i.map((m) => m.buckets.map((s) => {
      if (s.selected) {
        const y = ee(s, m, h);
        return n(K, { "data-testid": `${s.title}-selected-btn`, "aria-label": `Remove ${m.title} filter: ${s.title}`, variant: "secondary", children: q(J, { children: [n("span", { children: y }), n(re, { source: se, size: "16" })] }), onClick: () => {
          E(m, s.title);
        } });
      }
      return null;
    })), x = f.length > 0 ? n(K, { variant: "secondary", "aria-label": l.clearAllFilters, onClick: () => {
      B();
    }, children: n("span", { children: l.clearAll }) }) : null;
    return q(R, { name: "SelectedFacets", slot: t == null ? void 0 : t.SelectedFacets, context: { data: i }, children: [f, x] });
  };
  return V(() => {
    const i = U.on("search/result", A, { eager: !0, scope: e });
    return () => {
      i == null || i.off();
    };
  }, [e]), V(() => {
    if (b !== null) return g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      _ && v({ ..._, filter: b, currentPage: 1 }), a(null);
    }, 150), () => {
      g.current && clearTimeout(g.current);
    };
  }, [b, _]), n(ue, { selectedFacets: T(), facets: N() });
};
Pe.displayName = "Facets";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Re = ({ scope: e, onPageChange: t }) => {
  const [l, o] = F(), [u, h] = F(), [S, _] = F({});
  return V(() => {
    const b = U.on("search/result", (a) => {
      var g, v, A, C;
      _(a.request), o((v = (g = a.result) == null ? void 0 : g.pageInfo) == null ? void 0 : v.currentPage), h((C = (A = a.result) == null ? void 0 : A.pageInfo) == null ? void 0 : C.totalPages);
    }, { eager: !0, scope: e });
    return () => {
      b == null || b.off();
    };
  }, [e]), !l || !u ? null : n(ie, { currentPage: l, totalPages: u, onChange: async (b) => {
    t == null || t(b), W({ ...S, currentPage: b }, { scope: e });
  } });
};
Re.displayName = "Pagination";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Fe = (e) => new DOMParser().parseFromString(e, "text/html").documentElement.textContent, O = (e, t = "") => e.name !== null ? Fe(e.name) ?? t : t, Ae = ({ product: e }) => {
  var t, l, o, u, h, S, _, w, b;
  let a = ((o = (l = (t = e.price) == null ? void 0 : t.regular) == null ? void 0 : l.amount) == null ? void 0 : o.currency) ?? "USD";
  Intl.supportedValuesOf("currency").includes(a) || (a = "USD");
  const g = (S = (h = (u = e.price) == null ? void 0 : u.final) == null ? void 0 : h.amount) == null ? void 0 : S.value, v = (b = (w = (_ = e.price) == null ? void 0 : _.regular) == null ? void 0 : w.amount) == null ? void 0 : b.value;
  return g !== void 0 && v !== void 0 && g < v ? q("div", { class: "product-price", children: [n("span", { class: "regular-price-normal", children: n(D, { amount: g, currency: a }) }), n("span", { class: "special-price-crossed", children: n(D, { amount: v, currency: a }) })] }) : n(D, { amount: v, currency: a });
}, j = (e) => typeof e == "number" && Number.isFinite(e), Ce = ({ product: e }) => {
  var t, l, o, u, h, S, _, w, b, a, g, v, A, C, E, B, L, H, N, T, i, f, x, m;
  const s = (u = (o = (l = (t = e.priceRange) == null ? void 0 : t.minimum) == null ? void 0 : l.final) == null ? void 0 : o.amount) == null ? void 0 : u.value, y = (w = (_ = (S = (h = e.priceRange) == null ? void 0 : h.minimum) == null ? void 0 : S.regular) == null ? void 0 : _.amount) == null ? void 0 : w.value, d = (v = (g = (a = (b = e.priceRange) == null ? void 0 : b.maximum) == null ? void 0 : a.final) == null ? void 0 : g.amount) == null ? void 0 : v.value, k = (B = (E = (C = (A = e.priceRange) == null ? void 0 : A.maximum) == null ? void 0 : C.regular) == null ? void 0 : E.amount) == null ? void 0 : B.value;
  if (!j(s) || !j(d)) return null;
  let r = ((T = (N = (H = (L = e.priceRange) == null ? void 0 : L.minimum) == null ? void 0 : H.final) == null ? void 0 : N.amount) == null ? void 0 : T.currency) ?? ((m = (x = (f = (i = e.priceRange) == null ? void 0 : i.minimum) == null ? void 0 : f.regular) == null ? void 0 : x.amount) == null ? void 0 : m.currency) ?? "USD";
  Intl.supportedValuesOf("currency").includes(r) || (r = "USD");
  const p = j(y) && j(k);
  return !(p && (s < y || d < k)) || !(p && y === k) ? n(D, { display: "dash", minimumAmount: s, maximumAmount: d, currency: r }) : q("div", { class: "product-price", children: [n("span", { class: "regular-price-normal", children: n(D, { display: "dash", minimumAmount: s, maximumAmount: d, currency: r }) }), n("span", { class: "special-price-crossed", children: n(D, { display: "dash", minimumAmount: y, maximumAmount: k, currency: r }) })] });
}, $e = ({ routeProduct: e, scope: t, slots: l, imageWidth: o = 400, imageHeight: u = 450, skeletonCount: h = 8, showRating: S = !1, onSearchResult: _ }) => {
  const w = t === "popover" ? ve : ge, b = M({ noResults: "Search.PLP.noResults", searchError: "Search.PLP.searchError" }), [a, g] = F(null), [v, A] = F([]), [C, E] = F(!1), [B, L] = F(null);
  V(() => {
    const r = U.on("search/loading", E, { eager: !0, scope: t }), p = U.on("search/error", () => {
      L(b.searchError);
    }, { eager: !0, scope: t }), c = U.on("search/result", (P) => {
      var $, I, z;
      L((($ = P.result) == null ? void 0 : $.items.length) < 1 ? b.noResults : null), g(P.request), A((I = P.result) == null ? void 0 : I.items), _ == null || _((z = P.result) == null ? void 0 : z.items), P.request.phrase ? me(w) : he(w);
    }, { eager: !0, scope: t });
    return () => {
      r == null || r.off(), p == null || p.off(), c == null || c.off();
    };
  }, []);
  const H = (r, p) => {
    var c;
    const P = (c = r.target) == null ? void 0 : c.closest("a");
    if (!P || !e) return;
    const $ = new URL(P.href), I = new URL(e(p), window.location.origin);
    $.pathname === I.pathname && $.hostname === I.hostname && fe(p.sku, w);
  }, N = (r, p) => {
    var c, P, $, I;
    const z = { loading: p < 8 ? "eager" : "lazy", src: ((P = (c = r.images) == null ? void 0 : c[0]) == null ? void 0 : P.url) || "", alt: ((I = ($ = r.images) == null ? void 0 : $[0]) == null ? void 0 : I.label) || "", width: o, height: u, params: { width: o } }, Z = O(r, r.sku), G = n(oe, { class: "product-discovery-product-item__image", ...z, "aria-label": Z || "" });
    return n(R, { name: "ProductImage", slot: l == null ? void 0 : l.ProductImage, context: { product: r, defaultImageProps: z, variables: a }, children: e ? n("a", { href: e(r), "aria-label": Z, children: G }) : G });
  }, T = (r) => {
    const p = O(r);
    return n(R, { name: "ProductName", slot: l == null ? void 0 : l.ProductName, context: { product: r, variables: a }, children: e ? n("a", { href: e(r), children: p }) : p });
  }, i = (r) => {
    if (!(!S || !r.rating && !(l != null && l.ProductRating))) return n(R, { name: "ProductRating", slot: l == null ? void 0 : l.ProductRating, context: { product: r, variables: a }, children: r.rating && n(ae, { rating: r.rating.value, reviewCount: r.rating.count, size: "small", showCount: !0, valueDisplay: "value", countDisplay: "parentheses" }) });
  }, f = (r) => q("div", { children: [i(r), T(r)] }), x = (r) => {
    const p = O(r, r.sku), c = r.typename === "ComplexProductView" ? n(Ce, { product: r }) : n(Ae, { product: r });
    return n(R, { name: "ProductPrice", slot: l == null ? void 0 : l.ProductPrice, context: { product: r, variables: a }, children: e ? n("a", { href: e(r), "aria-label": p, children: c }) : c });
  }, m = (r) => n(R, { name: "ProductActions", slot: l == null ? void 0 : l.ProductActions, context: { product: r, variables: a } }), s = () => n(R, { name: "NoResults", slot: l == null ? void 0 : l.NoResults, context: { error: B, variables: a }, children: B && n(pe, { alertMessage: B }) }), y = () => n(X, { imageWidth: o, imageHeight: u, productList: Array.from({ length: h }).map((r, p) => n(Q, { initialized: !1 }, p)) }), d = () => n(R, { name: "Header", slot: l == null ? void 0 : l.Header, context: { products: v, variables: a } }), k = () => n(R, { name: "Footer", slot: l == null ? void 0 : l.Footer, context: { products: v, variables: a } });
  return n("div", { children: C ? y() : B ? s() : n(X, { header: d(), footer: k(), imageWidth: o, imageHeight: u, productList: v.map((r, p) => n(Q, { image: N(r, p), titleNode: f(r), price: x(r), actionButton: l != null && l.ProductActions ? m(r) : void 0, onClick: (c) => H(c, r), initialized: !0 }, r.id || r.sku || p)) }) });
};
$e.displayName = "SearchResults";
/*! Copyright 2026 Adobe
All Rights Reserved. */
const Be = ({ scope: e, onSortChange: t }) => {
  const l = M({ sortLabel: "Search.SortBy.title", lowToHigh: "Search.SortBy.lowToHigh", highToLow: "Search.SortBy.highToLow", relevance: "Search.SortBy.relevance", position: "Search.SortBy.position", name: "Search.SortBy.name", price: "Search.SortBy.price" }), [o, u] = F([]), [h, S] = F("relevance_DESC"), [_, w] = F({});
  V(() => {
    const a = U.on("search/result", (g) => {
      var v, A;
      if (w(g.request), (A = (v = g.result) == null ? void 0 : v.metadata) != null && A.sortableAttributes && (u([...g.result.metadata.sortableAttributes]), g.request.sort)) {
        const C = Ie(g.request.sort);
        C && S(C);
      }
    }, { eager: !0, scope: e });
    return () => {
      a == null || a.off();
    };
  }, [e]);
  const b = async (a) => {
    t == null || t(a[0]), W({ ..._, sort: a, currentPage: 1 }, { scope: e });
  };
  return n(ce, { required: !0, "aria-label": l.sortLabel, floatingLabel: l.sortLabel, ...De(o, l), value: h, handleSelect: (a) => {
    const { value: g } = a.target, v = Le(g);
    b(v);
  } });
};
function De(e, t) {
  const l = { relevance: t.relevance, position: t.position, name: t.name, price: t.price }, o = [];
  return e.forEach((u, h) => {
    const S = l[u.attribute] || u.label;
    u.bidirectional ? o.splice(h + o.length, 0, { text: `${S}: ${t.lowToHigh}`, value: `${u.attribute}_ASC` }, { text: `${S}: ${t.highToLow}`, value: `${u.attribute}_DESC` }) : o.splice(h + o.length, 0, { text: S, value: `${u.attribute}_DESC` });
  }), { options: o };
}
function Le(e) {
  const t = e.lastIndexOf("_");
  return [{ attribute: e.substring(0, t), direction: e.substring(t + 1) === "ASC" ? "ASC" : "DESC" }];
}
function Ie(e) {
  return e.length > 0 && e[0] ? `${e[0].attribute}_${e[0].direction}` : "";
}
Be.displayName = "SortBy";
/*! Copyright 2026 Adobe
All Rights Reserved. */
(function(e, t) {
  try {
    if (typeof document < "u") {
      const l = t.styleId;
      if (document.querySelector(`style[data-dropin="${l}"]`)) return;
      const o = document.createElement("style");
      for (const h in t.attributes) o.setAttribute(h, t.attributes[h]);
      o.setAttribute("data-dropin", l), o.appendChild(document.createTextNode(e));
      const u = document.querySelector('style[data-dropin="sdk"]');
      if (u) u.after(o);
      else {
        const h = document.querySelector('link[rel="stylesheet"], style');
        h ? h.before(o) : document.head.append(o);
      }
    }
  } catch (l) {
    console.error("dropin-styles (injectCodeFunction)", l);
  }
})(".product-discovery-facet-list{display:flex;flex-direction:column;width:100%}.product-discovery-facet-list__selected-filters{display:flex;flex-direction:row;flex-wrap:wrap;row-gap:var(--spacing-xxsmall);padding:0 0 var(--spacing-xxsmall) 0}.product-discovery-facet-list__selected-filters button{padding:0 var(--spacing-xxsmall);margin:0 var(--spacing-xxsmall);border-radius:var(--shape-border-radius-2)}.product-discovery-facet-list__selected-filters .dropin-price-range .dropin-price--small.dropin-price--bold{font:var(--type-button-2-font)}.product-discovery-facet-list__facet-options{text-align:left}.product-discovery-facet-list__facet-options button{padding:0}.product-discovery-facet-list__facet-options .dropin-radio-button{padding:var(--spacing-xxsmall) 0}.product-discovery-facet-list__facet-options--hidden{display:none}.product-discovery-facet-list .dropin-divider{margin:var(--spacing-xsmall) 0 var(--spacing-xsmall) 0}.product-discovery-product-list{container-type:inline-size;display:flex;flex-direction:column;width:100%}.product-discovery-product-list__container{display:flex;flex-direction:column;width:100%}.product-discovery-product-list__grid{display:grid;grid-template-columns:1fr;gap:var(--spacing-small)}.product-discovery-product-list__grid .dropin-product-item-card{margin:unset;width:100%}.product-discovery-product-list__grid .dropin-product-item-card img,.product-discovery-product-list__grid .dropin-product-item-card__skeleton__image{aspect-ratio:var(--imageWidth) / var(--imageHeight);max-height:unset;height:unset}.product-discovery-product-list [data-slot=ProductRating] .dropin-star-rating{margin-bottom:var(--spacing-xsmall)}.product-discovery-product-list .product-price{display:flex;flex-wrap:wrap;align-items:center;gap:var(--spacing-xsmall)}.product-discovery-product-list .special-price-crossed{text-decoration:line-through;opacity:.5}@container (min-width: 600px){.product-discovery-product-list__grid{grid-template-columns:repeat(2,1fr)}}@container (min-width: 900px){.product-discovery-product-list__grid{grid-template-columns:repeat(3,1fr)}}@container (min-width: 1200px){.product-discovery-product-list__grid{grid-template-columns:repeat(4,1fr)}}.product-discovery-search-alert-message__wrapper{display:flex;flex-direction:column;justify-content:center;width:100%;min-height:300px}.product-discovery-search-alert-message__content{display:flex;justify-content:center}.product-discovery-facet{padding-block:var(--spacing-small)}.product-discovery-facet:not(.product-discovery-facet--last){border-bottom:1px solid var(--color-neutral-400)}.product-discovery-facet__header{display:block;margin-block-end:var(--spacing-xsmall)}.product-discovery-facet__header :where(h1,h2,h3,h4,h5,h6){margin:0;font:inherit;font-weight:inherit}.product-discovery-facet__bucket .dropin-price-range .dropin-price--small.dropin-price--bold{font:var(--type-body-2-default-font)}.product-discovery-facet__bucket .dropin-radio-button__label:before{margin-right:var(--spacing-xsmall)}", { styleId: "storefront-product-discovery" });
export {
  Pe as Facets,
  Re as Pagination,
  $e as SearchResults,
  Be as SortBy
};
//# sourceMappingURL=containers.js.map
