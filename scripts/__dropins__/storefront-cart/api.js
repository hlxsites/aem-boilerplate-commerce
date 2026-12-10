/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as g}from"@dropins/tools/event-bus.js";import{Initializer as Ue,merge as Pe}from"@dropins/tools/lib.js";import{CART_FRAGMENT as N}from"./fragments.js";import{FetchGraphQL as xe}from"@dropins/tools/fetch-graphql.js";function Ge(e){const t=document.cookie.split(";");for(let n=0;n<t.length;n++){const r=t[n].trim();if(r.indexOf(`${e}=`)===0)return r.substring(e.length+1)}return null}const W="DROPIN__CART__CART__AUTHENTICATED";function Fe(e){e?sessionStorage.setItem("DROPIN__CART__CART__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__CART__DATA")}function L(){const e=sessionStorage.getItem("DROPIN__CART__CART__DATA");return e?JSON.parse(e):null}function jr(e){e?sessionStorage.setItem("DROPIN__CART__SHIPPING__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__SHIPPING__DATA")}function $e(e){e?localStorage.setItem(W,"true"):localStorage.removeItem(W)}function Me(){return localStorage.getItem(W)==="true"}const ke={cartId:null,authenticated:Me()},p=new Proxy(ke,{set(e,t,n){var r;if(e[t]=n,t==="cartId"){if(n===p.cartId)return!0;if(n===null)return document.cookie="DROPIN__CART__CART-ID=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/",!0;const i=(r=p.config)==null?void 0:r.cartExpiresInDays;i||console.warn('Missing "expiresInDays" config. Cookie expiration will default to 30 days.');const o=new Date;o.setDate(o.getDate()+(i??30)),document.cookie=`DROPIN__CART__CART-ID=${n}; expires=${o.toUTCString()}; path=/`}return t==="authenticated"&&$e(n),!0},get(e,t){return t==="cartId"?Ge("DROPIN__CART__CART-ID"):e[t]}}),ye=new Ue({init:async e=>{const t={disableGuestCart:!1,...e};ye.config.setConfig(t),V().catch(console.error)},listeners:()=>[g.on("authenticated",e=>{p.authenticated&&!e?g.emit("cart/reset",void 0):e&&!p.authenticated&&(p.authenticated=e,V().catch(console.error))},{eager:!0}),g.on("locale",async e=>{e!==p.locale&&(p.locale=e,V().catch(console.error))}),g.on("cart/reset",()=>{Re().catch(console.error),g.emit("cart/data",null)}),g.on("cart/data",e=>{Fe(e)}),g.on("checkout/updated",e=>{!e||(e==null?void 0:e.type)==="quote"||Te().catch(console.error)}),g.on("requisitionList/alert",()=>{Te().catch(console.error)})]}),Z=ye.config,{setEndpoint:Xr,setFetchGraphQlHeader:Wr,removeFetchGraphQlHeader:Yr,setFetchGraphQlHeaders:Kr,fetchGraphQl:b,getConfig:Jr}=new xe().getMethods(),me=e=>{const t=new Set;return e.forEach(n=>{n==null||n.split(`
`).forEach(r=>{const i=r.trim();i&&t.add(i)})}),Array.from(t)},qe=e=>e.flatMap(({uid:t,errors:n})=>{const r=new Set;return(n??[]).flatMap(({message:i})=>{const o=me([i]).filter(c=>!r.has(c));return o.forEach(c=>r.add(c)),o.length?[{uid:t,text:o.join(`
`)}]:[]})});function we(e){const t=[];for(const n of e??[]){const r=String((n==null?void 0:n.uid)??"");if(!r)continue;const i=((n==null?void 0:n.options)??[]).filter(Boolean).map(o=>{var c,u;return{uid:String(o.uid??""),label:String(o.label??((c=o.product)==null?void 0:c.name)??((u=o.product)==null?void 0:u.sku)??""),isDefault:!!o.is_default}}).filter(o=>o.uid.length>0);i.length&&t.push({uid:r,title:String(n.title??""),required:!!n.required,position:typeof n.position=="number"?n.position:void 0,values:i})}return t}function Le(e){var r,i;const t=(r=e==null?void 0:e.configurable_options)!=null&&r.length?e.configurable_options.map(o=>({uid:o.uid,attributeUid:o.attribute_uid??o.uid??"",label:o.label??"",values:(o.values??[]).map(c=>({uid:c.uid??"",label:c.label??""}))})):void 0,n=(i=e==null?void 0:e.items)!=null&&i.length&&Array.isArray(e.items)?we(e.items):void 0;return{sku:(e==null?void 0:e.sku)??"",parentSku:(e==null?void 0:e.parent_sku)??(e==null?void 0:e.parentSku)??void 0,name:(e==null?void 0:e.name)??(e==null?void 0:e.sku)??"",typeName:e==null?void 0:e.__typename,thumbnail:e!=null&&e.thumbnail?{url:e.thumbnail.url,label:e.thumbnail.label}:null,configurableOptions:t,bundleItems:n!=null&&n.length?n:void 0}}function Y(e){return e!=null&&e.length?e.map(t=>({ruleId:t.rule_id,ruleLabel:t.rule_label!=null&&String(t.rule_label).trim()!==""?String(t.rule_label).trim():void 0,giftQty:t.gift_qty??1,availableSkus:t.available_skus??[],products:(t.products??[]).map(Le)})):[]}function ee(e){return typeof e.is_salable=="boolean"?e.is_salable:typeof e.is_available=="boolean"?e.is_available:!0}function D(e){var n,r,i,o,c,u,_,s,l,a,d,T,m,f,h,A;if(!e)return null;const t={appliedGiftCards:((n=e==null?void 0:e.applied_gift_cards)==null?void 0:n.map(C=>{var F,$,M;const I={code:C.code??"",appliedBalance:{value:C.applied_balance.value??0,currency:C.applied_balance.currency??"USD"},currentBalance:{value:C.current_balance.value??0,currency:C.current_balance.currency??"USD"},expirationDate:C.expiration_date??""},E=(F=I==null?void 0:I.currentBalance)==null?void 0:F.value,U=($=I==null?void 0:I.appliedBalance)==null?void 0:$.value,R=(M=I==null?void 0:I.currentBalance)==null?void 0:M.currency,q=E-U>0?E-U:0;return{...I,giftCardBalance:{value:q,currency:R}}}))??[],id:e.id,totalQuantity:tr(e),totalUniqueItems:e.itemsV2.items.length,totalGiftOptions:Qe((r=e==null?void 0:e.prices)==null?void 0:r.gift_options),giftReceiptIncluded:(e==null?void 0:e.gift_receipt_included)??!1,printedCardIncluded:(e==null?void 0:e.printed_card_included)??!1,cartGiftWrapping:((i=e==null?void 0:e.available_gift_wrappings)==null?void 0:i.map(C=>{var I,E,U,R,P;return{design:C.design??"",uid:C.uid,selected:((I=e==null?void 0:e.gift_wrapping)==null?void 0:I.uid)===C.uid,image:{url:((E=C==null?void 0:C.image)==null?void 0:E.url)??"",label:((U=C.image)==null?void 0:U.label)??""},price:{currency:((R=C==null?void 0:C.price)==null?void 0:R.currency)??"USD",value:((P=C==null?void 0:C.price)==null?void 0:P.value)??0}}}))??[],giftMessage:{senderName:((o=e==null?void 0:e.gift_message)==null?void 0:o.from)??"",recipientName:((c=e==null?void 0:e.gift_message)==null?void 0:c.to)??"",message:((u=e==null?void 0:e.gift_message)==null?void 0:u.message)??""},errors:Ye(e==null?void 0:e.itemsV2),items:de(e==null?void 0:e.itemsV2),miniCartMaxItems:de(e==null?void 0:e.itemsV2).slice(0,((_=p.config)==null?void 0:_.miniCartMaxItemsDisplay)??10),total:{includingTax:{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency},excludingTax:{value:e.prices.grand_total_excluding_tax.value,currency:e.prices.grand_total_excluding_tax.currency}},discount:pe(e.prices.discounts,e.prices.grand_total.currency),subtotal:{excludingTax:{value:(s=e.prices.subtotal_excluding_tax)==null?void 0:s.value,currency:(l=e.prices.subtotal_excluding_tax)==null?void 0:l.currency},includingTax:{value:(a=e.prices.subtotal_including_tax)==null?void 0:a.value,currency:(d=e.prices.subtotal_including_tax)==null?void 0:d.currency},includingDiscountOnly:{value:(T=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:T.value,currency:(m=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:m.currency}},appliedTaxes:fe(e.prices.applied_taxes),totalTax:pe(e.prices.applied_taxes,e.prices.grand_total.currency),appliedDiscounts:fe(e.prices.discounts),isVirtual:e.is_virtual,addresses:{shipping:e.shipping_addresses&&ir(e)},isGuestCart:!p.authenticated,hasOutOfStockItems:or(e),hasFullyOutOfStockItems:sr(e),appliedCoupons:e.applied_coupons,hasAvailableFreeGifts:!!(e!=null&&e.has_available_free_gifts),availableFreeGifts:Y(e==null?void 0:e.available_free_gifts)};return Pe(t,(A=(h=(f=Z.getConfig().models)==null?void 0:f.CartModel)==null?void 0:h.transformer)==null?void 0:A.call(h,e))}function Qe(e){var t,n,r,i,o,c,u,_,s,l,a,d;return{giftWrappingForItems:{value:((t=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:t.value)??0,currency:((n=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:n.currency)??"USD"},giftWrappingForItemsInclTax:{value:((r=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:r.value)??0,currency:((i=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:i.currency)??"USD"},giftWrappingForOrder:{value:((o=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:o.value)??0,currency:((c=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:c.currency)??"USD"},giftWrappingForOrderInclTax:{value:((u=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:u.value)??0,currency:((_=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:_.currency)??"USD"},printedCard:{value:((s=e==null?void 0:e.printed_card)==null?void 0:s.value)??0,currency:((l=e==null?void 0:e.printed_card)==null?void 0:l.currency)??"USD"},printedCardInclTax:{value:((a=e==null?void 0:e.printed_card_incl_tax)==null?void 0:a.value)??0,currency:((d=e==null?void 0:e.printed_card_incl_tax)==null?void 0:d.currency)??"USD"}}}function pe(e,t){return e!=null&&e.length?e.reduce((n,r)=>({value:n.value+r.amount.value,currency:r.amount.currency}),{value:0,currency:t}):{value:0,currency:t}}function Be(e,t){var n,r,i,o;return{src:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.url:((r=(n=t.configured_variant)==null?void 0:n.thumbnail)==null?void 0:r.url)||t.product.thumbnail.url,alt:e!=null&&e.useConfigurableParentThumbnail?t.product.thumbnail.label:((o=(i=t.configured_variant)==null?void 0:i.thumbnail)==null?void 0:o.label)||t.product.thumbnail.label}}function ze(e){var t,n,r,i;return e.__typename==="ConfigurableCartItem"?{value:(n=(t=e.configured_variant)==null?void 0:t.price_range)==null?void 0:n.maximum_price.regular_price.value,currency:(i=(r=e.configured_variant)==null?void 0:r.price_range)==null?void 0:i.maximum_price.regular_price.currency}:e.__typename==="GiftCardCartItem"?{value:e.prices.price.value,currency:e.prices.price.currency}:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency}}function Ie(e,t){return e!=null&&e.length&&[...e].sort((r,i)=>i.quantity-r.quantity).find(r=>t>=r.quantity)||null}function Ve(e){var c,u,_;const t=e.quantity;if(e.__typename==="BundleCartItem"&&((c=e.prices)!=null&&c.row_catalog_discount))return e.prices.row_catalog_discount.amount_off>0;const n=e.__typename==="ConfigurableCartItem",r=n?(u=e.configured_variant)==null?void 0:u.price_tiers:e.product.price_tiers,i=n?(_=e.configured_variant)==null?void 0:_.price_range:e.product.price_range,o=Ie(r,t);return o?o.discount.amount_off>0:(i==null?void 0:i.maximum_price.discount.amount_off)>0}function He(e){var t,n,r;return{senderName:((t=e==null?void 0:e.gift_message)==null?void 0:t.from)??"",recipientName:((n=e==null?void 0:e.gift_message)==null?void 0:n.to)??"",message:((r=e==null?void 0:e.gift_message)==null?void 0:r.message)??""}}function je(e){return{currency:(e==null?void 0:e.currency)??"USD",value:(e==null?void 0:e.value)??0}}function Xe(e){var r,i;const t=(r=e==null?void 0:e.product)==null?void 0:r.discounts;if(Array.isArray(t)&&t.length>0)return t;const n=(i=e==null?void 0:e.prices)==null?void 0:i.discounts;if(Array.isArray(n)&&n.length>0)return n}function he(e){if(!(e!=null&&e.is_free_gift))return!1;const t=Xe(e);return Array.isArray(t)&&t.length>0}function w(e,t,n="unit"){var i,o;const r=t.currency??"USD";if(!(e!=null&&e.is_free_gift))return{value:t.value,currency:t.currency??"USD"};if(he(e)){if(n==="unit")return{value:Number(t.value??0),currency:r};const c=Number(t.value??0),u=Number(((o=(i=e.prices)==null?void 0:i.original_row_total)==null?void 0:o.value)??NaN);return Number.isFinite(u)&&c===u?{value:0,currency:r}:{value:c,currency:r}}return{value:0,currency:r}}function de(e){var n;if(!((n=e==null?void 0:e.items)!=null&&n.length))return[];const t=p.config;return e.items.map(r=>{var l,a,d,T,m,f,h,A,C,I,E,U,R,P,q,F,$,M,te,ne,ie,oe,ce;const i=!!(r!=null&&r.is_free_gift)&&he(r)&&Number(((a=(l=r.prices)==null?void 0:l.row_total)==null?void 0:a.value)??NaN)===Number(((T=(d=r.prices)==null?void 0:d.original_row_total)==null?void 0:T.value)??NaN),o=w(r,r.prices.row_total,"line"),c=i?{value:0,currency:((m=r.prices.row_total_including_tax)==null?void 0:m.currency)??((f=r.prices.row_total)==null?void 0:f.currency)??"USD"}:w(r,r.prices.row_total_including_tax,"line"),u=ee(r),_=!!((h=r.backorder_message)!=null&&h.trim()),s=r.__typename==="BundleCartItem"?Ze(r.bundle_options):null;return{giftWrappingAvailable:((A=r==null?void 0:r.product)==null?void 0:A.gift_wrapping_available)??!1,giftWrappingPrice:je((C=r==null?void 0:r.product)==null?void 0:C.gift_wrapping_price),giftMessage:He(r),productGiftWrapping:((I=r==null?void 0:r.available_gift_wrapping)==null?void 0:I.map(y=>{var se,ue,le,ae,_e;return{design:y.design??"",uid:y.uid,selected:((se=r.gift_wrapping)==null?void 0:se.uid)===y.uid,image:{url:((ue=y==null?void 0:y.image)==null?void 0:ue.url)??"",label:((le=y.image)==null?void 0:le.label)??""},price:{currency:((ae=y==null?void 0:y.price)==null?void 0:ae.currency)??"USD",value:((_e=y==null?void 0:y.price)==null?void 0:_e.value)??0}}}))??[],itemType:r.__typename,uid:r.uid,giftMessageAvailable:We(r.product.gift_message_available),url:{urlKey:r.product.url_key,categories:r.product.categories.map(y=>y.url_key)},canonicalUrl:r.product.canonical_url,categories:r.product.categories.map(y=>y.name),priceTiers:r.__typename==="ConfigurableCartItem"?((U=(E=r.configured_variant)==null?void 0:E.price_tiers)==null?void 0:U.map(y=>y))||[]:((R=r.product.price_tiers)==null?void 0:R.map(y=>y))||[],quantity:r.quantity,sku:lr(r),topLevelSku:r.product.sku,name:r.product.name,image:Be(t,r),price:w(r,r.prices.price,"unit"),taxedPrice:w(r,r.prices.price_including_tax,"unit"),fixedProductTaxes:r.prices.fixed_product_taxes,rowTotal:o,rowTotalIncludingTax:c,links:nr(r.links),total:{value:(P=r.prices.original_row_total)==null?void 0:P.value,currency:(q=r.prices.original_row_total)==null?void 0:q.currency},discount:{value:r.prices.total_item_discount.value,currency:r.prices.total_item_discount.currency,label:(F=r.prices.discounts)==null?void 0:F.map(y=>y.label)},regularPrice:ze(r),originalItemPrice:{value:($=r.prices.original_item_price)==null?void 0:$.value,currency:(M=r.prices.original_item_price)==null?void 0:M.currency},discounted:Ve(r),isFreeGift:!!r.is_free_gift,bundleOptions:r.__typename==="BundleCartItem"?Ke(r.bundle_options):null,bundleOptionsUIDs:r.__typename==="BundleCartItem"?Je(r.bundle_options):null,...s?{bundleOptionQuantities:s}:{},selectedOptions:(te=ge(r.configurable_options))==null?void 0:te.options,selectedOptionsUIDs:(ne=ge(r.configurable_options))==null?void 0:ne.uids,customizableOptions:rr(r.customizable_options),customizableOptionEntries:er(r.customizable_options),sender:r.__typename==="GiftCardCartItem"?r.sender_name:null,senderEmail:r.__typename==="GiftCardCartItem"?r.sender_email:null,recipient:r.__typename==="GiftCardCartItem"?r.recipient_name:null,recipientEmail:r.__typename==="GiftCardCartItem"?r.recipient_email:null,message:r.__typename==="GiftCardCartItem"?r.message:null,discountedTotal:{value:o.value,currency:o.currency},onlyXLeftInStock:r.__typename==="ConfigurableCartItem"?(ie=r.configured_variant)==null?void 0:ie.only_x_left_in_stock:r.product.only_x_left_in_stock,lowInventory:u&&r.product.only_x_left_in_stock!=null,insufficientQuantity:!_&&(r.__typename==="ConfigurableCartItem"?r.configured_variant:r.product).stock_status==="IN_STOCK"&&!u,outOfStock:!_&&r.product.stock_status==="OUT_OF_STOCK"&&!u,...(oe=r.backorder_message)!=null&&oe.trim()?{backorderMessage:r.backorder_message.trim()}:{},...!u&&((ce=r.not_available_message)!=null&&ce.trim())?{notAvailableMessage:r.not_available_message.trim()}:{},stockLevel:cr(r),discountPercentage:ur(r),savingsAmount:ar(r),productAttributes:_r(r)}})}function We(e){switch(+e){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}}function Ye(e){const t=qe((e==null?void 0:e.items)??[]);return t.length?t:null}function fe(e){return e!=null&&e.length?e.map(t=>({amount:{value:t.amount.value,currency:t.amount.currency},label:t.label,coupon:t.coupon})):[]}function Ke(e){const t=e==null?void 0:e.map(r=>({uid:r==null?void 0:r.uid,label:r==null?void 0:r.label,value:((r==null?void 0:r.values)??[]).map(i=>{if(!i)return"";const o=i.label;return o?typeof i.quantity=="number"&&Number.isFinite(i.quantity)&&i.quantity>0&&i.quantity!==1?`${i.quantity} x ${o}`:o:o??""}).join(", ")})),n={};return t==null||t.forEach(r=>{n[r.label]=r.value}),Object.keys(n).length>0?n:null}function Je(e){if(!(e!=null&&e.length))return null;const t=[];return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&t.push(r.uid)})}),t.length>0?t:null}function Ze(e){if(!(e!=null&&e.length))return null;const t={};return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(r=>{r!=null&&r.uid&&typeof r.quantity=="number"&&Number.isFinite(r.quantity)&&r.quantity>0&&(t[r.uid]=r.quantity)})}),Object.keys(t).length>0?t:null}function ge(e){const t=e==null?void 0:e.map(i=>({uid:i.configurable_product_option_uid,label:i.option_label,value:i.value_label,valueUid:i.configurable_product_option_value_uid})),n={},r={};return t==null||t.forEach(i=>{n[i.label]=i.value,r[i.label]=i.valueUid}),{options:Object.keys(n).length>0?n:null,uids:Object.keys(r).length>0?r:null}}function er(e){if(e!=null&&e.length)return e.map(t=>({uid:t.customizable_option_uid,label:t.label,type:t.type,values:(t.values??[]).map(n=>({uid:n.customizable_option_value_uid,label:n.label,value:n.value}))}))}function rr(e){const t=e==null?void 0:e.map(r=>({uid:r.customizable_option_uid,label:r.label,type:r.type,values:r.values.map(i=>({uid:i.customizable_option_value_uid,label:i.label,value:i.value}))})),n={};return t==null||t.forEach(r=>{var i;switch(r.type){case"field":case"area":case"date_time":n[r.label]=r.values[0].value;break;case"radio":case"drop_down":n[r.label]=r.values[0].label;break;case"multiple":case"checkbox":n[r.label]=r.values.reduce((o,c)=>o?`${o}, ${c.label}`:c.label,"");break;case"file":{const o=new DOMParser,c=r.values[0].value,_=((i=o.parseFromString(c,"text/html").querySelector("a"))==null?void 0:i.textContent)||"";n[r.label]=_;break}}}),n}function tr(e){var t,n;return((t=p.config)==null?void 0:t.cartSummaryDisplayTotal)===0?e.itemsV2.items.length:((n=p.config)==null?void 0:n.cartSummaryDisplayTotal)===1?e.total_quantity:e.itemsV2.items.length}function nr(e){return(e==null?void 0:e.length)>0?{count:e.length,result:e.map(t=>t.title).join(", ")}:null}function ir(e){var t,n,r,i;return(t=e.shipping_addresses)!=null&&t.length?(n=e.shipping_addresses)==null?void 0:n.map(o=>({countryCode:o.country.code,zipCode:o.postcode,regionCode:o.region.code})):(r=e.addresses)!=null&&r.length?(i=e.addresses)==null?void 0:i.filter(o=>o.default_shipping).map(o=>{var c;return o.default_shipping&&{countryCode:o.country_code,zipCode:o.postcode,regionCode:(c=o.region)==null?void 0:c.region_code}}):null}function or(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var i;return(i=r.backorder_message)!=null&&i.trim()?!1:!ee(r)})}function cr(e){return e.not_available_message?e.product.quantity!=null?e.product.quantity:"noNumber":null}function sr(e){var t,n;return(n=(t=e==null?void 0:e.itemsV2)==null?void 0:t.items)==null?void 0:n.some(r=>{var i,o;return!((i=r.backorder_message)!=null&&i.trim())&&!ee(r)&&((o=r==null?void 0:r.product)==null?void 0:o.stock_status)==="OUT_OF_STOCK"})}function ur(e){var i,o,c,u,_,s,l,a,d,T;const t=e.quantity;if(e.__typename==="BundleCartItem"){const m=(o=(i=e.prices)==null?void 0:i.catalog_discount)==null?void 0:o.percent_off;return m>0?Math.round(m):void 0}const n=Ie(e.product.price_tiers,t);if(n)return Math.round(n.discount.percent_off);let r;if(e.__typename==="ConfigurableCartItem"?r=(s=(_=(u=(c=e==null?void 0:e.configured_variant)==null?void 0:c.price_range)==null?void 0:u.maximum_price)==null?void 0:_.discount)==null?void 0:s.percent_off:r=(T=(d=(a=(l=e==null?void 0:e.product)==null?void 0:l.price_range)==null?void 0:a.maximum_price)==null?void 0:d.discount)==null?void 0:T.percent_off,r!==0)return Math.round(r)}function lr(e){var t;return e.__typename==="ConfigurableCartItem"?e.configured_variant.sku:((t=e.product)==null?void 0:t.variantSku)||e.product.sku}function ar(e){var r,i,o,c,u,_;const t=((i=(r=e==null?void 0:e.prices)==null?void 0:r.original_row_total)==null?void 0:i.value)-((c=(o=e==null?void 0:e.prices)==null?void 0:o.row_total)==null?void 0:c.value),n=(_=(u=e==null?void 0:e.prices)==null?void 0:u.row_total)==null?void 0:_.currency;if(t!==0)return{value:t,currency:n}}function _r(e){var t,n,r;return(r=(n=(t=e==null?void 0:e.product)==null?void 0:t.custom_attributesV2)==null?void 0:n.items)==null?void 0:r.map(i=>{const o=i.code.split("_").map(c=>c.charAt(0).toUpperCase()+c.slice(1)).join(" ");return{...i,code:o}})}function pr(e){var r,i;if(!e)return null;const t=o=>{switch(o){case 1:return"EXCLUDING_TAX";case 2:return"INCLUDING_TAX";case 3:return"INCLUDING_EXCLUDING_TAX";default:return"EXCLUDING_TAX"}},n=o=>{switch(+o){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}};return{displayMiniCart:e.minicart_display,miniCartMaxItemsDisplay:e.minicart_max_items,cartExpiresInDays:e.cart_expires_in_days,cartSummaryDisplayTotal:e.cart_summary_display_quantity,cartSummaryMaxItems:e.max_items_in_order_summary,defaultCountry:e.default_country,categoryFixedProductTaxDisplaySetting:e.category_fixed_product_tax_display_setting,productFixedProductTaxDisplaySetting:e.product_fixed_product_tax_display_setting,salesFixedProductTaxDisplaySetting:e.sales_fixed_product_tax_display_setting,shoppingCartDisplaySetting:{zeroTax:e.shopping_cart_display_zero_tax,subtotal:t(e.shopping_cart_display_subtotal),price:t(e.shopping_cart_display_price),shipping:t(e.shopping_cart_display_shipping),fullSummary:e.shopping_cart_display_full_summary,grandTotal:e.shopping_cart_display_grand_total,taxGiftWrapping:e.shopping_cart_display_tax_gift_wrapping},useConfigurableParentThumbnail:e.configurable_thumbnail_source==="parent",allowGiftWrappingOnOrder:n(e==null?void 0:e.allow_gift_wrapping_on_order),allowGiftWrappingOnOrderItems:n(e==null?void 0:e.allow_gift_wrapping_on_order_items),allowGiftMessageOnOrder:n(e==null?void 0:e.allow_order),allowGiftMessageOnOrderItems:n(e==null?void 0:e.allow_items),allowGiftReceipt:!!+(e==null?void 0:e.allow_gift_receipt),allowPrintedCard:!!+(e==null?void 0:e.allow_printed_card),printedCardPrice:{currency:((r=e==null?void 0:e.printed_card_priceV2)==null?void 0:r.currency)??"",value:((i=e==null?void 0:e.printed_card_priceV2)==null?void 0:i.value)!=null?+e.printed_card_priceV2.value:0},cartGiftWrapping:t(+e.cart_gift_wrapping),cartPrintedCard:t(+e.cart_printed_card)}}const S=e=>{const t=e.findIndex(({extensions:o})=>(o==null?void 0:o.category)==="graphql-authorization")>-1,n=e.findIndex(({path:o,extensions:c})=>(c==null?void 0:c.category)==="graphql-no-such-entity"&&!(o!=null&&o.includes("applyCouponsToCart")))>-1,r=me(e.map(o=>o.message)).join(" "),i=e.findIndex(({path:o,extensions:c})=>(c==null?void 0:c.category)==="graphql-input"&&(o==null?void 0:o.includes("cart")))>-1;if(t||n||i)return Re(),console.error(r),null;throw Error(r)},Ee=`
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
`;function Q(e){const{cart:t,locale:n="en-US"}=e;return{id:t.id,items:be(t.items,n),prices:{subtotalExcludingTax:t.subtotal.excludingTax,subtotalIncludingTax:t.subtotal.includingTax},totalQuantity:t.totalUniqueItems,possibleOnepageCheckout:void 0,giftMessageSelected:void 0,giftWrappingSelected:void 0,source:void 0}}function be(e,t){return e.map(n=>({canApplyMsrp:!1,formattedPrice:dr(t,n.price.currency,n.price.value),id:n.uid,prices:{price:n.price,discount:n.discount&&n.discount.value!==void 0?{value:n.discount.value,currency:n.discount.currency}:void 0},product:{productId:n.uid,name:n.name,sku:n.sku,topLevelSku:n.topLevelSku,specialToDate:void 0,specialFromDate:void 0,newToDate:void 0,newFromDate:void 0,createdAt:void 0,updatedAt:void 0,manufacturer:void 0,countryOfManufacture:void 0,categories:n.categories,productType:n.itemType,pricing:{regularPrice:n.regularPrice.value,minimalPrice:void 0,maximalPrice:void 0,specialPrice:fr(n),tierPricing:void 0,currencyCode:n.regularPrice.currency},canonicalUrl:n.canonicalUrl,mainImageUrl:n.image.src,image:{src:n.image.src,alt:n.image.alt}},configurableOptions:n.selectedOptions?Object.entries(n.selectedOptions).map(([r,i],o)=>({id:o+1,optionLabel:r,valueId:o+1,valueLabel:i})):[],bundleOptions:n.bundleOptions?Object.entries(n.bundleOptions).map(([r,i],o)=>({id:(o+1).toString(),optionLabel:r,valueId:o+1,valueLabel:i})):[],customizableOptions:n.customizableOptions?Object.entries(n.customizableOptions).map(([r,i],o)=>({id:(o+1).toString(),optionLabel:r,valueId:o+1,valueLabel:i})):[],quantity:n.quantity,selectedOptions:(()=>{const r={...n.selectedOptions,...n.bundleOptions,...n.customizableOptions};return Object.keys(r).length>0?r:void 0})()}))}function dr(e,t,n){const r=e.replace("_","-");return new Intl.NumberFormat(r,{style:"currency",currency:t}).format(n)}function fr(e){var t;if(e.discounted)return(t=e.price)==null?void 0:t.value}const v={SHOPPING_CART_CONTEXT:"shoppingCartContext",PRODUCT_CONTEXT:"productContext",CHANGED_PRODUCTS_CONTEXT:"changedProductsContext",CHANNEL_CONTEXT:"channelContext"},x={OPEN_CART:"open-cart",ADD_TO_CART:"add-to-cart",REMOVE_FROM_CART:"remove-from-cart",SHOPPING_CART_VIEW:"shopping-cart-view",INITIATE_CHECKOUT:"initiate-checkout"};function re(){return window.adobeDataLayer=window.adobeDataLayer||[],window.adobeDataLayer}function O(e,t){const n=re();n.push({[e]:null}),n.push({[e]:t})}function B(e,t){re().push(r=>{const i=r.getState?r.getState():{};r.push({event:e,eventInfo:{...i,...t}})})}function gr(){return{_id:"https://ns.adobe.com/xdm/channels/web",_type:"https://ns.adobe.com/xdm/channel-types/web"}}function z(){O(v.CHANNEL_CONTEXT,gr())}function Cr(e,t,n){const r=Q({cart:e,locale:n});z(),O(v.SHOPPING_CART_CONTEXT,{...r});const i=be(t,n);O(v.CHANGED_PRODUCTS_CONTEXT,{items:i}),B(x.OPEN_CART),i.forEach(o=>{O(v.PRODUCT_CONTEXT,o.product),k(r,[o],x.ADD_TO_CART)})}function Tr(e,t){const n=Q({cart:e,locale:t});z(),O(v.SHOPPING_CART_CONTEXT,{...n}),B(x.SHOPPING_CART_VIEW)}function k(e,t,n){const r={items:t};z(),O(v.SHOPPING_CART_CONTEXT,{...e}),O(v.CHANGED_PRODUCTS_CONTEXT,{...r}),B(n)}function G(e,t,n){const r=Q({cart:e,locale:n}),i=r.items,o=re(),c=o.getState?o.getState():{},{shoppingCartContext:{items:u=[]}={}}=c;t.forEach(_=>{const s=u.find(a=>a.id===_.uid),l=i.find(a=>a.id===_.uid);!l&&!s||(!s&&l?(O(v.PRODUCT_CONTEXT,l.product),k(r,[l],x.ADD_TO_CART)):s&&!l?(O(v.PRODUCT_CONTEXT,s.product),k(r,[s],x.REMOVE_FROM_CART)):l.quantity>s.quantity?(O(v.PRODUCT_CONTEXT,l.product),k(r,[l],x.ADD_TO_CART)):(O(v.PRODUCT_CONTEXT,l.product),k(r,[l],x.REMOVE_FROM_CART)))})}function Zr(e,t){const n=Q({cart:e,locale:t});z(),O(v.SHOPPING_CART_CONTEXT,{...n}),B(x.INITIATE_CHECKOUT)}const et=async e=>{const t=p.cartId||await De().then(n=>n);return b(Ee,{variables:{cartId:t,cartItems:e.map(({sku:n,parentSku:r,quantity:i,optionsUIDs:o,enteredOptions:c,customFields:u})=>({sku:n,parent_sku:r,quantity:i,selected_options:o,entered_options:c,...u||{}}))}}).then(({errors:n,data:r})=>{var _;const i=[...((_=r==null?void 0:r.addProductsToCart)==null?void 0:_.user_errors)??[],...n??[]];if(i.length>0)return S(i);const o=D(r.addProductsToCart.cart),c=L(),u=(c==null?void 0:c.items)||[];if(g.emit("cart/updated",o),g.emit("cart/data",o),o){const s=o.items.filter(a=>!u.some(d=>d.sku===a.sku)),l=o.items.filter(a=>{const d=u.find(T=>T.sku===a.sku);return d&&a.quantity!==d.quantity});s.length>0&&g.emit("cart/product/added",s),l.length>0&&g.emit("cart/product/updated",l)}if(o){const s=o.items.filter(d=>e.some(({sku:T})=>T.toUpperCase()===d.topLevelSku.toUpperCase())),l=!c||(c.totalQuantity??0)===0,a=(o.totalQuantity??0)>0;l&&a?Cr(o,s,p.locale??"en-US"):G(o,s,p.locale??"en-US")}return o})},yr=`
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
`,mr=`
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
`,Ir=`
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

  ${yr}
  ${N}
`,K=async()=>{const e=p.authenticated,t=p.cartId;if(e)return b(Ir,{method:"POST"}).then(({errors:n,data:r})=>{if(n)return S(n);const i={...r.cart,...r.customer};return D(i)});if(!t)throw new Error("No cart ID found");return b(mr,{method:"POST",cache:"no-cache",variables:{cartId:t}}).then(({errors:n,data:r})=>n?S(n):D(r.cart))},hr=`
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
`,V=async()=>{if(p.initializing)return null;p.initializing=!0,p.config||(p.config=await Rr());const e=p.authenticated?await Se():await Ae();return g.emit("cart/initialized",e),g.emit("cart/data",e),p.initializing=!1,e};async function Se(){const e=p.cartId,t=await K();return t?(p.cartId=t.id,!e||t.id===e?t:await b(hr,{variables:{guestCartId:e,customerCartId:t.id}}).then(()=>K()).then(n=>{const r={oldCartItems:t.items,newCart:n};return g.emit("cart/merged",r),n}).catch(()=>(console.error("Could not merge carts"),t))):null}async function Ae(){if(Z.getConfig().disableGuestCart===!0||!p.cartId)return null;try{return await K()}catch(e){return console.error(e),null}}const Er=`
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
`,ve=(e,t)=>{const n=[];return e.filter(r=>r.errors&&t.some(i=>i===r.uid)).forEach(r=>{var i;(i=r.errors)==null||i.forEach(o=>{n.push({message:o.message,path:[r.uid],extensions:{category:o.code}})})}),n},H=e=>{var t;return(t=e.bundleOptionsUIDs)!=null&&t.length?e.bundleOptionsUIDs:Object.values((e==null?void 0:e.selectedOptionsUIDs)??{})},j=(e,t)=>e.length===t.length&&e.every(n=>t.includes(n)),br=(e,t)=>{const n=Object.entries(e.bundleOptionQuantities??{}),r=Object.entries(t.bundleOptionQuantities??{});return n.length!==r.length?!1:n.every(([i,o])=>{var c;return((c=t.bundleOptionQuantities)==null?void 0:c[i])===o})},X=(e,t)=>{if(e===void 0)return!0;const n=t.bundleOptionQuantities;if(!n)return e.length===0&&!J(t);const r=new Set([...t.bundleOptionsUIDs??[],...Object.keys(n)]),i=new Map;for(const{uid:c,value:u}of e){if(!r.has(c))return!1;const _=Number(u);if(!Number.isFinite(_)||_<=0)return!1;i.set(c,_)}const o=Object.entries(n);return i.size!==o.length?!1:o.every(([c,u])=>i.get(c)===u)},Sr=(e,t)=>{if(!t.bundleOptionQuantities||!(e!=null&&e.length))return;const n=e.filter(r=>{var i;return((i=t.bundleOptionQuantities)==null?void 0:i[r])!==void 0}).map(r=>({uid:r,value:String(t.bundleOptionQuantities[r])}));return n.length>0?n:void 0},J=e=>{var t;return!!((t=e.customizableOptionEntries)!=null&&t.length||e.customizableOptions&&Object.keys(e.customizableOptions).length>0)},Ar=(e,t)=>{const n=[],r=[],i=[],o=new Map,c=new Map,u=new Set;e.forEach(s=>{const l=t.find(a=>a.uid===s.uid);if(l){if(s.quantity<=0||s.customFields){u.add(s.uid);return}if(s.optionsUIDs||s.enteredOptions){const a=H(l);(s.optionsUIDs?j(s.optionsUIDs,a):!0)&&X(s.enteredOptions,l)||u.add(s.uid)}}}),e.forEach(s=>{const l=t.find(a=>a.uid===s.uid);if(l)if(s.optionsUIDs||s.enteredOptions){const a=H(l),d=s.optionsUIDs??a;if((s.optionsUIDs?j(s.optionsUIDs,a):!0)&&X(s.enteredOptions,l))o.set(s.uid,{uid:s.uid,quantity:s.quantity,giftOptions:s.giftOptions,customFields:s.customFields});else{const m=J(l)?void 0:t.find(f=>{if(f.uid===s.uid||f.sku!==l.sku||u.has(f.uid)||J(f))return!1;const h=H(f),A=s.enteredOptions!==void 0?X(s.enteredOptions,f):br(l,f);return j(d,h)&&A});if(m){const f=c.get(m.uid);c.set(m.uid,{delta:((f==null?void 0:f.delta)??0)+s.quantity,giftOptions:s.giftOptions??(f==null?void 0:f.giftOptions),customFields:s.customFields??(f==null?void 0:f.customFields)}),i.push(s.uid)}else{const{sku:f,topLevelSku:h}=l,{quantity:A,customFields:C}=s,I=s.optionsUIDs??(a.length>0?a:void 0),E=s.enteredOptions??Sr(I,l);n.push({sku:f,parentSku:h,quantity:A,optionsUIDs:I,enteredOptions:E,customFields:C}),r.push({uid:s.uid,previousQty:l.quantity,addedQty:A})}}}else if(s.customFields){const{sku:a,topLevelSku:d}=l,{optionsUIDs:T,enteredOptions:m,quantity:f,customFields:h}=s;n.push({sku:a,parentSku:d,quantity:f,optionsUIDs:T,enteredOptions:m,customFields:h}),r.push({uid:s.uid,previousQty:l.quantity,addedQty:f})}else o.set(s.uid,{uid:s.uid,quantity:s.quantity,giftOptions:s.giftOptions,customFields:s.customFields});else throw Error(`Invalid Cart Item UID: No matching cart entry found for ${s.uid}`)});const _=new Map(o);return c.forEach((s,l)=>{const a=_.get(l),d=t.find(m=>m.uid===l),T=(a==null?void 0:a.quantity)??(d==null?void 0:d.quantity)??0;_.set(l,{uid:l,quantity:T+s.delta,giftOptions:(a==null?void 0:a.giftOptions)??s.giftOptions,customFields:(a==null?void 0:a.customFields)??s.customFields})}),i.forEach(s=>{_.has(s)||_.set(s,{uid:s,quantity:Oe})}),{itemsToAdd:n,replaceItemsToRemove:r,itemsToUpdate:Array.from(_.values())}},Oe=0,rt=async e=>{const t=p.cartId,n=L();if(!t)return Promise.reject(new Error("Cart ID is not set"));if(!n)return Promise.reject(new Error("Cart is not set"));const{itemsToAdd:r,replaceItemsToRemove:i,itemsToUpdate:o}=Ar(e,n.items);let c=null;return o.length>0&&(c=await Ce(t,o).catch(u=>Promise.reject(new Error(u)))),r.length>0&&(c=await b(Ee,{variables:{cartId:t,cartItems:r.map(({parentSku:u,quantity:_,optionsUIDs:s,enteredOptions:l,customFields:a})=>({sku:u,quantity:_,selected_options:s,entered_options:l,...a||{}}))}}).then(({errors:u,data:_})=>{var d,T,m,f,h;const s=((m=(T=(d=_==null?void 0:_.addProductsToCart)==null?void 0:d.cart)==null?void 0:T.itemsV2)==null?void 0:m.items)||[],l=ve(s,e.map(A=>A.uid)),a=[...((f=_==null?void 0:_.addProductsToCart)==null?void 0:f.user_errors)??[],...u??[],...l];if(a.length>0)return S(a);if(i.length>0){const A=new Map(s.map(E=>[E.uid,E.quantity])),C=i.length===1,I=i.map(({uid:E,previousQty:U,addedQty:R})=>{const P=A.get(E);return C&&P!==void 0&&P===U+R?P===R?null:{uid:E,quantity:R}:{uid:E,quantity:Oe}}).filter(E=>E!==null);if(I.length>0)return Ce(t,I).catch(E=>Promise.reject(new Error(`Failed to update products in cart: ${E}`)))}return Promise.resolve(D((h=_==null?void 0:_.addProductsToCart)==null?void 0:h.cart))}).then(u=>(g.emit("cart/updated",u),g.emit("cart/data",u),G(u,e,p.locale??"en-US"),Promise.resolve(u))).catch(u=>Promise.reject(new Error(`Failed to add products to cart: ${u}`)))),c},Ce=async(e,t)=>b(Er,{variables:{cartId:e,cartItems:t.map(({uid:n,quantity:r,giftOptions:i})=>({cart_item_uid:n,quantity:r,...i}))}}).then(({errors:n,data:r})=>{var u,_,s;const i=ve(((_=(u=r==null?void 0:r.updateCartItems)==null?void 0:u.cart)==null?void 0:_.itemsV2.items)||[],t.map(l=>l.uid)),o=[...((s=r==null?void 0:r.updateCartItems)==null?void 0:s.errors)??[],...n??[],...i],c=(r==null?void 0:r.updateCartItems)&&D(r.updateCartItems.cart);if(c&&g.emit("cart/data",c),o.length>0)return S(o);if(g.emit("cart/updated",c),c){const l=c.items.filter(a=>t.some(d=>d.uid===a.uid));g.emit("cart/product/updated",l)}return c&&G(c,t,p.locale??"en-US"),c}),Re=()=>(p.cartId=null,p.authenticated=!1,Promise.resolve(null)),vr=`
    mutation CREATE_GUEST_CART_MUTATION {
        createGuestCart {
          cart {
            id
          }
        }
    }
`,De=async()=>{const{disableGuestCart:e}=Z.getConfig();if(e)throw new Error("Guest cart is disabled");return await b(vr).then(({data:t})=>{const n=t.createGuestCart.cart.id;return p.cartId=n,n})},Or=`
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
`,Rr=async()=>b(Or,{method:"GET",cache:"force-cache"}).then(({errors:e,data:t})=>e?S(e):pr(t.storeConfig)),Dr=e=>{var t,n;return{countryCode:e.country_code||"US",postCode:e.postcode||"",region:((t=e.region)==null?void 0:t.region)||"",regionId:(n=e.region)==null?void 0:n.id}},Nr=e=>e?{carrierCode:e.carrier_code||"",methodCode:e.method_code||"",amount:e.amount,...e.price_excl_tax&&{amountExclTax:{value:e.price_excl_tax.value,currency:e.price_excl_tax.currency}},...e.price_incl_tax&&{amountInclTax:{value:e.price_incl_tax.value,currency:e.price_incl_tax.currency}}}:null,Ur=`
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
`,xr=`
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
`,tt=async e=>{const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:i}=e,o={country_code:n||"US",postcode:r||"",region:{region:(i==null?void 0:i.region)||"",region_id:i==null?void 0:i.id}};return b(xr,{variables:{cartId:t,address:o}}).then(({errors:c,data:u})=>{if(c)return S(c);const s=u.estimateShippingMethods.find(l=>!l.error_message)||null;return g.emit("shipping/estimate",{address:Dr(o),shippingMethod:Nr(s)}),s})},nt=async()=>b(Ur,{method:"GET"}).then(({errors:e,data:t})=>{var i,o;if(e)return S(e);const n=((i=t==null?void 0:t.countries)==null?void 0:i.sort((c,u)=>c.label.localeCompare(u.label)))||[],r=((o=t==null?void 0:t.storeConfig)==null?void 0:o.defaultCountry)||"US";return n.forEach(c=>{c.isDefaultCountry=c.id===r}),n}),it=async e=>b(Pr,{method:"GET",variables:{id:e}}).then(({errors:t,data:n})=>{var r;return t?S(t):((r=n==null?void 0:n.country)==null?void 0:r.available_regions)||[]}),Gr=`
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
  `,ot=async e=>{var u,_;const t=p.cartId;if(!t)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:r,region:i}=e,o=(u=e.shipping_method)==null?void 0:u.carrier_code,c=(_=e.shipping_method)==null?void 0:_.method_code;return b(Gr,{variables:{cartId:t,address:{country_code:n||"US",postcode:r,region:(i==null?void 0:i.id)!==void 0?{region_id:i.id}:{region:(i==null?void 0:i.region)??""}},shipping_method:{carrier_code:o||"",method_code:c||""}}}).then(({errors:s,data:l})=>{if(s)return S(s);const a=l.estimateTotals;return a?D(a.cart):null})},Te=async()=>{const e=p.authenticated?await Se():await Ae();return g.emit("cart/data",e),e},Fr=`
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
`;var $r=(e=>(e.APPEND="APPEND",e.REPLACE="REPLACE",e))($r||{});const ct=async(e,t)=>{const n=p.cartId;if(!n)throw Error("Cart ID is not set");return b(Fr,{variables:{cartId:n,couponCodes:e,type:t}}).then(({errors:r,data:i})=>{var u;const o=[...((u=i==null?void 0:i.applyCouponsToCart)==null?void 0:u.user_errors)??[],...r??[]];if(o.length>0)return S(o);const c=D(i.applyCouponsToCart.cart);return g.emit("cart/updated",c),g.emit("cart/data",c),c})},st=()=>{const e=p.locale??"en-US",t=L();t&&Tr(t,e)},Mr=`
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
`,ut=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return b(Mr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var c;const i=[...((c=r==null?void 0:r.applyGiftCardToCart)==null?void 0:c.user_errors)??[],...n??[]];if(i.length>0)return S(i);const o=D(r.applyGiftCardToCart.cart);return g.emit("cart/updated",o),g.emit("cart/data",o),o&&G(o,[],p.locale??"en-US"),o})},kr=`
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
`,lt=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");return b(kr,{variables:{cartId:t,giftCardCode:e}}).then(({errors:n,data:r})=>{var c;const i=[...((c=r==null?void 0:r.addProductsToCart)==null?void 0:c.user_errors)??[],...n??[]];if(i.length>0)return S(i);const o=D(r.removeGiftCardFromCart.cart);return g.emit("cart/updated",o),g.emit("cart/data",o),o&&G(o,[],p.locale??"en-US"),o})},qr=`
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
`,at=async e=>{const t=p.cartId;if(!t)throw Error("Cart ID is not set");const{recipientName:n,senderName:r,message:i,giftReceiptIncluded:o,printedCardIncluded:c,giftWrappingId:u,isGiftWrappingSelected:_}=e;return b(qr,{variables:{cartId:t,giftMessage:{from:r,to:n,message:i},giftWrappingId:_?u:null,giftReceiptIncluded:o,printedCardIncluded:c}}).then(({errors:s,data:l})=>{var T;const a=[...((T=l==null?void 0:l.addProductsToCart)==null?void 0:T.user_errors)??[],...s??[]];if(a.length>0)return S(a);const d=D(l.setGiftOptionsOnCart.cart);return g.emit("cart/updated",d),g.emit("cart/data",d),d&&G(d,[],p.locale??"en-US"),d})},wr=`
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
`,_t=async({ruleId:e,sku:t,quantity:n,enteredOptions:r,selectedOptions:i})=>{const c={cart_id:p.cartId||await De().then(u=>u),rule_id:e,sku:t};return n!=null&&(c.quantity=n),r!=null&&r.length&&(c.entered_options=r.map(({uid:u,value:_})=>({uid:u,value:_}))),i!=null&&i.length&&(c.selected_options=i),b(wr,{variables:{input:c}}).then(({errors:u,data:_})=>{var m;const s=[...u??[]];if(s.length>0)return S(s);const l=(m=_==null?void 0:_.selectFreeGiftForCart)==null?void 0:m.cart;if(!l)throw new Error("selectFreeGiftForCart did not return a cart");const a=D(l),d=L(),T=(d==null?void 0:d.items)||[];if(g.emit("cart/updated",a),g.emit("cart/data",a),a){const f=a.items.filter(h=>!T.some(A=>A.uid===h.uid));f.length>0&&g.emit("cart/product/added",f),G(a,a.items.filter(h=>h.sku===t||h.topLevelSku===t),p.locale??"en-US")}return a})},Ne=`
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

  ${Ne}
`,Qr=`
  query CUSTOMER_AVAILABLE_FREE_GIFTS_QUERY {
    cart: customerCart {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${Ne}
`,pt=async()=>{if(p.authenticated)return b(Qr,{method:"POST"}).then(({errors:t,data:n})=>{var r;return t?(S(t),[]):Y((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)});const e=p.cartId;if(!e)throw new Error("No cart ID found");return b(Lr,{method:"POST",cache:"no-cache",variables:{cartId:e}}).then(({errors:t,data:n})=>{var r;return t?(S(t),[]):Y((r=n==null?void 0:n.cart)==null?void 0:r.available_free_gifts)})};export{$r as ApplyCouponsStrategy,jr as a,et as addProductsToCart,ct as applyCouponsToCart,ut as applyGiftCardToCart,Z as config,De as createGuestCart,b as fetchGraphQl,pt as getAvailableFreeGiftsForCart,K as getCartData,L as getCartDataFromCache,Jr as getConfig,nt as getCountries,Se as getCustomerCartPayload,tt as getEstimateShipping,ot as getEstimatedTotals,Ae as getGuestCartPayload,it as getRegions,Rr as getStoreConfig,ye as initialize,V as initializeCart,Zr as p,st as publishShoppingCartViewEvent,Te as refreshCart,Yr as removeFetchGraphQlHeader,lt as removeGiftCardFromCart,Re as resetCart,p as s,_t as selectFreeGiftForCart,Xr as setEndpoint,Wr as setFetchGraphQlHeader,Kr as setFetchGraphQlHeaders,at as setGiftOptionsOnCart,rt as updateProductsFromCart};
//# sourceMappingURL=api.js.map
