/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as g}from"@dropins/tools/event-bus.js";import{Initializer as we,merge as qe}from"@dropins/tools/lib.js";import{CART_FRAGMENT as N}from"./fragments.js";import{FetchGraphQL as Le}from"@dropins/tools/fetch-graphql.js";function ze(e){const t=document.cookie.split(";");for(let n=0;n<t.length;n++){const r=t[n].trim();if(r.indexOf(`${e}=`)===0)return r.substring(e.length+1)}return null}const Y="DROPIN__CART__CART__AUTHENTICATED";function Qe(e){e?sessionStorage.setItem("DROPIN__CART__CART__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__CART__DATA")}function Q(){const e=sessionStorage.getItem("DROPIN__CART__CART__DATA");return e?JSON.parse(e):null}function st(e){e?sessionStorage.setItem("DROPIN__CART__SHIPPING__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__SHIPPING__DATA")}function Be(e){e?localStorage.setItem(Y,"true"):localStorage.removeItem(Y)}function Ve(){return localStorage.getItem(Y)==="true"}const je={cartId:null,authenticated:Ve()},p=new Proxy(je,{set(e,t,n){var r;if(e[t]=n,t==="cartId"){if(n===p.cartId)return!0;if(n===null)return document.cookie="DROPIN__CART__CART-ID=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/",!0;const o=(r=p.config)==null?void 0:r.cartExpiresInDays;o||console.warn('Missing "expiresInDays" config. Cookie expiration will default to 30 days.');const i=new Date;i.setDate(i.getDate()+(o??30)),document.cookie=`DROPIN__CART__CART-ID=${n}; expires=${i.toUTCString()}; path=/`}return t==="authenticated"&&Be(n),!0},get(e,t){return t==="cartId"?ze("DROPIN__CART__CART-ID"):e[t]}}),Ee=new we({init:async e=>{const t={disableGuestCart:!1,...e};Ee.config.setConfig(t),H().catch(console.error)},listeners:()=>[g.on("authenticated",e=>{p.authenticated&&!e?g.emit("cart/reset",void 0):e&&!p.authenticated&&(p.authenticated=e,H().catch(console.error))},{eager:!0}),g.on("locale",async e=>{e!==p.locale&&(p.locale=e,H().catch(console.error))}),g.on("cart/reset",()=>{Fe().catch(console.error),g.emit("cart/data",null)}),g.on("cart/data",e=>{Qe(e)}),g.on("checkout/updated",e=>{!e||(e==null?void 0:e.type)==="quote"||be().catch(console.error)}),g.on("requisitionList/alert",()=>{be().catch(console.error)})]}),te=Ee.config,{setEndpoint:ct,setFetchGraphQlHeader:ut,removeFetchGraphQlHeader:lt,setFetchGraphQlHeaders:at,fetchGraphQl:E,getConfig:_t}=new Le().getMethods(),Se=e=>{const t=new Set;return e.forEach(n=>{n==null||n.split(`
`).forEach(r=>{const o=r.trim();o&&t.add(o)})}),Array.from(t)},He=e=>e.flatMap(({uid:t,errors:n})=>{const r=new Set;return(n??[]).flatMap(({message:o})=>{const i=Se([o]).filter(s=>!r.has(s));return i.forEach(s=>r.add(s)),i.length?[{uid:t,text:i.join(`
`)}]:[]})});function Xe(e){const t=[];for(const n of e??[]){const r=String((n==null?void 0:n.uid)??"");if(!r)continue;const o=((n==null?void 0:n.options)??[]).filter(Boolean).map(i=>{var s,u;return{uid:String(i.uid??""),label:String(i.label??((s=i.product)==null?void 0:s.name)??((u=i.product)==null?void 0:u.sku)??""),isDefault:!!i.is_default}}).filter(i=>i.uid.length>0);o.length&&t.push({uid:r,title:String(n.title??""),required:!!n.required,position:typeof n.position=="number"?n.position:void 0,values:o})}return t}function Ye(e){var r,o;const t=(r=e==null?void 0:e.configurable_options)!=null&&r.length?e.configurable_options.map(i=>({uid:i.uid,attributeUid:i.attribute_uid??i.uid??"",label:i.label??"",values:(i.values??[]).map(s=>({uid:s.uid??"",label:s.label??""}))})):void 0,n=(o=e==null?void 0:e.items)!=null&&o.length&&Array.isArray(e.items)?Xe(e.items):void 0;return{sku:(e==null?void 0:e.sku)??"",parentSku:(e==null?void 0:e.parent_sku)??(e==null?void 0:e.parentSku)??void 0,name:(e==null?void 0:e.name)??(e==null?void 0:e.sku)??"",typeName:e==null?void 0:e.__typename,thumbnail:e!=null&&e.thumbnail?{url:e.thumbnail.url,label:e.thumbnail.label}:null,configurableOptions:t,bundleItems:n!=null&&n.length?n:void 0}}function W(e){return e!=null&&e.length?e.map(t=>({ruleId:t.rule_id,ruleLabel:t.rule_label!=null&&String(t.rule_label).trim()!==""?String(t.rule_label).trim():void 0,giftQty:t.gift_qty??1,availableSkus:t.available_skus??[],products:(t.products??[]).map(Ye)})):[]}function ne(e){return typeof e.is_salable=="boolean"?e.is_salable:typeof e.is_available=="boolean"?e.is_available:!0}function U(e){var n,r,o,i,s,u,a,c,l,_,d,m,I,f,b,S;if(!e)return null;const t={appliedGiftCards:((n=e==null?void 0:e.applied_gift_cards)==null?void 0:n.map(T=>{var F,$,k;const y={code:T.code??"",appliedBalance:{value:T.applied_balance.value??0,currency:T.applied_balance.currency??"USD"},currentBalance:{value:T.current_balance.value??0,currency:T.current_balance.currency??"USD"},expirationDate:T.expiration_date??""},O=(F=y==null?void 0:y.currentBalance)==null?void 0:F.value,C=($=y==null?void 0:y.appliedBalance)==null?void 0:$.value,A=(k=y==null?void 0:y.currentBalance)==null?void 0:k.currency,G=O-C>0?O-C:0;return{...y,giftCardBalance:{value:G,currency:A}}}))??[],id:e.id,totalQuantity:_r(e),totalUniqueItems:e.itemsV2.items.length,totalGiftOptions:We((r=e==null?void 0:e.prices)==null?void 0:r.gift_options),giftReceiptIncluded:(e==null?void 0:e.gift_receipt_included)??!1,printedCardIncluded:(e==null?void 0:e.printed_card_included)??!1,cartGiftWrapping:((o=e==null?void 0:e.available_gift_wrappings)==null?void 0:o.map(T=>{var y,O,C,A,P;return{design:T.design??"",uid:T.uid,selected:((y=e==null?void 0:e.gift_wrapping)==null?void 0:y.uid)===T.uid,image:{url:((O=T==null?void 0:T.image)==null?void 0:O.url)??"",label:((C=T.image)==null?void 0:C.label)??""},price:{currency:((A=T==null?void 0:T.price)==null?void 0:A.currency)??"USD",value:((P=T==null?void 0:T.price)==null?void 0:P.value)??0}}}))??[],giftMessage:{senderName:((i=e==null?void 0:e.gift_message)==null?void 0:i.from)??"",recipientName:((s=e==null?void 0:e.gift_message)==null?void 0:s.to)??"",message:((u=e==null?void 0:e.gift_message)==null?void 0:u.message)??""},errors:or(e==null?void 0:e.itemsV2),items:Ce(e==null?void 0:e.itemsV2),miniCartMaxItems:Ce(e==null?void 0:e.itemsV2).slice(0,((a=p.config)==null?void 0:a.miniCartMaxItemsDisplay)??10),total:{includingTax:{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency},excludingTax:{value:e.prices.grand_total_excluding_tax.value,currency:e.prices.grand_total_excluding_tax.currency}},discount:ge(e.prices.discounts,e.prices.grand_total.currency),subtotal:{excludingTax:{value:(c=e.prices.subtotal_excluding_tax)==null?void 0:c.value,currency:(l=e.prices.subtotal_excluding_tax)==null?void 0:l.currency},includingTax:{value:(_=e.prices.subtotal_including_tax)==null?void 0:_.value,currency:(d=e.prices.subtotal_including_tax)==null?void 0:d.currency},includingDiscountOnly:{value:(m=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:m.value,currency:(I=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:I.currency}},appliedTaxes:Te(e.prices.applied_taxes),totalTax:ge(e.prices.applied_taxes,e.prices.grand_total.currency),appliedDiscounts:Te(e.prices.discounts),isVirtual:e.is_virtual,addresses:{shipping:e.shipping_addresses&&dr(e)},isGuestCart:!p.authenticated,hasOutOfStockItems:fr(e),hasFullyOutOfStockItems:Cr(e),appliedCoupons:e.applied_coupons,hasAvailableFreeGifts:!!(e!=null&&e.has_available_free_gifts),availableFreeGifts:W(e==null?void 0:e.available_free_gifts)};return qe(t,(S=(b=(f=te.getConfig().models)==null?void 0:f.CartModel)==null?void 0:b.transformer)==null?void 0:S.call(b,e))}function We(e){var t,n,r,o,i,s,u,a,c,l,_,d;return{giftWrappingForItems:{value:((t=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:t.value)??0,currency:((n=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:n.currency)??"USD"},giftWrappingForItemsInclTax:{value:((r=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:r.value)??0,currency:((o=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:o.currency)??"USD"},giftWrappingForOrder:{value:((i=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:i.value)??0,currency:((s=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:s.currency)??"USD"},giftWrappingForOrderInclTax:{value:((u=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:u.value)??0,currency:((a=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:a.currency)??"USD"},printedCard:{value:((c=e==null?void 0:e.printed_card)==null?void 0:c.value)??0,currency:((l=e==null?void 0:e.printed_card)==null?void 0:l.currency)??"USD"},printedCardInclTax:{value:((_=e==null?void 0:e.printed_card_incl_tax)==null?void 0:_.value)??0,currency:((d=e==null?void 0:e.printed_card_incl_tax)==null?void 0:d.currency)??"USD"}}}function ge(e,t){return e!=null&&e.length?e.reduce((n,r)=>({value:n.value+r.amount.value,currency:r.amount.currency}),{value:0,currency:t}):{value:0,currency:t}}function Ke(e,t){var n,r,o,i;return{src:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.url:((r=(n=t.configured_variant)==null?void 0:n.thumbnail)==null?void 0:r.url)||t.product.thumbnail.url,alt:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.label:((i=(o=t.configured_variant)==null?void 0:o.thumbnail)==null?void 0:i.label)||t.product.thumbnail.label}}function Je(e){var t,n,r,o;return e.__typename==="ConfigurableCartItem"?{value:(n=(t=e.configured_variant)==null?void 0:t.price_range)==null?void 0:n.maximum_price.regular_price.value,currency:(o=(r=e.configured_variant)==null?void 0:r.price_range)==null?void 0:o.maximum_price.regular_price.currency}:e.__typename==="GiftCardCartItem"?{value:e.prices.price.value,currency:e.prices.price.currency}:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency}}function ve(e,t){return e!=null&&e.length&&[...e].sort((r,o)=>o.quantity-r.quantity).find(r=>t>=r.quantity)||null}function Ze(e){var s,u,a;const t=e.quantity;if(e.__typename==="BundleCartItem"&&((s=e.prices)!=null&&s.row_catalog_discount))return e.prices.row_catalog_discount.amount_off>0;const n=e.__typename==="ConfigurableCartItem",r=n?(u=e.configured_variant)==null?void 0:u.price_tiers:e.product.price_tiers,o=n?(a=e.configured_variant)==null?void 0:a.price_range:e.product.price_range,i=ve(r,t);return i?i.discount.amount_off>0:(o==null?void 0:o.maximum_price.discount.amount_off)>0}function er(e){var t,n,r;return{senderName:((t=e==null?void 0:e.gift_message)==null?void 0:t.from)??"",recipientName:((n=e==null?void 0:e.gift_message)==null?void 0:n.to)??"",message:((r=e==null?void 0:e.gift_message)==null?void 0:r.message)??""}}function rr(e){return{currency:(e==null?void 0:e.currency)??"USD",value:(e==null?void 0:e.value)??0}}function tr(e){var r,o;const t=(r=e==null?void 0:e.product)==null?void 0:r.discounts;if(Array.isArray(t)&&t.length>0)return t;const n=(o=e==null?void 0:e.prices)==null?void 0:o.discounts;if(Array.isArray(n)&&n.length>0)return n}function Ae(e){if(!(e!=null&&e.is_free_gift))return!1;const t=tr(e);return Array.isArray(t)&&t.length>0}function q(e,t,n="unit"){var o,i;const r=t.currency??"USD";if(!(e!=null&&e.is_free_gift))return{value:t.value,currency:t.currency??"USD"};if(Ae(e)){if(n==="unit")return{value:Number(t.value??0),currency:r};const s=Number(t.value??0),u=Number(((i=(o=e.prices)==null?void 0:o.original_row_total)==null?void 0:i.value)??NaN);return Number.isFinite(u)&&s===u?{value:0,currency:r}:{value:s,currency:r}}return{value:0,currency:r}}function Ce(e){var n;if(!((n=e==null?void 0:e.items)!=null&&n.length))return[];const t=p.config;return e.items.map(r=>{var l,_,d,m,I,f,b,S,T,y,O,C,A,P,G,F,$,k,ie,se,ce,ue,le;const o=!!(r!=null&&r.is_free_gift)&&Ae(r)&&Number(((_=(l=r.prices)==null?void 0:l.row_total)==null?void 0:_.value)??NaN)===Number(((m=(d=r.prices)==null?void 0:d.original_row_total)==null?void 0:m.value)??NaN),i=q(r,r.prices.row_total,"line"),s=o?{value:0,currency:((I=r.prices.row_total_including_tax)==null?void 0:I.currency)??((f=r.prices.row_total)==null?void 0:f.currency)??"USD"}:q(r,r.prices.row_total_including_tax,"line"),u=ne(r),a=!!((b=r.backorder_message)!=null&&b.trim()),c=r.__typename==="BundleCartItem"?ur(r.bundle_options):null;return{giftWrappingAvailable:((S=r==null?void 0:r.product)==null?void 0:S.gift_wrapping_available)??!1,giftWrappingPrice:rr((T=r==null?void 0:r.product)==null?void 0:T.gift_wrapping_price),giftMessage:er(r),productGiftWrapping:((y=r==null?void 0:r.available_gift_wrapping)==null?void 0:y.map(h=>{var ae,_e,pe,de,fe;return{design:h.design??"",uid:h.uid,selected:((ae=r.gift_wrapping)==null?void 0:ae.uid)===h.uid,image:{url:((_e=h==null?void 0:h.image)==null?void 0:_e.url)??"",label:((pe=h.image)==null?void 0:pe.label)??""},price:{currency:((de=h==null?void 0:h.price)==null?void 0:de.currency)??"USD",value:((fe=h==null?void 0:h.price)==null?void 0:fe.value)??0}}}))??[],itemType:r.__typename,uid:r.uid,giftMessageAvailable:nr(r.product.gift_message_available),url:{urlKey:r.product.url_key,categories:r.product.categories.map(h=>h.url_key)},canonicalUrl:r.product.canonical_url,categories:r.product.categories.map(h=>h.name),priceTiers:r.__typename==="ConfigurableCartItem"?((C=(O=r.configured_variant)==null?void 0:O.price_tiers)==null?void 0:C.map(h=>h))||[]:((A=r.product.price_tiers)==null?void 0:A.map(h=>h))||[],quantity:r.quantity,sku:yr(r),topLevelSku:r.product.sku,name:r.product.name,image:Ke(t,r),price:q(r,r.prices.price,"unit"),taxedPrice:q(r,r.prices.price_including_tax,"unit"),fixedProductTaxes:r.prices.fixed_product_taxes,rowTotal:i,rowTotalIncludingTax:s,links:pr(r.links),total:{value:(P=r.prices.original_row_total)==null?void 0:P.value,currency:(G=r.prices.original_row_total)==null?void 0:G.currency},discount:{value:r.prices.total_item_discount.value,currency:r.prices.total_item_discount.currency,label:(F=r.prices.discounts)==null?void 0:F.map(h=>h.label)},regularPrice:Je(r),originalItemPrice:{value:($=r.prices.original_item_price)==null?void 0:$.value,currency:(k=r.prices.original_item_price)==null?void 0:k.currency},discounted:Ze(r),isFreeGift:!!r.is_free_gift,bundleOptions:r.__typename==="BundleCartItem"?sr(r.bundle_options):null,bundleOptionsUIDs:r.__typename==="BundleCartItem"?cr(r.bundle_options):null,...c?{bundleOptionQuantities:c}:{},selectedOptions:(ie=ye(r.configurable_options))==null?void 0:ie.options,selectedOptionsUIDs:(se=ye(r.configurable_options))==null?void 0:se.uids,customizableOptions:ar(r.customizable_options),customizableOptionEntries:lr(r.customizable_options),sender:r.__typename==="GiftCardCartItem"?r.sender_name:null,senderEmail:r.__typename==="GiftCardCartItem"?r.sender_email:null,recipient:r.__typename==="GiftCardCartItem"?r.recipient_name:null,recipientEmail:r.__typename==="GiftCardCartItem"?r.recipient_email:null,message:r.__typename==="GiftCardCartItem"?r.message:null,discountedTotal:{value:i.value,currency:i.currency},onlyXLeftInStock:r.__typename==="ConfigurableCartItem"?(ce=r.configured_variant)==null?void 0:ce.only_x_left_in_stock:r.product.only_x_left_in_stock,lowInventory:u&&r.product.only_x_left_in_stock!=null,insufficientQuantity:!a&&(r.__typename==="ConfigurableCartItem"?r.configured_variant:r.product).stock_status==="IN_STOCK"&&!u,outOfStock:!a&&r.product.stock_status==="OUT_OF_STOCK"&&!u,...(ue=r.backorder_message)!=null&&ue.trim()?{backorderMessage:r.backorder_message.trim()}:{},...!u&&((le=r.not_available_message)!=null&&le.trim())?{notAvailableMessage:r.not_available_message.trim()}:{},stockLevel:gr(r),discountPercentage:Tr(r),savingsAmount:mr(r),productAttributes:hr(r)}})}function nr(e){switch(+e){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}}function or(e){const t=He((e==null?void 0:e.items)??[]);return t.length?t:null}function Te(e){return e!=null&&e.length?e.map(t=>({amount:{value:t.amount.value,currency:t.amount.currency},label:t.label,coupon:t.coupon})):[]}function ir(e){const t=e==null?void 0:e.label;if(!t)return"";const n=e.quantity;return Number.isFinite(n)&&n>0&&n!==1?`${n} x ${t}`:t}function sr(e){const t=e==null?void 0:e.map(r=>({uid:r==null?void 0:r.uid,label:r==null?void 0:r.label,value:((r==null?void 0:r.values)??[]).map(ir).join(", ")})),n={};return t==null||t.forEach(r=>{n[r.label]=r.value}),Object.keys(n).length>0?n:null}function cr(e){if(!(e!=null&&e.length))return null;const t=[];return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&t.push(r.uid)})}),t.length>0?t:null}function ur(e){if(!(e!=null&&e.length))return null;const t={};return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&Number.isFinite(r.quantity)&&r.quantity>0&&(t[r.uid]=r.quantity)})}),Object.keys(t).length>0?t:null}function ye(e){const t=e==null?void 0:e.map(o=>({uid:o.configurable_product_option_uid,label:o.option_label,value:o.value_label,valueUid:o.configurable_product_option_value_uid})),n={},r={};return t==null||t.forEach(o=>{n[o.label]=o.value,r[o.label]=o.valueUid}),{options:Object.keys(n).length>0?n:null,uids:Object.keys(r).length>0?r:null}}function lr(e){if(e!=null&&e.length)return e.map(t=>({uid:t.customizable_option_uid,label:t.label,type:t.type,values:(t.values??[]).map(n=>({uid:n.customizable_option_value_uid,label:n.label,value:n.value}))}))}function ar(e){const t=e==null?void 0:e.map(r=>({uid:r.customizable_option_uid,label:r.label,type:r.type,values:r.values.map(o=>({uid:o.customizable_option_value_uid,label:o.label,value:o.value}))})),n={};return t==null||t.forEach(r=>{var o;switch(r.type){case"field":case"area":case"date_time":n[r.label]=r.values[0].value;break;case"radio":case"drop_down":n[r.label]=r.values[0].label;break;case"multiple":case"checkbox":n[r.label]=r.values.reduce((i,s)=>i?`${i}, ${s.label}`:s.label,"");break;case"file":{const i=new DOMParser,s=r.values[0].value,a=((o=i.parseFromString(s,"text/html").querySelector("a"))==null?void 0:o.textContent)||"";n[r.label]=a;break}}}),n}function _r(e){var t,n;return((t=p.config)==null?void 0:t.cartSummaryDisplayTotal)===0?e.itemsV2.items.length:((n=p.config)==null?void 0:n.cartSummaryDisplayTotal)===1?e.total_quantity:e.itemsV2.items.length}function pr(e){return(e==null?void 0:e.length)>0?{count:e.length,result:e.map(t=>t.title).join(", ")}:null}function dr(e){var t,n,r,o;return(t=e.shipping_addresses)!=null&&t.length?(n=e.shipping_addresses)==null?void 0:n.map(i=>({countryCode:i.country.code,zipCode:i.postcode,regionCode:i.region.code})):(r=e.addresses)!=null&&r.length?(o=e.addresses)==null?void 0:o.filter(i=>i.default_shipping).map(i=>{var s;return i.default_shipping&&{countryCode:i.country_code,zipCode:i.postcode,regionCode:(s=i.region)==null?void 0:s.region_code}}):null}function fr(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var o;return(o=r.backorder_message)!=null&&o.trim()?!1:!ne(r)})}function gr(e){return e.not_available_message?e.product.quantity!=null?e.product.quantity:"noNumber":null}function Cr(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var o,i;return!((o=r.backorder_message)!=null&&o.trim())&&!ne(r)&&((i=r==null?void 0:r.product)==null?void 0:i.stock_status)==="OUT_OF_STOCK"})}function Tr(e){var o,i,s,u,a,c,l,_,d,m;const t=e.quantity;if(e.__typename==="BundleCartItem"){const I=(i=(o=e.prices)==null?void 0:o.catalog_discount)==null?void 0:i.percent_off;return I>0?Math.round(I):void 0}const n=ve(e.product.price_tiers,t);if(n)return Math.round(n.discount.percent_off);let r;if(e.__typename==="ConfigurableCartItem"?r=(c=(a=(u=(s=e==null?void 0:e.configured_variant)==null?void 0:s.price_range)==null?void 0:u.maximum_price)==null?void 0:a.discount)==null?void 0:c.percent_off:r=(m=(d=(_=(l=e==null?void 0:e.product)==null?void 0:l.price_range)==null?void 0:_.maximum_price)==null?void 0:d.discount)==null?void 0:m.percent_off,r!==0)return Math.round(r)}function yr(e){var t;return e.__typename==="ConfigurableCartItem"?e.configured_variant.sku:((t=e.product)==null?void 0:t.variantSku)||e.product.sku}function mr(e){var r,o,i,s,u,a;const t=((o=(r=e==null?void 0:e.prices)==null?void 0:r.original_row_total)==null?void 0:o.value)-((s=(i=e==null?void 0:e.prices)==null?void 0:i.row_total)==null?void 0:s.value),n=(a=(u=e==null?void 0:e.prices)==null?void 0:u.row_total)==null?void 0:a.currency;if(t!==0)return{value:t,currency:n}}function hr(e){var t,n,r;return(r=(n=(t=e==null?void 0:e.product)==null?void 0:t.custom_attributesV2)==null?void 0:n.items)==null?void 0:r.map(o=>{const i=o.code.split("_").map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(" ");return{...o,code:i}})}function Ir(e){var r,o;if(!e)return null;const t=i=>{switch(i){case 1:return"EXCLUDING_TAX";case 2:return"INCLUDING_TAX";case 3:return"INCLUDING_EXCLUDING_TAX";default:return"EXCLUDING_TAX"}},n=i=>{switch(+i){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}};return{displayMiniCart:e.minicart_display,miniCartMaxItemsDisplay:e.minicart_max_items,cartExpiresInDays:e.cart_expires_in_days,cartSummaryDisplayTotal:e.cart_summary_display_quantity,cartSummaryMaxItems:e.max_items_in_order_summary,defaultCountry:e.default_country,categoryFixedProductTaxDisplaySetting:e.category_fixed_product_tax_display_setting,productFixedProductTaxDisplaySetting:e.product_fixed_product_tax_display_setting,salesFixedProductTaxDisplaySetting:e.sales_fixed_product_tax_display_setting,shoppingCartDisplaySetting:{zeroTax:e.shopping_cart_display_zero_tax,subtotal:t(e.shopping_cart_display_subtotal),price:t(e.shopping_cart_display_price),shipping:t(e.shopping_cart_display_shipping),fullSummary:e.shopping_cart_display_full_summary,grandTotal:e.shopping_cart_display_grand_total,taxGiftWrapping:e.shopping_cart_display_tax_gift_wrapping},useConfigurableParentThumbnail:e.configurable_thumbnail_source==="parent",allowGiftWrappingOnOrder:n(e==null?void 0:e.allow_gift_wrapping_on_order),allowGiftWrappingOnOrderItems:n(e==null?void 0:e.allow_gift_wrapping_on_order_items),allowGiftMessageOnOrder:n(e==null?void 0:e.allow_order),allowGiftMessageOnOrderItems:n(e==null?void 0:e.allow_items),allowGiftReceipt:!!+(e==null?void 0:e.allow_gift_receipt),allowPrintedCard:!!+(e==null?void 0:e.allow_printed_card),printedCardPrice:{currency:((r=e==null?void 0:e.printed_card_priceV2)==null?void 0:r.currency)??"",value:((o=e==null?void 0:e.printed_card_priceV2)==null?void 0:o.value)!=null?+e.printed_card_priceV2.value:0},cartGiftWrapping:t(+e.cart_gift_wrapping),cartPrintedCard:t(+e.cart_printed_card)}}const v=e=>{const t=e.findIndex(({extensions:i})=>(i==null?void 0:i.category)==="graphql-authorization")>-1,n=e.findIndex(({path:i,extensions:s})=>(s==null?void 0:s.category)==="graphql-no-such-entity"&&!(i!=null&&i.includes("applyCouponsToCart")))>-1,r=Se(e.map(i=>i.message)).join(" "),o=e.findIndex(({path:i,extensions:s})=>(s==null?void 0:s.category)==="graphql-input"&&(i==null?void 0:i.includes("cart")))>-1;if(t||n||o)return Fe(),console.error(r),null;throw Error(r)},Oe=`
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
`;function B(e){const{cart:t,locale:n="en-US"}=e;return{id:t.id,items:Re(t.items,n),prices:{subtotalExcludingTax:t.subtotal.excludingTax,subtotalIncludingTax:t.subtotal.includingTax},totalQuantity:t.totalUniqueItems,possibleOnepageCheckout:void 0,giftMessageSelected:void 0,giftWrappingSelected:void 0,source:void 0}}function Re(e,t){return e.map(n=>({canApplyMsrp:!1,formattedPrice:br(t,n.price.currency,n.price.value),id:n.uid,prices:{price:n.price,discount:n.discount&&n.discount.value!==void 0?{value:n.discount.value,currency:n.discount.currency}:void 0},product:{productId:n.uid,name:n.name,sku:n.sku,topLevelSku:n.topLevelSku,specialToDate:void 0,specialFromDate:void 0,newToDate:void 0,newFromDate:void 0,createdAt:void 0,updatedAt:void 0,manufacturer:void 0,countryOfManufacture:void 0,categories:n.categories,productType:n.itemType,pricing:{regularPrice:n.regularPrice.value,minimalPrice:void 0,maximalPrice:void 0,specialPrice:Er(n),tierPricing:void 0,currencyCode:n.regularPrice.currency},canonicalUrl:n.canonicalUrl,mainImageUrl:n.image.src,image:{src:n.image.src,alt:n.image.alt}},configurableOptions:n.selectedOptions?Object.entries(n.selectedOptions).map(([r,o],i)=>({id:i+1,optionLabel:r,valueId:i+1,valueLabel:o})):[],bundleOptions:n.bundleOptions?Object.entries(n.bundleOptions).map(([r,o],i)=>({id:(i+1).toString(),optionLabel:r,valueId:i+1,valueLabel:o})):[],customizableOptions:n.customizableOptions?Object.entries(n.customizableOptions).map(([r,o],i)=>({id:(i+1).toString(),optionLabel:r,valueId:i+1,valueLabel:o})):[],quantity:n.quantity,selectedOptions:(()=>{const r={...n.selectedOptions,...n.bundleOptions,...n.customizableOptions};return Object.keys(r).length>0?r:void 0})()}))}function br(e,t,n){const r=e.replace("_","-");return new Intl.NumberFormat(r,{style:"currency",currency:t}).format(n)}function Er(e){var t;if(e.discounted)return(t=e.price)==null?void 0:t.value}const R={SHOPPING_CART_CONTEXT:"shoppingCartContext",PRODUCT_CONTEXT:"productContext",CHANGED_PRODUCTS_CONTEXT:"changedProductsContext",CHANNEL_CONTEXT:"channelContext"},x={OPEN_CART:"open-cart",ADD_TO_CART:"add-to-cart",REMOVE_FROM_CART:"remove-from-cart",SHOPPING_CART_VIEW:"shopping-cart-view",INITIATE_CHECKOUT:"initiate-checkout"};function oe(){return window.adobeDataLayer=window.adobeDataLayer||[],window.adobeDataLayer}function D(e,t){const n=oe();n.push({[e]:null}),n.push({[e]:t})}function V(e,t){oe().push(r=>{const o=r.getState?r.getState():{};r.push({event:e,eventInfo:{...o,...t}})})}function Sr(){return{_id:"https://ns.adobe.com/xdm/channels/web",_type:"https://ns.adobe.com/xdm/channel-types/web"}}function j(){D(R.CHANNEL_CONTEXT,Sr())}function vr(e,t,n){const r=B({cart:e,locale:n});j(),D(R.SHOPPING_CART_CONTEXT,{...r});const o=Re(t,n);D(R.CHANGED_PRODUCTS_CONTEXT,{items:o}),V(x.OPEN_CART),o.forEach(i=>{D(R.PRODUCT_CONTEXT,i.product),w(r,[i],x.ADD_TO_CART)})}function Ar(e,t){const n=B({cart:e,locale:t});j(),D(R.SHOPPING_CART_CONTEXT,{...n}),V(x.SHOPPING_CART_VIEW)}function w(e,t,n){const r={items:t};j(),D(R.SHOPPING_CART_CONTEXT,{...e}),D(R.CHANGED_PRODUCTS_CONTEXT,{...r}),V(n)}function M(e,t,n){const r=B({cart:e,locale:n}),o=r.items,i=oe(),s=i.getState?i.getState():{},{shoppingCartContext:{items:u=[]}={}}=s;t.forEach(a=>{const c=u.find(_=>_.id===a.uid),l=o.find(_=>_.id===a.uid);!l&&!c||(!c&&l?(D(R.PRODUCT_CONTEXT,l.product),w(r,[l],x.ADD_TO_CART)):c&&!l?(D(R.PRODUCT_CONTEXT,c.product),w(r,[c],x.REMOVE_FROM_CART)):l.quantity>c.quantity?(D(R.PRODUCT_CONTEXT,l.product),w(r,[l],x.ADD_TO_CART)):(D(R.PRODUCT_CONTEXT,l.product),w(r,[l],x.REMOVE_FROM_CART)))})}function pt(e,t){const n=B({cart:e,locale:t});j(),D(R.SHOPPING_CART_CONTEXT,{...n}),V(x.INITIATE_CHECKOUT)}const dt=async e=>{const t=p.cartId||await $e().then(n=>n);return E(Oe,{variables:{cartId:t,cartItems:e.map(({sku:n,parentSku:r,quantity:o,optionsUIDs:i,enteredOptions:s,customFields:u})=>({sku:n,parent_sku:r,quantity:o,selected_options:i,entered_options:s,...u||{}}))}}).then(({errors:n,data:r})=>{var a;const o=[...((a=r==null?void 0:r.addProductsToCart)==null?void 0:a.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(r.addProductsToCart.cart),s=Q(),u=(s==null?void 0:s.items)||[];if(g.emit("cart/updated",i),g.emit("cart/data",i),i){const c=i.items.filter(_=>!u.some(d=>d.sku===_.sku)),l=i.items.filter(_=>{const d=u.find(m=>m.sku===_.sku);return d&&_.quantity!==d.quantity});c.length>0&&g.emit("cart/product/added",c),l.length>0&&g.emit("cart/product/updated",l)}if(i){const c=i.items.filter(d=>e.some(({sku:m})=>m.toUpperCase()===d.topLevelSku.toUpperCase())),l=!s||(s.totalQuantity??0)===0,_=(i.totalQuantity??0)>0;l&&_?vr(i,c,p.locale??"en-US"):M(i,c,p.locale??"en-US")}return i})},Or=`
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
`,Rr=`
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
`,Dr=`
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

  ${Or}
  ${N}
`,K=async()=>{const e=p.authenticated,t=p.cartId;if(e)return E(Dr,{method:"POST"}).then(({errors:n,data:r})=>{if(n)return v(n);const o={...r.cart,...r.customer};return U(o)});if(!t)throw new Error("No cart ID found");return E(Rr,{method:"POST",cache:"no-cache",variables:{cartId:t}}).then(({errors:n,data:r})=>n?v(n):U(r.cart))},Ur=`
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
`,H=async()=>{if(p.initializing)return null;p.initializing=!0,p.config||(p.config=await Lr());const e=p.authenticated?await De():await Ue();return g.emit("cart/initialized",e),g.emit("cart/data",e),p.initializing=!1,e};async function De(){const e=p.cartId,t=await K();return t?(p.cartId=t.id,!e||t.id===e?t:await E(Ur,{variables:{guestCartId:e,customerCartId:t.id}}).then(()=>K()).then(n=>{const r={oldCartItems:t.items,newCart:n};return g.emit("cart/merged",r),n}).catch(()=>(console.error("Could not merge carts"),t))):null}async function Ue(){if(te.getConfig().disableGuestCart===!0||!p.cartId)return null;try{return await K()}catch(e){return console.error(e),null}}const Nr=e=>new DOMParser().parseFromString(e,"text/html").body.textContent||"",Pr=new Set(["field","area"]),Ne=new Set(["date","date_time","time"]),Pe=/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,xr=new Set(["radio","drop_down","multiple","checkbox"]);function Gr(e,t){return e!=null&&e.length?e.filter(n=>{var o,i;if(!n||n.uid&&(t!=null&&t.has(n.uid)))return!1;const r=(i=(o=n.values)==null?void 0:o[0])==null?void 0:i.value;return r==null||r===""?!1:Ne.has(n.type)?!Pe.test(String(r)):n.type==="file"}):[]}function J(e,t){const n=Gr(e,t);if(n.length===0)return;const r=n.map(o=>o.label||o.uid||o.type).join(", ");throw new Error(`Cannot preserve customizable option(s) (${r}) because their stored display value cannot be replayed without losing data.`)}function xe(e){var n,r;if(!(e!=null&&e.length))return[];const t=[];for(const o of e){if(!(o!=null&&o.uid))continue;const i=(r=(n=o.values)==null?void 0:n[0])==null?void 0:r.value;if(i==null||i==="")continue;const s=String(i);Pr.has(o.type)?t.push({uid:o.uid,value:Nr(s)}):Ne.has(o.type)&&Pe.test(s)&&t.push({uid:o.uid,value:s})}return t}function Ge(e){if(!(e!=null&&e.length))return[];const t=[];for(const n of e)if(xr.has(n==null?void 0:n.type))for(const r of n.values??[])r!=null&&r.uid&&!t.includes(r.uid)&&t.push(r.uid);return t}function Z(e){const t=e.bundleOptionsUIDs||(e.selectedOptionsUIDs?Object.values(e.selectedOptionsUIDs):void 0),n=Ge(e.customizableOptionEntries);if(n.length===0)return t;const r=[...t??[]];for(const o of n)r.includes(o)||r.push(o);return r}function ft(e){J(e.customizableOptionEntries);const t=e.customizableOptionEntries?xe(e.customizableOptionEntries):e.customizableOptions?Object.entries(e.customizableOptions).map(([o,i])=>({uid:o,value:String(i)})):[],n=e.bundleOptionQuantities?Object.entries(e.bundleOptionQuantities).map(([o,i])=>({uid:o,value:String(i)})):[],r=[...t,...n];return r.length>0?r:e.customizableOptions||e.customizableOptionEntries?[]:void 0}const Mr=`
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
`,Me=(e,t)=>{const n=[];return e.filter(r=>r.errors&&t.some(o=>o===r.uid)).forEach(r=>{var o;(o=r.errors)==null||o.forEach(i=>{n.push({message:i.message,path:[r.uid],extensions:{category:i.code}})})}),n},ee=e=>{var t;return(t=e.bundleOptionsUIDs)!=null&&t.length?e.bundleOptionsUIDs:Object.values((e==null?void 0:e.selectedOptionsUIDs)??{})},L=(e,t)=>e.length===t.length&&e.every(n=>t.includes(n)),me=(e,t)=>{const n=ee(t);if(L(e,n))return!0;const r=Z(t)??[];return r.length!==n.length&&L(e,r)},Fr=(e,t)=>{const n=Object.entries(e.bundleOptionQuantities??{}),r=Object.entries(t.bundleOptionQuantities??{});return n.length!==r.length?!1:n.every(([o,i])=>{var s;return((s=t.bundleOptionQuantities)==null?void 0:s[o])===i})},X=(e,t)=>{if(e===void 0)return!0;const n=t.bundleOptionQuantities;if(!n)return e.length===0&&!re(t);const r=new Set([...t.bundleOptionsUIDs??[],...Object.keys(n)]),o=new Map;for(const{uid:s,value:u}of e){if(!r.has(s))return!1;const a=Number(u);if(!Number.isFinite(a)||a<=0)return!1;o.set(s,a)}const i=Object.entries(n);return o.size!==i.length?!1:i.every(([s,u])=>o.get(s)===u)},$r=(e,t)=>{if(!t.bundleOptionQuantities||!(e!=null&&e.length))return;const n=e.filter(r=>{var o;return((o=t.bundleOptionQuantities)==null?void 0:o[r])!==void 0}).map(r=>({uid:r,value:String(t.bundleOptionQuantities[r])}));return n.length>0?n:void 0},he=(e,t,n)=>{const r=xe(n.customizableOptionEntries),o=$r(t,n)??[];if(e===void 0){J(n.customizableOptionEntries);const c=[...r,...o];return c.length>0?c:void 0}if(e.length===0)return[];const i=new Set(e.map(c=>c.uid));J(n.customizableOptionEntries,i);const s=r.filter(c=>!i.has(c.uid)),u=o.filter(c=>!i.has(c.uid)),a=e.filter(c=>c.value!=="");return[...s,...u,...a]},re=e=>{var t;return!!((t=e.customizableOptionEntries)!=null&&t.length||e.customizableOptions&&Object.keys(e.customizableOptions).length>0)},kr=(e,t)=>{const n=[],r=[],o=[],i=new Map,s=new Map,u=new Set;e.forEach(c=>{const l=t.find(_=>_.uid===c.uid);if(l){if(c.quantity<=0||c.customFields){u.add(c.uid);return}(c.optionsUIDs||c.enteredOptions)&&((!c.optionsUIDs||me(c.optionsUIDs,l))&&X(c.enteredOptions,l)||u.add(c.uid))}}),e.forEach(c=>{const l=t.find(_=>_.uid===c.uid);if(l)if(c.quantity<=0)i.set(c.uid,{uid:c.uid,quantity:z});else if(c.optionsUIDs||c.enteredOptions){const _=ee(l),d=c.optionsUIDs??_;if((c.optionsUIDs?me(c.optionsUIDs,l):!0)&&X(c.enteredOptions,l))i.set(c.uid,{uid:c.uid,quantity:c.quantity,giftOptions:c.giftOptions,customFields:c.customFields});else{const I=re(l)?void 0:t.find(f=>{if(f.uid===c.uid||f.sku!==l.sku||u.has(f.uid)||re(f))return!1;const b=ee(f),S=c.enteredOptions!==void 0?X(c.enteredOptions,f):Fr(l,f);return L(d,b)&&S});if(I){const f=s.get(I.uid);s.set(I.uid,{delta:((f==null?void 0:f.delta)??0)+c.quantity,giftOptions:c.giftOptions??(f==null?void 0:f.giftOptions),customFields:c.customFields??(f==null?void 0:f.customFields)}),o.push(c.uid)}else{const{sku:f,topLevelSku:b}=l,{quantity:S,customFields:T}=c,y=Z(l),O=Ge(l.customizableOptionEntries),C=c.optionsUIDs?O.length>0&&L(c.optionsUIDs,_)?y:c.optionsUIDs:y!=null&&y.length?y:void 0,A=he(c.enteredOptions,C,l);n.push({sku:f,parentSku:b,quantity:S,optionsUIDs:C,enteredOptions:A,customFields:T}),r.push({uid:c.uid,previousQty:l.quantity})}}}else if(c.customFields){const{sku:_,topLevelSku:d}=l,{quantity:m,customFields:I}=c,f=Z(l),b=f!=null&&f.length?f:void 0,S=he(void 0,b,l);n.push({sku:_,parentSku:d,quantity:m,optionsUIDs:b,enteredOptions:S,customFields:I}),r.push({uid:c.uid,previousQty:l.quantity})}else i.set(c.uid,{uid:c.uid,quantity:c.quantity,giftOptions:c.giftOptions,customFields:c.customFields});else throw Error(`Invalid Cart Item UID: No matching cart entry found for ${c.uid}`)});const a=new Map(i);return s.forEach((c,l)=>{const _=a.get(l),d=t.find(I=>I.uid===l),m=(_==null?void 0:_.quantity)??(d==null?void 0:d.quantity)??0;a.set(l,{uid:l,quantity:m+c.delta,giftOptions:(_==null?void 0:_.giftOptions)??c.giftOptions,customFields:(_==null?void 0:_.customFields)??c.customFields})}),o.forEach(c=>{a.has(c)||a.set(c,{uid:c,quantity:z})}),{itemsToAdd:n,replaceItemsToRemove:r,itemsToUpdate:Array.from(a.values())}},z=0,gt=async e=>{const t=p.cartId,n=Q();if(!t)return Promise.reject(new Error("Cart ID is not set"));if(!n)return Promise.reject(new Error("Cart is not set"));const{itemsToAdd:r,replaceItemsToRemove:o,itemsToUpdate:i}=kr(e,n.items);let s=null;return i.length>0&&(s=await Ie(t,i).catch(u=>Promise.reject(new Error(u)))),r.length>0&&(s=await E(Oe,{variables:{cartId:t,cartItems:r.map(({parentSku:u,quantity:a,optionsUIDs:c,enteredOptions:l,customFields:_})=>({sku:u,quantity:a,selected_options:c,entered_options:l,..._||{}}))}}).then(({errors:u,data:a})=>{var d,m,I,f,b;const c=((I=(m=(d=a==null?void 0:a.addProductsToCart)==null?void 0:d.cart)==null?void 0:m.itemsV2)==null?void 0:I.items)||[],l=Me(c,e.map(S=>S.uid)),_=[...((f=a==null?void 0:a.addProductsToCart)==null?void 0:f.user_errors)??[],...u??[],...l];if(_.length>0)return v(_);if(o.length>0){const S=new Map(c.map(C=>[C.uid,C.quantity])),T=new Map(i.map(({uid:C,quantity:A})=>[C,A])),y=new Map;o.forEach(({uid:C,previousQty:A})=>{y.has(C)||y.set(C,T.get(C)??A)});const O=Array.from(y.entries()).map(([C,A])=>{const P=S.get(C);if(P===void 0)return{uid:C,quantity:z};const G=Math.max(z,P-A);return G===P?null:{uid:C,quantity:G}}).filter(C=>C!==null);if(O.length>0)return Ie(t,O).catch(C=>Promise.reject(new Error(`Failed to update products in cart: ${C}`)))}return Promise.resolve(U((b=a==null?void 0:a.addProductsToCart)==null?void 0:b.cart))}).then(u=>(g.emit("cart/updated",u),g.emit("cart/data",u),M(u,e,p.locale??"en-US"),Promise.resolve(u))).catch(u=>Promise.reject(new Error(`Failed to add products to cart: ${u}`)))),s},Ie=async(e,t)=>E(Mr,{variables:{cartId:e,cartItems:t.map(({uid:n,quantity:r,giftOptions:o})=>({cart_item_uid:n,quantity:r,...o}))}}).then(({errors:n,data:r})=>{var u,a,c;const o=Me(((a=(u=r==null?void 0:r.updateCartItems)==null?void 0:u.cart)==null?void 0:a.itemsV2.items)||[],t.map(l=>l.uid)),i=[...((c=r==null?void 0:r.updateCartItems)==null?void 0:c.errors)??[],...n??[],...o],s=(r==null?void 0:r.updateCartItems)&&U(r.updateCartItems.cart);if(s&&g.emit("cart/data",s),i.length>0)return v(i);if(g.emit("cart/updated",s),s){const l=s.items.filter(_=>t.some(d=>d.uid===_.uid));g.emit("cart/product/updated",l)}return s&&M(s,t,p.locale??"en-US"),s}),Fe=()=>(p.cartId=null,p.authenticated=!1,Promise.resolve(null)),wr=`
    mutation CREATE_GUEST_CART_MUTATION {
        createGuestCart {
          cart {
            id
          }
        }
    }
`,$e=async()=>{const{disableGuestCart:e}=te.getConfig();if(e)throw new Error("Guest cart is disabled");return await E(wr).then(({data:t})=>{const n=t.createGuestCart.cart.id;return p.cartId=n,n})},qr=`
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
`,Lr=async()=>E(qr,{method:"GET",cache:"force-cache"}).then(({errors:e,data:t})=>e?v(e):Ir(t.storeConfig)),zr=e=>{var t,n;return{countryCode:e.country_code||"US",postCode:e.postcode||"",region:((t=e.region)==null?void 0:t.region)||"",regionId:(n=e.region)==null?void 0:n.id}},Qr=e=>e?{carrierCode:e.carrier_code||"",methodCode:e.method_code||"",amount:e.amount,...e.price_excl_tax&&{amountExclTax:{value:e.price_excl_tax.value,currency:e.price_excl_tax.currency}},...e.price_incl_tax&&{amountInclTax:{value:e.price_incl_tax.value,currency:e.price_incl_tax.currency}}}:null,Br=`
query COUNTRIES_QUERY {
  countries {
    label: full_name_locale
    id
  }
  storeConfig {
    defaultCountry: default_country
  }
}
`,Vr=`
query REGIONS_QUERY($id: String) {
  country(id: $id) {
    available_regions {
      code
			name
    }
  }
}
`,jr=`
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
`,Ct=async e=>{const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:o}=e,i={country_code:n||"US",postcode:r||"",region:{region:(o==null?void 0:o.region)||"",region_id:o==null?void 0:o.id}};return E(jr,{variables:{cartId:t,address:i}}).then(({errors:s,data:u})=>{if(s)return v(s);const c=u.estimateShippingMethods.find(l=>!l.error_message)||null;return g.emit("shipping/estimate",{address:zr(i),shippingMethod:Qr(c)}),c})},Tt=async()=>E(Br,{method:"GET"}).then(({errors:e,data:t})=>{var o,i;if(e)return v(e);const n=((o=t==null?void 0:t.countries)==null?void 0:o.sort((s,u)=>s.label.localeCompare(u.label)))||[],r=((i=t==null?void 0:t.storeConfig)==null?void 0:i.defaultCountry)||"US";return n.forEach(s=>{s.isDefaultCountry=s.id===r}),n}),yt=async e=>E(Vr,{method:"GET",variables:{id:e}}).then(({errors:t,data:n})=>{var r;return t?v(t):((r=n==null?void 0:n.country)==null?void 0:r.available_regions)||[]}),Hr=`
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
  `,mt=async e=>{var u,a;const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:o}=e,i=(u=e.shipping_method)==null?void 0:u.carrier_code,s=(a=e.shipping_method)==null?void 0:a.method_code;return E(Hr,{variables:{cartId:t,address:{country_code:n||"US",postcode:r,region:(o==null?void 0:o.id)!==void 0?{region_id:o.id}:{region:(o==null?void 0:o.region)??""}},shipping_method:{carrier_code:i||"",method_code:s||""}}}).then(({errors:c,data:l})=>{if(c)return v(c);const _=l.estimateTotals;return _?U(_.cart):null})},be=async()=>{const e=p.authenticated?await De():await Ue();return g.emit("cart/data",e),e},Xr=`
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
`;var Yr=(e=>(e.APPEND="APPEND",e.REPLACE="REPLACE",e))(Yr||{});const ht=async(e,t)=>{const n=p.cartId;if(!n)throw Error("Cart ID is not set");return E(Xr,{variables:{cartId:n,couponCodes:e,type:t}}).then(({errors:r,data:o})=>{var u;const i=[...((u=o==null?void 0:o.applyCouponsToCart)==null?void 0:u.user_errors)??[],...r??[]];if(i.length>0)return v(i);const s=U(o.applyCouponsToCart.cart);return g.emit("cart/updated",s),g.emit("cart/data",s),s})},It=()=>{const e=p.locale??"en-US",t=Q();t&&Ar(t,e)},Wr=`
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
`,bt=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return E(Wr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var s;const o=[...((s=r==null?void 0:r.applyGiftCardToCart)==null?void 0:s.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(r.applyGiftCardToCart.cart);return g.emit("cart/updated",i),g.emit("cart/data",i),i&&M(i,[],p.locale??"en-US"),i})},Kr=`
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
`,Et=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return E(Kr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var s;const o=[...((s=r==null?void 0:r.addProductsToCart)==null?void 0:s.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(r.removeGiftCardFromCart.cart);return g.emit("cart/updated",i),g.emit("cart/data",i),i&&M(i,[],p.locale??"en-US"),i})},Jr=`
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
`,St=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");const{recipientName:n,senderName:r,message:o,giftReceiptIncluded:i,printedCardIncluded:s,giftWrappingId:u,isGiftWrappingSelected:a}=e;return E(Jr,{variables:{cartId:t,giftMessage:{from:r,to:n,message:o},giftWrappingId:a?u:null,giftReceiptIncluded:i,printedCardIncluded:s}}).then(({errors:c,data:l})=>{var m;const _=[...((m=l==null?void 0:l.addProductsToCart)==null?void 0:m.user_errors)??[],...c??[]];if(_.length>0)return v(_);const d=U(l.setGiftOptionsOnCart.cart);return g.emit("cart/updated",d),g.emit("cart/data",d),d&&M(d,[],p.locale??"en-US"),d})},Zr=`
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
`,vt=async({ruleId:e,sku:t,quantity:n,enteredOptions:r,selectedOptions:o})=>{const s={cart_id:p.cartId||await $e().then(u=>u),rule_id:e,sku:t};return n!=null&&(s.quantity=n),r!=null&&r.length&&(s.entered_options=r.map(({uid:u,value:a})=>({uid:u,value:a}))),o!=null&&o.length&&(s.selected_options=o),E(Zr,{variables:{input:s}}).then(({errors:u,data:a})=>{var I;const c=[...u??[]];if(c.length>0)return v(c);const l=(I=a==null?void 0:a.selectFreeGiftForCart)==null?void 0:I.cart;if(!l)throw new Error("selectFreeGiftForCart did not return a cart");const _=U(l),d=Q(),m=(d==null?void 0:d.items)||[];if(g.emit("cart/updated",_),g.emit("cart/data",_),_){const f=_.items.filter(b=>!m.some(S=>S.uid===b.uid));f.length>0&&g.emit("cart/product/added",f),M(_,_.items.filter(b=>b.sku===t||b.topLevelSku===t),p.locale??"en-US")}return _})},ke=`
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
`,et=`
  query GUEST_AVAILABLE_FREE_GIFTS_QUERY($cartId: String!) {
    cart(cart_id: $cartId) {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${ke}
`,rt=`
  query CUSTOMER_AVAILABLE_FREE_GIFTS_QUERY {
    cart: customerCart {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${ke}
`,At=async()=>{if(p.authenticated)return E(rt,{method:"POST"}).then(({errors:t,data:n})=>{var r;return t?(v(t),[]):W((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)});const e=p.cartId;if(!e)throw new Error("No cart ID found");return E(et,{method:"POST",cache:"no-cache",variables:{cartId:e}}).then(({errors:t,data:n})=>{var r;return t?(v(t),[]):W((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)})};export{Yr as ApplyCouponsStrategy,Z as a,dt as addProductsToCart,ht as applyCouponsToCart,bt as applyGiftCardToCart,ft as b,st as c,te as config,$e as createGuestCart,Nr as d,E as fetchGraphQl,At as getAvailableFreeGiftsForCart,K as getCartData,Q as getCartDataFromCache,_t as getConfig,Tt as getCountries,De as getCustomerCartPayload,Ct as getEstimateShipping,mt as getEstimatedTotals,Ue as getGuestCartPayload,yt as getRegions,Lr as getStoreConfig,Ee as initialize,H as initializeCart,pt as p,It as publishShoppingCartViewEvent,be as refreshCart,lt as removeFetchGraphQlHeader,Et as removeGiftCardFromCart,Fe as resetCart,p as s,vt as selectFreeGiftForCart,ct as setEndpoint,ut as setFetchGraphQlHeader,at as setFetchGraphQlHeaders,St as setGiftOptionsOnCart,gt as updateProductsFromCart};
//# sourceMappingURL=api.js.map
