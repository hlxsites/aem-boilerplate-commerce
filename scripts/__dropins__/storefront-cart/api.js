/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as g}from"@dropins/tools/event-bus.js";import{Initializer as Ne,merge as Pe}from"@dropins/tools/lib.js";import{CART_FRAGMENT as N}from"./fragments.js";import{FetchGraphQL as Ue}from"@dropins/tools/fetch-graphql.js";function xe(e){const t=document.cookie.split(";");for(let n=0;n<t.length;n++){const r=t[n].trim();if(r.indexOf(`${e}=`)===0)return r.substring(e.length+1)}return null}const H="DROPIN__CART__CART__AUTHENTICATED";function Ge(e){e?sessionStorage.setItem("DROPIN__CART__CART__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__CART__DATA")}function w(){const e=sessionStorage.getItem("DROPIN__CART__CART__DATA");return e?JSON.parse(e):null}function Hr(e){e?sessionStorage.setItem("DROPIN__CART__SHIPPING__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__SHIPPING__DATA")}function $e(e){e?localStorage.setItem(H,"true"):localStorage.removeItem(H)}function Me(){return localStorage.getItem(H)==="true"}const Fe={cartId:null,authenticated:Me()},p=new Proxy(Fe,{set(e,t,n){var r;if(e[t]=n,t==="cartId"){if(n===p.cartId)return!0;if(n===null)return document.cookie="DROPIN__CART__CART-ID=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/",!0;const i=(r=p.config)==null?void 0:r.cartExpiresInDays;i||console.warn('Missing "expiresInDays" config. Cookie expiration will default to 30 days.');const c=new Date;c.setDate(c.getDate()+(i??30)),document.cookie=`DROPIN__CART__CART-ID=${n}; expires=${c.toUTCString()}; path=/`}return t==="authenticated"&&$e(n),!0},get(e,t){return t==="cartId"?xe("DROPIN__CART__CART-ID"):e[t]}}),Te=new Ne({init:async e=>{const t={disableGuestCart:!1,...e};Te.config.setConfig(t),V().catch(console.error)},listeners:()=>[g.on("authenticated",e=>{p.authenticated&&!e?g.emit("cart/reset",void 0):e&&!p.authenticated&&(p.authenticated=e,V().catch(console.error))},{eager:!0}),g.on("locale",async e=>{e!==p.locale&&(p.locale=e,V().catch(console.error))}),g.on("cart/reset",()=>{Re().catch(console.error),g.emit("cart/data",null)}),g.on("cart/data",e=>{Ge(e)}),g.on("checkout/updated",e=>{!e||(e==null?void 0:e.type)==="quote"||Ce().catch(console.error)}),g.on("requisitionList/alert",()=>{Ce().catch(console.error)})]}),W=Te.config,{setEndpoint:Xr,setFetchGraphQlHeader:jr,removeFetchGraphQlHeader:Wr,setFetchGraphQlHeaders:Yr,fetchGraphQl:I,getConfig:Kr}=new Ue().getMethods(),ye=e=>{const t=new Set;return e.forEach(n=>{n==null||n.split(`
`).forEach(r=>{const i=r.trim();i&&t.add(i)})}),Array.from(t)},ke=e=>e.flatMap(({uid:t,errors:n})=>{const r=new Set;return(n??[]).flatMap(({message:i})=>{const c=ye([i]).filter(u=>!r.has(u));return c.forEach(u=>r.add(u)),c.length?[{uid:t,text:c.join(`
`)}]:[]})});function qe(e){const t=[];for(const n of e??[]){const r=String((n==null?void 0:n.uid)??"");if(!r)continue;const i=((n==null?void 0:n.options)??[]).filter(Boolean).map(c=>{var u,o;return{uid:String(c.uid??""),label:String(c.label??((u=c.product)==null?void 0:u.name)??((o=c.product)==null?void 0:o.sku)??""),isDefault:!!c.is_default}}).filter(c=>c.uid.length>0);i.length&&t.push({uid:r,title:String(n.title??""),required:!!n.required,position:typeof n.position=="number"?n.position:void 0,values:i})}return t}function Le(e){var r,i;const t=(r=e==null?void 0:e.configurable_options)!=null&&r.length?e.configurable_options.map(c=>({uid:c.uid,attributeUid:c.attribute_uid??c.uid??"",label:c.label??"",values:(c.values??[]).map(u=>({uid:u.uid??"",label:u.label??""}))})):void 0,n=(i=e==null?void 0:e.items)!=null&&i.length&&Array.isArray(e.items)?qe(e.items):void 0;return{sku:(e==null?void 0:e.sku)??"",parentSku:(e==null?void 0:e.parent_sku)??(e==null?void 0:e.parentSku)??void 0,name:(e==null?void 0:e.name)??(e==null?void 0:e.sku)??"",typeName:e==null?void 0:e.__typename,thumbnail:e!=null&&e.thumbnail?{url:e.thumbnail.url,label:e.thumbnail.label}:null,configurableOptions:t,bundleItems:n!=null&&n.length?n:void 0}}function X(e){return e!=null&&e.length?e.map(t=>({ruleId:t.rule_id,ruleLabel:t.rule_label!=null&&String(t.rule_label).trim()!==""?String(t.rule_label).trim():void 0,giftQty:t.gift_qty??1,availableSkus:t.available_skus??[],products:(t.products??[]).map(Le)})):[]}function Y(e){return typeof e.is_salable=="boolean"?e.is_salable:typeof e.is_available=="boolean"?e.is_available:!0}function D(e){var n,r,i,c,u,o,s,l,a,_,d,f,m,b,h,v;if(!e)return null;const t={appliedGiftCards:((n=e==null?void 0:e.applied_gift_cards)==null?void 0:n.map(C=>{var $,M,F;const T={code:C.code??"",appliedBalance:{value:C.applied_balance.value??0,currency:C.applied_balance.currency??"USD"},currentBalance:{value:C.current_balance.value??0,currency:C.current_balance.currency??"USD"},expirationDate:C.expiration_date??""},P=($=T==null?void 0:T.currentBalance)==null?void 0:$.value,R=(M=T==null?void 0:T.appliedBalance)==null?void 0:M.value,O=(F=T==null?void 0:T.currentBalance)==null?void 0:F.currency,q=P-R>0?P-R:0;return{...T,giftCardBalance:{value:q,currency:O}}}))??[],id:e.id,totalQuantity:rr(e),totalUniqueItems:e.itemsV2.items.length,totalGiftOptions:we((r=e==null?void 0:e.prices)==null?void 0:r.gift_options),giftReceiptIncluded:(e==null?void 0:e.gift_receipt_included)??!1,printedCardIncluded:(e==null?void 0:e.printed_card_included)??!1,cartGiftWrapping:((i=e==null?void 0:e.available_gift_wrappings)==null?void 0:i.map(C=>{var T,P,R,O,G;return{design:C.design??"",uid:C.uid,selected:((T=e==null?void 0:e.gift_wrapping)==null?void 0:T.uid)===C.uid,image:{url:((P=C==null?void 0:C.image)==null?void 0:P.url)??"",label:((R=C.image)==null?void 0:R.label)??""},price:{currency:((O=C==null?void 0:C.price)==null?void 0:O.currency)??"USD",value:((G=C==null?void 0:C.price)==null?void 0:G.value)??0}}}))??[],giftMessage:{senderName:((c=e==null?void 0:e.gift_message)==null?void 0:c.from)??"",recipientName:((u=e==null?void 0:e.gift_message)==null?void 0:u.to)??"",message:((o=e==null?void 0:e.gift_message)==null?void 0:o.message)??""},errors:We(e==null?void 0:e.itemsV2),items:le(e==null?void 0:e.itemsV2),miniCartMaxItems:le(e==null?void 0:e.itemsV2).slice(0,((s=p.config)==null?void 0:s.miniCartMaxItemsDisplay)??10),total:{includingTax:{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency},excludingTax:{value:e.prices.grand_total_excluding_tax.value,currency:e.prices.grand_total_excluding_tax.currency}},discount:se(e.prices.discounts,e.prices.grand_total.currency),subtotal:{excludingTax:{value:(l=e.prices.subtotal_excluding_tax)==null?void 0:l.value,currency:(a=e.prices.subtotal_excluding_tax)==null?void 0:a.currency},includingTax:{value:(_=e.prices.subtotal_including_tax)==null?void 0:_.value,currency:(d=e.prices.subtotal_including_tax)==null?void 0:d.currency},includingDiscountOnly:{value:(f=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:f.value,currency:(m=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:m.currency}},appliedTaxes:ae(e.prices.applied_taxes),totalTax:se(e.prices.applied_taxes,e.prices.grand_total.currency),appliedDiscounts:ae(e.prices.discounts),isVirtual:e.is_virtual,addresses:{shipping:e.shipping_addresses&&nr(e)},isGuestCart:!p.authenticated,hasOutOfStockItems:ir(e),hasFullyOutOfStockItems:or(e),appliedCoupons:e.applied_coupons,hasAvailableFreeGifts:!!(e!=null&&e.has_available_free_gifts),availableFreeGifts:X(e==null?void 0:e.available_free_gifts)};return Pe(t,(v=(h=(b=W.getConfig().models)==null?void 0:b.CartModel)==null?void 0:h.transformer)==null?void 0:v.call(h,e))}function we(e){var t,n,r,i,c,u,o,s,l,a,_,d;return{giftWrappingForItems:{value:((t=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:t.value)??0,currency:((n=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:n.currency)??"USD"},giftWrappingForItemsInclTax:{value:((r=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:r.value)??0,currency:((i=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:i.currency)??"USD"},giftWrappingForOrder:{value:((c=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:c.value)??0,currency:((u=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:u.currency)??"USD"},giftWrappingForOrderInclTax:{value:((o=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:o.value)??0,currency:((s=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:s.currency)??"USD"},printedCard:{value:((l=e==null?void 0:e.printed_card)==null?void 0:l.value)??0,currency:((a=e==null?void 0:e.printed_card)==null?void 0:a.currency)??"USD"},printedCardInclTax:{value:((_=e==null?void 0:e.printed_card_incl_tax)==null?void 0:_.value)??0,currency:((d=e==null?void 0:e.printed_card_incl_tax)==null?void 0:d.currency)??"USD"}}}function se(e,t){return e!=null&&e.length?e.reduce((n,r)=>({value:n.value+r.amount.value,currency:r.amount.currency}),{value:0,currency:t}):{value:0,currency:t}}function Qe(e,t){var n,r,i,c;return{src:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.url:((r=(n=t.configured_variant)==null?void 0:n.thumbnail)==null?void 0:r.url)||t.product.thumbnail.url,alt:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.label:((c=(i=t.configured_variant)==null?void 0:i.thumbnail)==null?void 0:c.label)||t.product.thumbnail.label}}function Be(e){var t,n,r,i;return e.__typename==="ConfigurableCartItem"?{value:(n=(t=e.configured_variant)==null?void 0:t.price_range)==null?void 0:n.maximum_price.regular_price.value,currency:(i=(r=e.configured_variant)==null?void 0:r.price_range)==null?void 0:i.maximum_price.regular_price.currency}:e.__typename==="GiftCardCartItem"?{value:e.prices.price.value,currency:e.prices.price.currency}:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency}}function me(e,t){return e!=null&&e.length&&[...e].sort((r,i)=>i.quantity-r.quantity).find(r=>t>=r.quantity)||null}function ze(e){var u,o,s;const t=e.quantity;if(e.__typename==="BundleCartItem"&&((u=e.prices)!=null&&u.row_catalog_discount))return e.prices.row_catalog_discount.amount_off>0;const n=e.__typename==="ConfigurableCartItem",r=n?(o=e.configured_variant)==null?void 0:o.price_tiers:e.product.price_tiers,i=n?(s=e.configured_variant)==null?void 0:s.price_range:e.product.price_range,c=me(r,t);return c?c.discount.amount_off>0:(i==null?void 0:i.maximum_price.discount.amount_off)>0}function Ve(e){var t,n,r;return{senderName:((t=e==null?void 0:e.gift_message)==null?void 0:t.from)??"",recipientName:((n=e==null?void 0:e.gift_message)==null?void 0:n.to)??"",message:((r=e==null?void 0:e.gift_message)==null?void 0:r.message)??""}}function He(e){return{currency:(e==null?void 0:e.currency)??"USD",value:(e==null?void 0:e.value)??0}}function Xe(e){var r,i;const t=(r=e==null?void 0:e.product)==null?void 0:r.discounts;if(Array.isArray(t)&&t.length>0)return t;const n=(i=e==null?void 0:e.prices)==null?void 0:i.discounts;if(Array.isArray(n)&&n.length>0)return n}function Ie(e){if(!(e!=null&&e.is_free_gift))return!1;const t=Xe(e);return Array.isArray(t)&&t.length>0}function L(e,t,n="unit"){var i,c;const r=t.currency??"USD";if(!(e!=null&&e.is_free_gift))return{value:t.value,currency:t.currency??"USD"};if(Ie(e)){if(n==="unit")return{value:Number(t.value??0),currency:r};const u=Number(t.value??0),o=Number(((c=(i=e.prices)==null?void 0:i.original_row_total)==null?void 0:c.value)??NaN);return Number.isFinite(o)&&u===o?{value:0,currency:r}:{value:u,currency:r}}return{value:0,currency:r}}function le(e){var n;if(!((n=e==null?void 0:e.items)!=null&&n.length))return[];const t=p.config;return e.items.map(r=>{var a,_,d,f,m,b,h,v,C,T,P,R,O,G,q,$,M,F,J,Z,ee,re,te;const i=!!(r!=null&&r.is_free_gift)&&Ie(r)&&Number(((_=(a=r.prices)==null?void 0:a.row_total)==null?void 0:_.value)??NaN)===Number(((f=(d=r.prices)==null?void 0:d.original_row_total)==null?void 0:f.value)??NaN),c=L(r,r.prices.row_total,"line"),u=i?{value:0,currency:((m=r.prices.row_total_including_tax)==null?void 0:m.currency)??((b=r.prices.row_total)==null?void 0:b.currency)??"USD"}:L(r,r.prices.row_total_including_tax,"line"),o=Y(r),s=!!((h=r.backorder_message)!=null&&h.trim()),l=r.__typename==="BundleCartItem"?Je(r.bundle_options):null;return{giftWrappingAvailable:((v=r==null?void 0:r.product)==null?void 0:v.gift_wrapping_available)??!1,giftWrappingPrice:He((C=r==null?void 0:r.product)==null?void 0:C.gift_wrapping_price),giftMessage:Ve(r),productGiftWrapping:((T=r==null?void 0:r.available_gift_wrapping)==null?void 0:T.map(y=>{var ne,ie,ce,oe,ue;return{design:y.design??"",uid:y.uid,selected:((ne=r.gift_wrapping)==null?void 0:ne.uid)===y.uid,image:{url:((ie=y==null?void 0:y.image)==null?void 0:ie.url)??"",label:((ce=y.image)==null?void 0:ce.label)??""},price:{currency:((oe=y==null?void 0:y.price)==null?void 0:oe.currency)??"USD",value:((ue=y==null?void 0:y.price)==null?void 0:ue.value)??0}}}))??[],itemType:r.__typename,uid:r.uid,giftMessageAvailable:je(r.product.gift_message_available),url:{urlKey:r.product.url_key,categories:r.product.categories.map(y=>y.url_key)},canonicalUrl:r.product.canonical_url,categories:r.product.categories.map(y=>y.name),priceTiers:r.__typename==="ConfigurableCartItem"?((R=(P=r.configured_variant)==null?void 0:P.price_tiers)==null?void 0:R.map(y=>y))||[]:((O=r.product.price_tiers)==null?void 0:O.map(y=>y))||[],quantity:r.quantity,sku:sr(r),topLevelSku:r.product.sku,name:r.product.name,image:Qe(t,r),price:L(r,r.prices.price,"unit"),taxedPrice:L(r,r.prices.price_including_tax,"unit"),fixedProductTaxes:r.prices.fixed_product_taxes,rowTotal:c,rowTotalIncludingTax:u,links:tr(r.links),total:{value:(G=r.prices.original_row_total)==null?void 0:G.value,currency:(q=r.prices.original_row_total)==null?void 0:q.currency},discount:{value:r.prices.total_item_discount.value,currency:r.prices.total_item_discount.currency,label:($=r.prices.discounts)==null?void 0:$.map(y=>y.label)},regularPrice:Be(r),originalItemPrice:{value:(M=r.prices.original_item_price)==null?void 0:M.value,currency:(F=r.prices.original_item_price)==null?void 0:F.currency},discounted:ze(r),isFreeGift:!!r.is_free_gift,bundleOptions:r.__typename==="BundleCartItem"?Ye(r.bundle_options):null,bundleOptionsUIDs:r.__typename==="BundleCartItem"?Ke(r.bundle_options):null,...l?{bundleOptionQuantities:l}:{},selectedOptions:(J=_e(r.configurable_options))==null?void 0:J.options,selectedOptionsUIDs:(Z=_e(r.configurable_options))==null?void 0:Z.uids,customizableOptions:er(r.customizable_options),customizableOptionEntries:Ze(r.customizable_options),sender:r.__typename==="GiftCardCartItem"?r.sender_name:null,senderEmail:r.__typename==="GiftCardCartItem"?r.sender_email:null,recipient:r.__typename==="GiftCardCartItem"?r.recipient_name:null,recipientEmail:r.__typename==="GiftCardCartItem"?r.recipient_email:null,message:r.__typename==="GiftCardCartItem"?r.message:null,discountedTotal:{value:c.value,currency:c.currency},onlyXLeftInStock:r.__typename==="ConfigurableCartItem"?(ee=r.configured_variant)==null?void 0:ee.only_x_left_in_stock:r.product.only_x_left_in_stock,lowInventory:o&&r.product.only_x_left_in_stock!=null,insufficientQuantity:!s&&(r.__typename==="ConfigurableCartItem"?r.configured_variant:r.product).stock_status==="IN_STOCK"&&!o,outOfStock:!s&&r.product.stock_status==="OUT_OF_STOCK"&&!o,...(re=r.backorder_message)!=null&&re.trim()?{backorderMessage:r.backorder_message.trim()}:{},...!o&&((te=r.not_available_message)!=null&&te.trim())?{notAvailableMessage:r.not_available_message.trim()}:{},stockLevel:cr(r),discountPercentage:ur(r),savingsAmount:lr(r),productAttributes:ar(r)}})}function je(e){switch(+e){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}}function We(e){const t=ke((e==null?void 0:e.items)??[]);return t.length?t:null}function ae(e){return e!=null&&e.length?e.map(t=>({amount:{value:t.amount.value,currency:t.amount.currency},label:t.label,coupon:t.coupon})):[]}function Ye(e){const t=e==null?void 0:e.map(r=>({uid:r==null?void 0:r.uid,label:r==null?void 0:r.label,value:((r==null?void 0:r.values)??[]).map(i=>{if(!i)return"";const c=i.label;return c?typeof i.quantity=="number"&&Number.isFinite(i.quantity)&&i.quantity>0&&i.quantity!==1?`${i.quantity} x ${c}`:c:c??""}).join(", ")})),n={};return t==null||t.forEach(r=>{n[r.label]=r.value}),Object.keys(n).length>0?n:null}function Ke(e){if(!(e!=null&&e.length))return null;const t=[];return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&t.push(r.uid)})}),t.length>0?t:null}function Je(e){if(!(e!=null&&e.length))return null;const t={};return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&typeof r.quantity=="number"&&Number.isFinite(r.quantity)&&r.quantity>0&&(t[r.uid]=r.quantity)})}),Object.keys(t).length>0?t:null}function _e(e){const t=e==null?void 0:e.map(i=>({uid:i.configurable_product_option_uid,label:i.option_label,value:i.value_label,valueUid:i.configurable_product_option_value_uid})),n={},r={};return t==null||t.forEach(i=>{n[i.label]=i.value,r[i.label]=i.valueUid}),{options:Object.keys(n).length>0?n:null,uids:Object.keys(r).length>0?r:null}}function Ze(e){if(e!=null&&e.length)return e.map(t=>({uid:t.customizable_option_uid,label:t.label,type:t.type,values:(t.values??[]).map(n=>({uid:n.customizable_option_value_uid,label:n.label,value:n.value}))}))}function er(e){const t=e==null?void 0:e.map(r=>({uid:r.customizable_option_uid,label:r.label,type:r.type,values:r.values.map(i=>({uid:i.customizable_option_value_uid,label:i.label,value:i.value}))})),n={};return t==null||t.forEach(r=>{var i;switch(r.type){case"field":case"area":case"date_time":n[r.label]=r.values[0].value;break;case"radio":case"drop_down":n[r.label]=r.values[0].label;break;case"multiple":case"checkbox":n[r.label]=r.values.reduce((c,u)=>c?`${c}, ${u.label}`:u.label,"");break;case"file":{const c=new DOMParser,u=r.values[0].value,s=((i=c.parseFromString(u,"text/html").querySelector("a"))==null?void 0:i.textContent)||"";n[r.label]=s;break}}}),n}function rr(e){var t,n;return((t=p.config)==null?void 0:t.cartSummaryDisplayTotal)===0?e.itemsV2.items.length:((n=p.config)==null?void 0:n.cartSummaryDisplayTotal)===1?e.total_quantity:e.itemsV2.items.length}function tr(e){return(e==null?void 0:e.length)>0?{count:e.length,result:e.map(t=>t.title).join(", ")}:null}function nr(e){var t,n,r,i;return(t=e.shipping_addresses)!=null&&t.length?(n=e.shipping_addresses)==null?void 0:n.map(c=>({countryCode:c.country.code,zipCode:c.postcode,regionCode:c.region.code})):(r=e.addresses)!=null&&r.length?(i=e.addresses)==null?void 0:i.filter(c=>c.default_shipping).map(c=>{var u;return c.default_shipping&&{countryCode:c.country_code,zipCode:c.postcode,regionCode:(u=c.region)==null?void 0:u.region_code}}):null}function ir(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var i;return(i=r.backorder_message)!=null&&i.trim()?!1:!Y(r)})}function cr(e){return e.not_available_message?e.product.quantity!=null?e.product.quantity:"noNumber":null}function or(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var i,c;return!((i=r.backorder_message)!=null&&i.trim())&&!Y(r)&&((c=r==null?void 0:r.product)==null?void 0:c.stock_status)==="OUT_OF_STOCK"})}function ur(e){var i,c,u,o,s,l,a,_,d,f;const t=e.quantity;if(e.__typename==="BundleCartItem"){const m=(c=(i=e.prices)==null?void 0:i.catalog_discount)==null?void 0:c.percent_off;return m>0?Math.round(m):void 0}const n=me(e.product.price_tiers,t);if(n)return Math.round(n.discount.percent_off);let r;if(e.__typename==="ConfigurableCartItem"?r=(l=(s=(o=(u=e==null?void 0:e.configured_variant)==null?void 0:u.price_range)==null?void 0:o.maximum_price)==null?void 0:s.discount)==null?void 0:l.percent_off:r=(f=(d=(_=(a=e==null?void 0:e.product)==null?void 0:a.price_range)==null?void 0:_.maximum_price)==null?void 0:d.discount)==null?void 0:f.percent_off,r!==0)return Math.round(r)}function sr(e){var t;return e.__typename==="ConfigurableCartItem"?e.configured_variant.sku:((t=e.product)==null?void 0:t.variantSku)||e.product.sku}function lr(e){var r,i,c,u,o,s;const t=((i=(r=e==null?void 0:e.prices)==null?void 0:r.original_row_total)==null?void 0:i.value)-((u=(c=e==null?void 0:e.prices)==null?void 0:c.row_total)==null?void 0:u.value),n=(s=(o=e==null?void 0:e.prices)==null?void 0:o.row_total)==null?void 0:s.currency;if(t!==0)return{value:t,currency:n}}function ar(e){var t,n,r;return(r=(n=(t=e==null?void 0:e.product)==null?void 0:t.custom_attributesV2)==null?void 0:n.items)==null?void 0:r.map(i=>{const c=i.code.split("_").map(u=>u.charAt(0).toUpperCase()+u.slice(1)).join(" ");return{...i,code:c}})}function _r(e){var r,i;if(!e)return null;const t=c=>{switch(c){case 1:return"EXCLUDING_TAX";case 2:return"INCLUDING_TAX";case 3:return"INCLUDING_EXCLUDING_TAX";default:return"EXCLUDING_TAX"}},n=c=>{switch(+c){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}};return{displayMiniCart:e.minicart_display,miniCartMaxItemsDisplay:e.minicart_max_items,cartExpiresInDays:e.cart_expires_in_days,cartSummaryDisplayTotal:e.cart_summary_display_quantity,cartSummaryMaxItems:e.max_items_in_order_summary,defaultCountry:e.default_country,categoryFixedProductTaxDisplaySetting:e.category_fixed_product_tax_display_setting,productFixedProductTaxDisplaySetting:e.product_fixed_product_tax_display_setting,salesFixedProductTaxDisplaySetting:e.sales_fixed_product_tax_display_setting,shoppingCartDisplaySetting:{zeroTax:e.shopping_cart_display_zero_tax,subtotal:t(e.shopping_cart_display_subtotal),price:t(e.shopping_cart_display_price),shipping:t(e.shopping_cart_display_shipping),fullSummary:e.shopping_cart_display_full_summary,grandTotal:e.shopping_cart_display_grand_total,taxGiftWrapping:e.shopping_cart_display_tax_gift_wrapping},useConfigurableParentThumbnail:e.configurable_thumbnail_source==="parent",allowGiftWrappingOnOrder:n(e==null?void 0:e.allow_gift_wrapping_on_order),allowGiftWrappingOnOrderItems:n(e==null?void 0:e.allow_gift_wrapping_on_order_items),allowGiftMessageOnOrder:n(e==null?void 0:e.allow_order),allowGiftMessageOnOrderItems:n(e==null?void 0:e.allow_items),allowGiftReceipt:!!+(e==null?void 0:e.allow_gift_receipt),allowPrintedCard:!!+(e==null?void 0:e.allow_printed_card),printedCardPrice:{currency:((r=e==null?void 0:e.printed_card_priceV2)==null?void 0:r.currency)??"",value:((i=e==null?void 0:e.printed_card_priceV2)==null?void 0:i.value)!=null?+e.printed_card_priceV2.value:0},cartGiftWrapping:t(+e.cart_gift_wrapping),cartPrintedCard:t(+e.cart_printed_card)}}const E=e=>{const t=e.findIndex(({extensions:c})=>(c==null?void 0:c.category)==="graphql-authorization")>-1,n=e.findIndex(({path:c,extensions:u})=>(u==null?void 0:u.category)==="graphql-no-such-entity"&&!(c!=null&&c.includes("applyCouponsToCart")))>-1,r=ye(e.map(c=>c.message)).join(" "),i=e.findIndex(({path:c,extensions:u})=>(u==null?void 0:u.category)==="graphql-input"&&(c==null?void 0:c.includes("cart")))>-1;if(t||n||i)return Re(),console.error(r),null;throw Error(r)},he=`
  mutation ADD_PRODUCTS_TO_CART_MUTATION(
      $cartId: String!, 
      $cartItems: [CartItemInput!]!,
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
    ) {
    addProductsToCart(
      cartId: $cartId
      cartItems: $cartItems
    ) {
      cart {
        ...CART_FRAGMENT
      }
      user_errors {
        code
        message
      }
    }
  }
    
  ${N}
`;function Q(e){const{cart:t,locale:n="en-US"}=e;return{id:t.id,items:Ee(t.items,n),prices:{subtotalExcludingTax:t.subtotal.excludingTax,subtotalIncludingTax:t.subtotal.includingTax},totalQuantity:t.totalUniqueItems,possibleOnepageCheckout:void 0,giftMessageSelected:void 0,giftWrappingSelected:void 0,source:void 0}}function Ee(e,t){return e.map(n=>({canApplyMsrp:!1,formattedPrice:pr(t,n.price.currency,n.price.value),id:n.uid,prices:{price:n.price,discount:n.discount&&n.discount.value!==void 0?{value:n.discount.value,currency:n.discount.currency}:void 0},product:{productId:n.uid,name:n.name,sku:n.sku,topLevelSku:n.topLevelSku,specialToDate:void 0,specialFromDate:void 0,newToDate:void 0,newFromDate:void 0,createdAt:void 0,updatedAt:void 0,manufacturer:void 0,countryOfManufacture:void 0,categories:n.categories,productType:n.itemType,pricing:{regularPrice:n.regularPrice.value,minimalPrice:void 0,maximalPrice:void 0,specialPrice:dr(n),tierPricing:void 0,currencyCode:n.regularPrice.currency},canonicalUrl:n.canonicalUrl,mainImageUrl:n.image.src,image:{src:n.image.src,alt:n.image.alt}},configurableOptions:n.selectedOptions?Object.entries(n.selectedOptions).map(([r,i],c)=>({id:c+1,optionLabel:r,valueId:c+1,valueLabel:i})):[],bundleOptions:n.bundleOptions?Object.entries(n.bundleOptions).map(([r,i],c)=>({id:(c+1).toString(),optionLabel:r,valueId:c+1,valueLabel:i})):[],customizableOptions:n.customizableOptions?Object.entries(n.customizableOptions).map(([r,i],c)=>({id:(c+1).toString(),optionLabel:r,valueId:c+1,valueLabel:i})):[],quantity:n.quantity,selectedOptions:(()=>{const r={...n.selectedOptions,...n.bundleOptions,...n.customizableOptions};return Object.keys(r).length>0?r:void 0})()}))}function pr(e,t,n){const r=e.replace("_","-");return new Intl.NumberFormat(r,{style:"currency",currency:t}).format(n)}function dr(e){var t;if(e.discounted)return(t=e.price)==null?void 0:t.value}const A={SHOPPING_CART_CONTEXT:"shoppingCartContext",PRODUCT_CONTEXT:"productContext",CHANGED_PRODUCTS_CONTEXT:"changedProductsContext",CHANNEL_CONTEXT:"channelContext"},U={OPEN_CART:"open-cart",ADD_TO_CART:"add-to-cart",REMOVE_FROM_CART:"remove-from-cart",SHOPPING_CART_VIEW:"shopping-cart-view",INITIATE_CHECKOUT:"initiate-checkout"};function K(){return window.adobeDataLayer=window.adobeDataLayer||[],window.adobeDataLayer}function S(e,t){const n=K();n.push({[e]:null}),n.push({[e]:t})}function B(e,t){K().push(r=>{const i=r.getState?r.getState():{};r.push({event:e,eventInfo:{...i,...t}})})}function fr(){return{_id:"https://ns.adobe.com/xdm/channels/web",_type:"https://ns.adobe.com/xdm/channel-types/web"}}function z(){S(A.CHANNEL_CONTEXT,fr())}function gr(e,t,n){const r=Q({cart:e,locale:n});z(),S(A.SHOPPING_CART_CONTEXT,{...r});const i=Ee(t,n);S(A.CHANGED_PRODUCTS_CONTEXT,{items:i}),B(U.OPEN_CART),i.forEach(c=>{S(A.PRODUCT_CONTEXT,c.product),k(r,[c],U.ADD_TO_CART)})}function Cr(e,t){const n=Q({cart:e,locale:t});z(),S(A.SHOPPING_CART_CONTEXT,{...n}),B(U.SHOPPING_CART_VIEW)}function k(e,t,n){const r={items:t};z(),S(A.SHOPPING_CART_CONTEXT,{...e}),S(A.CHANGED_PRODUCTS_CONTEXT,{...r}),B(n)}function x(e,t,n){const r=Q({cart:e,locale:n}),i=r.items,c=K(),u=c.getState?c.getState():{},{shoppingCartContext:{items:o=[]}={}}=u;t.forEach(s=>{const l=o.find(_=>_.id===s.uid),a=i.find(_=>_.id===s.uid);!a&&!l||(!l&&a?(S(A.PRODUCT_CONTEXT,a.product),k(r,[a],U.ADD_TO_CART)):l&&!a?(S(A.PRODUCT_CONTEXT,l.product),k(r,[l],U.REMOVE_FROM_CART)):a.quantity>l.quantity?(S(A.PRODUCT_CONTEXT,a.product),k(r,[a],U.ADD_TO_CART)):(S(A.PRODUCT_CONTEXT,a.product),k(r,[a],U.REMOVE_FROM_CART)))})}function Jr(e,t){const n=Q({cart:e,locale:t});z(),S(A.SHOPPING_CART_CONTEXT,{...n}),B(U.INITIATE_CHECKOUT)}const Zr=async e=>{const t=p.cartId||await Oe().then(n=>n);return I(he,{variables:{cartId:t,cartItems:e.map(({sku:n,parentSku:r,quantity:i,optionsUIDs:c,enteredOptions:u,customFields:o})=>({sku:n,parent_sku:r,quantity:i,selected_options:c,entered_options:u,...o||{}}))}}).then(({errors:n,data:r})=>{var s;const i=[...((s=r==null?void 0:r.addProductsToCart)==null?void 0:s.user_errors)??[],...n??[]];if(i.length>0)return E(i);const c=D(r.addProductsToCart.cart),u=w(),o=(u==null?void 0:u.items)||[];if(g.emit("cart/updated",c),g.emit("cart/data",c),c){const l=c.items.filter(_=>!o.some(d=>d.sku===_.sku)),a=c.items.filter(_=>{const d=o.find(f=>f.sku===_.sku);return d&&_.quantity!==d.quantity});l.length>0&&g.emit("cart/product/added",l),a.length>0&&g.emit("cart/product/updated",a)}if(c){const l=c.items.filter(d=>e.some(({sku:f})=>f.toUpperCase()===d.topLevelSku.toUpperCase())),a=!u||(u.totalQuantity??0)===0,_=(c.totalQuantity??0)>0;a&&_?gr(c,l,p.locale??"en-US"):x(c,l,p.locale??"en-US")}return c})},Tr=`
  fragment CUSTOMER_FRAGMENT on Customer {
    addresses {
      default_shipping
      country_code
      postcode
      region {
        region
        region_code
        region_id
      }
    }
  }
`,yr=`
  query GUEST_CART_QUERY(
      $cartId: String!,
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
    ) {

    cart(cart_id: $cartId){
      ...CART_FRAGMENT
    }
  }

  ${N}
`,mr=`
  query CUSTOMER_CART_QUERY(
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
    ) {
     
    customer {
      ...CUSTOMER_FRAGMENT
    }

    cart: customerCart {
      ...CART_FRAGMENT
    }
  }

  ${Tr}
  ${N}
`,j=async()=>{const e=p.authenticated,t=p.cartId;if(e)return I(mr,{method:"POST"}).then(({errors:n,data:r})=>{if(n)return E(n);const i={...r.cart,...r.customer};return D(i)});if(!t)throw new Error("No cart ID found");return I(yr,{method:"POST",cache:"no-cache",variables:{cartId:t}}).then(({errors:n,data:r})=>n?E(n):D(r.cart))},Ir=`
  mutation MERGE_CARTS_MUTATION(
      $guestCartId: String!, 
      $customerCartId: String!,
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
    ) {
      mergeCarts(
        source_cart_id: $guestCartId,
        destination_cart_id: $customerCartId
      ) {
        ...CART_FRAGMENT 
      }
  }

  ${N}
`,V=async()=>{if(p.initializing)return null;p.initializing=!0,p.config||(p.config=await Rr());const e=p.authenticated?await be():await ve();return g.emit("cart/initialized",e),g.emit("cart/data",e),p.initializing=!1,e};async function be(){const e=p.cartId,t=await j();return t?(p.cartId=t.id,!e||t.id===e?t:await I(Ir,{variables:{guestCartId:e,customerCartId:t.id}}).then(()=>j()).then(n=>{const r={oldCartItems:t.items,newCart:n};return g.emit("cart/merged",r),n}).catch(()=>(console.error("Could not merge carts"),t))):null}async function ve(){if(W.getConfig().disableGuestCart===!0||!p.cartId)return null;try{return await j()}catch(e){return console.error(e),null}}const hr=`
  mutation UPDATE_PRODUCTS_FROM_CART_MUTATION(
      $cartId: String!, 
      $cartItems: [CartItemUpdateInput!]!,
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
    ) {
    updateCartItems(
      input: {
        cart_id: $cartId
        cart_items: $cartItems
      }
    ) {
      cart {
        ...CART_FRAGMENT
      }
      errors {
        code
        message
      }
    }
  }

  ${N}
`,Ae=(e,t)=>{const n=[];return e.filter(r=>r.errors&&t.some(i=>i===r.uid)).forEach(r=>{var i;(i=r.errors)==null||i.forEach(c=>{n.push({message:c.message,path:[r.uid],extensions:{category:c.code}})})}),n},pe=e=>{var t;return(t=e.bundleOptionsUIDs)!=null&&t.length?e.bundleOptionsUIDs:Object.values((e==null?void 0:e.selectedOptionsUIDs)??{})},de=(e,t)=>e.length===t.length&&e.every(n=>t.includes(n)),Er=(e,t)=>{const n=Object.entries(e.bundleOptionQuantities??{}),r=Object.entries(t.bundleOptionQuantities??{});return n.length!==r.length?!1:n.every(([i,c])=>{var u;return((u=t.bundleOptionQuantities)==null?void 0:u[i])===c})},fe=(e,t)=>{if(e===void 0)return!0;const n=t.bundleOptionQuantities;if(!n)return e.length===0;const r=new Set([...t.bundleOptionsUIDs??[],...Object.keys(n)]),i=new Map;for(const{uid:u,value:o}of e){if(!r.has(u))return!1;const s=Number(o);if(!Number.isFinite(s)||s<=0)return!1;i.set(u,s)}const c=Object.entries(n);return i.size!==c.length?!1:c.every(([u,o])=>i.get(u)===o)},br=(e,t)=>{if(!t.bundleOptionQuantities||!(e!=null&&e.length))return;const n=e.filter(r=>{var i;return((i=t.bundleOptionQuantities)==null?void 0:i[r])!==void 0}).map(r=>({uid:r,value:String(t.bundleOptionQuantities[r])}));return n.length>0?n:void 0},vr=(e,t)=>{const n=[],r=[],i=[],c=new Map,u=(o,s,l,a)=>{c.set(o,{uid:o,quantity:s,giftOptions:l,customFields:a})};return e.forEach(o=>{const s=t.find(l=>l.uid===o.uid);if(s)if(o.optionsUIDs||o.enteredOptions){const l=pe(s),a=o.optionsUIDs??l;if((o.optionsUIDs?de(o.optionsUIDs,l):!0)&&fe(o.enteredOptions,s))u(o.uid,o.quantity,o.giftOptions,o.customFields);else{const d=t.find(f=>{const m=pe(f),b=o.enteredOptions!==void 0?fe(o.enteredOptions,f):Er(s,f);return f.uid!==o.uid&&f.sku===s.sku&&de(a,m)&&b});if(d){const f=c.get(d.uid),m=(f==null?void 0:f.quantity)??d.quantity;u(d.uid,m+o.quantity,o.giftOptions,o.customFields),i.push(o.uid)}else{const{sku:f,topLevelSku:m}=s,{quantity:b,customFields:h}=o,v=o.optionsUIDs??(l.length>0?l:void 0),C=o.enteredOptions??br(v,s);n.push({sku:f,parentSku:m,quantity:b,optionsUIDs:v,enteredOptions:C,customFields:h}),r.push({uid:o.uid,previousQty:s.quantity,addedQty:b})}}}else if(o.customFields){const{sku:l,topLevelSku:a}=s,{optionsUIDs:_,enteredOptions:d,quantity:f,customFields:m}=o;n.push({sku:l,parentSku:a,quantity:f,optionsUIDs:_,enteredOptions:d,customFields:m}),r.push({uid:o.uid,previousQty:s.quantity,addedQty:f})}else u(o.uid,o.quantity,o.giftOptions,o.customFields);else throw Error(`Invalid Cart Item UID: No matching cart entry found for ${o.uid}`)}),i.forEach(o=>{c.has(o)||c.set(o,{uid:o,quantity:Se})}),{itemsToAdd:n,replaceItemsToRemove:r,itemsToUpdate:Array.from(c.values())}},Se=0,et=async e=>{const t=p.cartId,n=w();if(!t)return Promise.reject(new Error("Cart ID is not set"));if(!n)return Promise.reject(new Error("Cart is not set"));const{itemsToAdd:r,replaceItemsToRemove:i,itemsToUpdate:c}=vr(e,n.items),u=[];return r.length>0&&u.push(I(he,{variables:{cartId:t,cartItems:r.map(({parentSku:o,quantity:s,optionsUIDs:l,enteredOptions:a,customFields:_})=>({sku:o,quantity:s,selected_options:l,entered_options:a,..._||{}}))}}).then(({errors:o,data:s})=>{var d,f,m,b,h;const l=((m=(f=(d=s==null?void 0:s.addProductsToCart)==null?void 0:d.cart)==null?void 0:f.itemsV2)==null?void 0:m.items)||[],a=Ae(l,e.map(v=>v.uid)),_=[...((b=s==null?void 0:s.addProductsToCart)==null?void 0:b.user_errors)??[],...o??[],...a];if(_.length>0)return E(_);if(i.length>0){const v=new Map(l.map(T=>[T.uid,T.quantity])),C=i.map(({uid:T,previousQty:P,addedQty:R})=>{const O=v.get(T);return O!==void 0&&O>P?O===R?null:{uid:T,quantity:R}:{uid:T,quantity:Se}}).filter(T=>T!==null);if(C.length>0)return ge(t,C).catch(T=>Promise.reject(new Error(`Failed to update products in cart: ${T}`)))}return Promise.resolve(D((h=s==null?void 0:s.addProductsToCart)==null?void 0:h.cart))}).then(o=>(g.emit("cart/updated",o),g.emit("cart/data",o),x(o,e,p.locale??"en-US"),Promise.resolve(o))).catch(o=>Promise.reject(new Error(`Failed to add products to cart: ${o}`)))),c.length>0&&u.push(ge(t,c).catch(o=>Promise.reject(new Error(o)))),Promise.all(u).then(o=>o[o.length-1])},ge=async(e,t)=>I(hr,{variables:{cartId:e,cartItems:t.map(({uid:n,quantity:r,giftOptions:i})=>({cart_item_uid:n,quantity:r,...i}))}}).then(({errors:n,data:r})=>{var o,s,l;const i=Ae(((s=(o=r==null?void 0:r.updateCartItems)==null?void 0:o.cart)==null?void 0:s.itemsV2.items)||[],t.map(a=>a.uid)),c=[...((l=r==null?void 0:r.updateCartItems)==null?void 0:l.errors)??[],...n??[],...i],u=(r==null?void 0:r.updateCartItems)&&D(r.updateCartItems.cart);if(u&&g.emit("cart/data",u),c.length>0)return E(c);if(g.emit("cart/updated",u),u){const a=u.items.filter(_=>t.some(d=>d.uid===_.uid));g.emit("cart/product/updated",a)}return u&&x(u,t,p.locale??"en-US"),u}),Re=()=>(p.cartId=null,p.authenticated=!1,Promise.resolve(null)),Ar=`
    mutation CREATE_GUEST_CART_MUTATION {
        createGuestCart {
          cart {
            id
          }
        }
    }
`,Oe=async()=>{const{disableGuestCart:e}=W.getConfig();if(e)throw new Error("Guest cart is disabled");return await I(Ar).then(({data:t})=>{const n=t.createGuestCart.cart.id;return p.cartId=n,n})},Sr=`
query STORE_CONFIG_QUERY {
  storeConfig {
    minicart_display
    minicart_max_items
    cart_expires_in_days
    cart_summary_display_quantity
    max_items_in_order_summary
    default_country
    category_fixed_product_tax_display_setting
    product_fixed_product_tax_display_setting
    sales_fixed_product_tax_display_setting
    shopping_cart_display_full_summary
    shopping_cart_display_grand_total
    shopping_cart_display_price
    shopping_cart_display_shipping
    shopping_cart_display_subtotal
    shopping_cart_display_tax_gift_wrapping
    shopping_cart_display_zero_tax
    configurable_thumbnail_source
    allow_gift_wrapping_on_order
    allow_gift_wrapping_on_order_items
    allow_order
    allow_items
    allow_gift_receipt
    allow_printed_card
    printed_card_priceV2 {
      currency
      value
    }
    cart_gift_wrapping
    cart_printed_card
  }
}
`,Rr=async()=>I(Sr,{method:"GET",cache:"force-cache"}).then(({errors:e,data:t})=>e?E(e):_r(t.storeConfig)),Or=e=>{var t,n;return{countryCode:e.country_code||"US",postCode:e.postcode||"",region:((t=e.region)==null?void 0:t.region)||"",regionId:(n=e.region)==null?void 0:n.id}},Dr=e=>e?{carrierCode:e.carrier_code||"",methodCode:e.method_code||"",amount:e.amount,...e.price_excl_tax&&{amountExclTax:{value:e.price_excl_tax.value,currency:e.price_excl_tax.currency}},...e.price_incl_tax&&{amountInclTax:{value:e.price_incl_tax.value,currency:e.price_incl_tax.currency}}}:null,Nr=`
query COUNTRIES_QUERY {
  countries {
    label: full_name_locale
    id
  }
  storeConfig {
    defaultCountry: default_country
  }
}
`,Pr=`
query REGIONS_QUERY($id: String) {
  country(id: $id) {
    available_regions {
      code
			name
    }
  }
}
`,Ur=`
  mutation ESTIMATE_SHIPPING_METHODS_MUTATION(
    $cartId: String!
    $address: EstimateAddressInput!
  ) {
    estimateShippingMethods(
      input: {
        cart_id: $cartId
        address: $address
      }
    ) {
      amount {
        currency
        value
      }
      carrier_code
      method_code
      error_message
      price_excl_tax {
        currency
        value
      }
      price_incl_tax {
        currency
        value
      }
    }
  }
`,rt=async e=>{const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:i}=e,c={country_code:n||"US",postcode:r||"",region:{region:(i==null?void 0:i.region)||"",region_id:i==null?void 0:i.id}};return I(Ur,{variables:{cartId:t,address:c}}).then(({errors:u,data:o})=>{if(u)return E(u);const l=o.estimateShippingMethods.find(a=>!a.error_message)||null;return g.emit("shipping/estimate",{address:Or(c),shippingMethod:Dr(l)}),l})},tt=async()=>I(Nr,{method:"GET"}).then(({errors:e,data:t})=>{var i,c;if(e)return E(e);const n=((i=t==null?void 0:t.countries)==null?void 0:i.sort((u,o)=>u.label.localeCompare(o.label)))||[],r=((c=t==null?void 0:t.storeConfig)==null?void 0:c.defaultCountry)||"US";return n.forEach(u=>{u.isDefaultCountry=u.id===r}),n}),nt=async e=>I(Pr,{method:"GET",variables:{id:e}}).then(({errors:t,data:n})=>{var r;return t?E(t):((r=n==null?void 0:n.country)==null?void 0:r.available_regions)||[]}),xr=`
  mutation GET_ESTIMATED_TOTALS_MUTATION(
    $cartId: String!
    $address: EstimateAddressInput!,
    $shipping_method: ShippingMethodInput,
    $pageSize: Int! = 100,
    $currentPage: Int! = 1,
    $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
  ) {
    estimateTotals(
      input: {
        cart_id: $cartId
        address: $address
        shipping_method: $shipping_method
      }
    )  {
      cart {
       ...CART_FRAGMENT
      }
    }
    }

  ${N}
  `,it=async e=>{var o,s;const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:i}=e,c=(o=e.shipping_method)==null?void 0:o.carrier_code,u=(s=e.shipping_method)==null?void 0:s.method_code;return I(xr,{variables:{cartId:t,address:{country_code:n||"US",postcode:r,region:(i==null?void 0:i.id)!==void 0?{region_id:i.id}:{region:(i==null?void 0:i.region)??""}},shipping_method:{carrier_code:c||"",method_code:u||""}}}).then(({errors:l,data:a})=>{if(l)return E(l);const _=a.estimateTotals;return _?D(_.cart):null})},Ce=async()=>{const e=p.authenticated?await be():await ve();return g.emit("cart/data",e),e},Gr=`
mutation APPLY_COUPONS_TO_CART_MUTATION(
    $cartId: String!, 
    $couponCodes: [String!]!, 
    $type: ApplyCouponsStrategy!,
    $pageSize: Int! = 100,
    $currentPage: Int! = 1,
    $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
  ) {
   applyCouponsToCart(
    input: {
      cart_id: $cartId
      coupon_codes: $couponCodes 
      type: $type
    }
  ) {
    cart {
      ...CART_FRAGMENT
    }

  }
}
${N}
`;var $r=(e=>(e.APPEND="APPEND",e.REPLACE="REPLACE",e))($r||{});const ct=async(e,t)=>{const n=p.cartId;if(!n)throw Error("Cart ID is not set");return I(Gr,{variables:{cartId:n,couponCodes:e,type:t}}).then(({errors:r,data:i})=>{var o;const c=[...((o=i==null?void 0:i.applyCouponsToCart)==null?void 0:o.user_errors)??[],...r??[]];if(c.length>0)return E(c);const u=D(i.applyCouponsToCart.cart);return g.emit("cart/updated",u),g.emit("cart/data",u),u})},ot=()=>{const e=p.locale??"en-US",t=w();t&&Cr(t,e)},Mr=`
  mutation APPLY_GIFT_CARD_ON_CART_MUTATION(
      $cartId: String!, 
      $giftCardCode: String!,
      $pageSize: Int! = 100,
      $currentPage: Int! = 1,
      $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
  ) {
 applyGiftCardToCart(
    input: {
     cart_id: $cartId
     gift_card_code: $giftCardCode
    }
  ) {
    cart {
      ...CART_FRAGMENT
    }
  }
}
${N}
`,ut=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return I(Mr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var u;const i=[...((u=r==null?void 0:r.applyGiftCardToCart)==null?void 0:u.user_errors)??[],...n??[]];if(i.length>0)return E(i);const c=D(r.applyGiftCardToCart.cart);return g.emit("cart/updated",c),g.emit("cart/data",c),c&&x(c,[],p.locale??"en-US"),c})},Fr=`
  mutation REMOVE_GIFT_CARD_ON_CART_MUTATION(
  $cartId: String!, 
  $giftCardCode: String!,   
  $pageSize: Int! = 100,
  $currentPage: Int! = 1,
  $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
  ) {
     removeGiftCardFromCart(
        input: {
         cart_id: $cartId
         gift_card_code: $giftCardCode
        }
      ) {
        cart {
          ...CART_FRAGMENT
        }
      }
}
${N}
`,st=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return I(Fr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var u;const i=[...((u=r==null?void 0:r.addProductsToCart)==null?void 0:u.user_errors)??[],...n??[]];if(i.length>0)return E(i);const c=D(r.removeGiftCardFromCart.cart);return g.emit("cart/updated",c),g.emit("cart/data",c),c&&x(c,[],p.locale??"en-US"),c})},kr=`
  mutation SET_GIFT_OPTIONS_ON_CART_MUTATION(
  $cartId: String!, 
  $giftMessage: GiftMessageInput, 
  $giftWrappingId: ID, 
  $giftReceiptIncluded: Boolean!, 
  $printedCardIncluded: Boolean!,   
  $pageSize: Int! = 100,
  $currentPage: Int! = 1,
  $itemsSortInput: QuoteItemsSortInput! = {field: CREATED_AT, order: DESC}
  ) {
     setGiftOptionsOnCart(
        input: {
         cart_id: $cartId
         gift_message: $giftMessage
         gift_wrapping_id: $giftWrappingId
         gift_receipt_included: $giftReceiptIncluded
         printed_card_included: $printedCardIncluded
        }
      ) {
        cart {
          ...CART_FRAGMENT
        }
      }
}
${N}
`,lt=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");const{recipientName:n,senderName:r,message:i,giftReceiptIncluded:c,printedCardIncluded:u,giftWrappingId:o,isGiftWrappingSelected:s}=e;return I(kr,{variables:{cartId:t,giftMessage:{from:r,to:n,message:i},giftWrappingId:s?o:null,giftReceiptIncluded:c,printedCardIncluded:u}}).then(({errors:l,data:a})=>{var f;const _=[...((f=a==null?void 0:a.addProductsToCart)==null?void 0:f.user_errors)??[],...l??[]];if(_.length>0)return E(_);const d=D(a.setGiftOptionsOnCart.cart);return g.emit("cart/updated",d),g.emit("cart/data",d),d&&x(d,[],p.locale??"en-US"),d})},qr=`
  mutation SELECT_FREE_GIFT_FOR_CART(
    $input: SelectFreeGiftForCartInput!
    $pageSize: Int! = 100
    $currentPage: Int! = 1
    $itemsSortInput: QuoteItemsSortInput! = { field: CREATED_AT, order: DESC }
  ) {
    selectFreeGiftForCart(input: $input) {
      cart {
        ...CART_FRAGMENT
      }
    }
  }

  ${N}
`,at=async({ruleId:e,sku:t,quantity:n,enteredOptions:r,selectedOptions:i})=>{const u={cart_id:p.cartId||await Oe().then(o=>o),rule_id:e,sku:t};return n!=null&&(u.quantity=n),r!=null&&r.length&&(u.entered_options=r.map(({uid:o,value:s})=>({uid:o,value:s}))),i!=null&&i.length&&(u.selected_options=i),I(qr,{variables:{input:u}}).then(({errors:o,data:s})=>{var m;const l=[...o??[]];if(l.length>0)return E(l);const a=(m=s==null?void 0:s.selectFreeGiftForCart)==null?void 0:m.cart;if(!a)throw new Error("selectFreeGiftForCart did not return a cart");const _=D(a),d=w(),f=(d==null?void 0:d.items)||[];if(g.emit("cart/updated",_),g.emit("cart/data",_),_){const b=_.items.filter(h=>!f.some(v=>v.uid===h.uid));b.length>0&&g.emit("cart/product/added",b),x(_,_.items.filter(h=>h.sku===t||h.topLevelSku===t),p.locale??"en-US")}return _})},De=`
  fragment AVAILABLE_FREE_GIFTS_FRAGMENT on Cart {
    available_free_gifts {
      rule_id
      rule_label
      gift_qty
      available_skus
      products {
        __typename
        sku
        name
        thumbnail {
          url
          label
        }
        ... on ConfigurableProduct {
          configurable_options {
            uid
            attribute_uid
            label
            values {
              uid
              label
            }
          }
        }
        ... on BundleProduct {
          items {
            uid
            title
            required
            type
            position
            sku
            price_range {
              minimum_price {
                final_price {
                  value
                  currency
                }
                regular_price {
                  value
                  currency
                }
              }
              maximum_price {
                final_price {
                  value
                  currency
                }
                regular_price {
                  value
                  currency
                }
              }
            }
            options {
              uid
              quantity
              position
              is_default
              label
              can_change_quantity
              product {
                uid
                name
                sku
                __typename
              }
            }
          }
        }
      }
    }
  }
`,Lr=`
  query GUEST_AVAILABLE_FREE_GIFTS_QUERY($cartId: String!) {
    cart(cart_id: $cartId) {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${De}
`,wr=`
  query CUSTOMER_AVAILABLE_FREE_GIFTS_QUERY {
    cart: customerCart {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${De}
`,_t=async()=>{if(p.authenticated)return I(wr,{method:"POST"}).then(({errors:t,data:n})=>{var r;return t?(E(t),[]):X((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)});const e=p.cartId;if(!e)throw new Error("No cart ID found");return I(Lr,{method:"POST",cache:"no-cache",variables:{cartId:e}}).then(({errors:t,data:n})=>{var r;return t?(E(t),[]):X((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)})};export{$r as ApplyCouponsStrategy,Hr as a,Zr as addProductsToCart,ct as applyCouponsToCart,ut as applyGiftCardToCart,W as config,Oe as createGuestCart,I as fetchGraphQl,_t as getAvailableFreeGiftsForCart,j as getCartData,w as getCartDataFromCache,Kr as getConfig,tt as getCountries,be as getCustomerCartPayload,rt as getEstimateShipping,it as getEstimatedTotals,ve as getGuestCartPayload,nt as getRegions,Rr as getStoreConfig,Te as initialize,V as initializeCart,Jr as p,ot as publishShoppingCartViewEvent,Ce as refreshCart,Wr as removeFetchGraphQlHeader,st as removeGiftCardFromCart,Re as resetCart,p as s,at as selectFreeGiftForCart,Xr as setEndpoint,jr as setFetchGraphQlHeader,Yr as setFetchGraphQlHeaders,lt as setGiftOptionsOnCart,et as updateProductsFromCart};
//# sourceMappingURL=api.js.map
