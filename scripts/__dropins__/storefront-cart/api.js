/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as g}from"@dropins/tools/event-bus.js";import{Initializer as qe,merge as Le}from"@dropins/tools/lib.js";import{CART_FRAGMENT as N}from"./fragments.js";import{FetchGraphQL as ze}from"@dropins/tools/fetch-graphql.js";function Qe(e){const r=document.cookie.split(";");for(let n=0;n<r.length;n++){const t=r[n].trim();if(t.indexOf(`${e}=`)===0)return t.substring(e.length+1)}return null}const W="DROPIN__CART__CART__AUTHENTICATED";function Be(e){e?sessionStorage.setItem("DROPIN__CART__CART__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__CART__DATA")}function B(){const e=sessionStorage.getItem("DROPIN__CART__CART__DATA");return e?JSON.parse(e):null}function cr(e){e?sessionStorage.setItem("DROPIN__CART__SHIPPING__DATA",JSON.stringify(e)):sessionStorage.removeItem("DROPIN__CART__SHIPPING__DATA")}function Ve(e){e?localStorage.setItem(W,"true"):localStorage.removeItem(W)}function je(){return localStorage.getItem(W)==="true"}const He={cartId:null,authenticated:je()},p=new Proxy(He,{set(e,r,n){var t;if(e[r]=n,r==="cartId"){if(n===p.cartId)return!0;if(n===null)return document.cookie="DROPIN__CART__CART-ID=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/",!0;const o=(t=p.config)==null?void 0:t.cartExpiresInDays;o||console.warn('Missing "expiresInDays" config. Cookie expiration will default to 30 days.');const i=new Date;i.setDate(i.getDate()+(o??30)),document.cookie=`DROPIN__CART__CART-ID=${n}; expires=${i.toUTCString()}; path=/`}return r==="authenticated"&&Ve(n),!0},get(e,r){return r==="cartId"?Qe("DROPIN__CART__CART-ID"):e[r]}}),Se=new qe({init:async e=>{const r={disableGuestCart:!1,...e};Se.config.setConfig(r),X().catch(console.error)},listeners:()=>[g.on("authenticated",e=>{p.authenticated&&!e?g.emit("cart/reset",void 0):e&&!p.authenticated&&(p.authenticated=e,X().catch(console.error))},{eager:!0}),g.on("locale",async e=>{e!==p.locale&&(p.locale=e,X().catch(console.error))}),g.on("cart/reset",()=>{$e().catch(console.error),g.emit("cart/data",null)}),g.on("cart/data",e=>{Be(e)}),g.on("checkout/updated",e=>{!e||(e==null?void 0:e.type)==="quote"||Ee().catch(console.error)}),g.on("requisitionList/alert",()=>{Ee().catch(console.error)})]}),ne=Se.config,{setEndpoint:ur,setFetchGraphQlHeader:lr,removeFetchGraphQlHeader:ar,setFetchGraphQlHeaders:_r,fetchGraphQl:E,getConfig:pr}=new ze().getMethods(),ve=e=>{const r=new Set;return e.forEach(n=>{n==null||n.split(`
`).forEach(t=>{const o=t.trim();o&&r.add(o)})}),Array.from(r)},Xe=e=>e.flatMap(({uid:r,errors:n})=>{const t=new Set;return(n??[]).flatMap(({message:o})=>{const i=ve([o]).filter(s=>!t.has(s));return i.forEach(s=>t.add(s)),i.length?[{uid:r,text:i.join(`
`)}]:[]})});function Ye(e){const r=[];for(const n of e??[]){const t=String((n==null?void 0:n.uid)??"");if(!t)continue;const o=((n==null?void 0:n.options)??[]).filter(Boolean).map(i=>{var s,u;return{uid:String(i.uid??""),label:String(i.label??((s=i.product)==null?void 0:s.name)??((u=i.product)==null?void 0:u.sku)??""),isDefault:!!i.is_default}}).filter(i=>i.uid.length>0);o.length&&r.push({uid:t,title:String(n.title??""),required:!!n.required,position:typeof n.position=="number"?n.position:void 0,values:o})}return r}function We(e){var t,o;const r=(t=e==null?void 0:e.configurable_options)!=null&&t.length?e.configurable_options.map(i=>({uid:i.uid,attributeUid:i.attribute_uid??i.uid??"",label:i.label??"",values:(i.values??[]).map(s=>({uid:s.uid??"",label:s.label??""}))})):void 0,n=(o=e==null?void 0:e.items)!=null&&o.length&&Array.isArray(e.items)?Ye(e.items):void 0;return{sku:(e==null?void 0:e.sku)??"",parentSku:(e==null?void 0:e.parent_sku)??(e==null?void 0:e.parentSku)??void 0,name:(e==null?void 0:e.name)??(e==null?void 0:e.sku)??"",typeName:e==null?void 0:e.__typename,thumbnail:e!=null&&e.thumbnail?{url:e.thumbnail.url,label:e.thumbnail.label}:null,configurableOptions:r,bundleItems:n!=null&&n.length?n:void 0}}function K(e){return e!=null&&e.length?e.map(r=>({ruleId:r.rule_id,ruleLabel:r.rule_label!=null&&String(r.rule_label).trim()!==""?String(r.rule_label).trim():void 0,giftQty:r.gift_qty??1,availableSkus:r.available_skus??[],products:(r.products??[]).map(We)})):[]}function oe(e){return typeof e.is_salable=="boolean"?e.is_salable:typeof e.is_available=="boolean"?e.is_available:!0}function U(e){var n,t,o,i,s,u,_,c,l,a,d,m,b,f,I,S;if(!e)return null;const r={appliedGiftCards:((n=e==null?void 0:e.applied_gift_cards)==null?void 0:n.map(T=>{var F,$,k;const y={code:T.code??"",appliedBalance:{value:T.applied_balance.value??0,currency:T.applied_balance.currency??"USD"},currentBalance:{value:T.current_balance.value??0,currency:T.current_balance.currency??"USD"},expirationDate:T.expiration_date??""},O=(F=y==null?void 0:y.currentBalance)==null?void 0:F.value,C=($=y==null?void 0:y.appliedBalance)==null?void 0:$.value,A=(k=y==null?void 0:y.currentBalance)==null?void 0:k.currency,x=O-C>0?O-C:0;return{...y,giftCardBalance:{value:x,currency:A}}}))??[],id:e.id,totalQuantity:pt(e),totalUniqueItems:e.itemsV2.items.length,totalGiftOptions:Ke((t=e==null?void 0:e.prices)==null?void 0:t.gift_options),giftReceiptIncluded:(e==null?void 0:e.gift_receipt_included)??!1,printedCardIncluded:(e==null?void 0:e.printed_card_included)??!1,cartGiftWrapping:((o=e==null?void 0:e.available_gift_wrappings)==null?void 0:o.map(T=>{var y,O,C,A,P;return{design:T.design??"",uid:T.uid,selected:((y=e==null?void 0:e.gift_wrapping)==null?void 0:y.uid)===T.uid,image:{url:((O=T==null?void 0:T.image)==null?void 0:O.url)??"",label:((C=T.image)==null?void 0:C.label)??""},price:{currency:((A=T==null?void 0:T.price)==null?void 0:A.currency)??"USD",value:((P=T==null?void 0:T.price)==null?void 0:P.value)??0}}}))??[],giftMessage:{senderName:((i=e==null?void 0:e.gift_message)==null?void 0:i.from)??"",recipientName:((s=e==null?void 0:e.gift_message)==null?void 0:s.to)??"",message:((u=e==null?void 0:e.gift_message)==null?void 0:u.message)??""},errors:it(e==null?void 0:e.itemsV2),items:Te(e==null?void 0:e.itemsV2),miniCartMaxItems:Te(e==null?void 0:e.itemsV2).slice(0,((_=p.config)==null?void 0:_.miniCartMaxItemsDisplay)??10),total:{includingTax:{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency},excludingTax:{value:e.prices.grand_total_excluding_tax.value,currency:e.prices.grand_total_excluding_tax.currency}},discount:Ce(e.prices.discounts,e.prices.grand_total.currency),subtotal:{excludingTax:{value:(c=e.prices.subtotal_excluding_tax)==null?void 0:c.value,currency:(l=e.prices.subtotal_excluding_tax)==null?void 0:l.currency},includingTax:{value:(a=e.prices.subtotal_including_tax)==null?void 0:a.value,currency:(d=e.prices.subtotal_including_tax)==null?void 0:d.currency},includingDiscountOnly:{value:(m=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:m.value,currency:(b=e.prices.subtotal_with_discount_excluding_tax)==null?void 0:b.currency}},appliedTaxes:ye(e.prices.applied_taxes),totalTax:Ce(e.prices.applied_taxes,e.prices.grand_total.currency),appliedDiscounts:ye(e.prices.discounts),isVirtual:e.is_virtual,addresses:{shipping:e.shipping_addresses&&ft(e)},isGuestCart:!p.authenticated,hasOutOfStockItems:gt(e),hasFullyOutOfStockItems:Tt(e),appliedCoupons:e.applied_coupons,hasAvailableFreeGifts:!!(e!=null&&e.has_available_free_gifts),availableFreeGifts:K(e==null?void 0:e.available_free_gifts)};return Le(r,(S=(I=(f=ne.getConfig().models)==null?void 0:f.CartModel)==null?void 0:I.transformer)==null?void 0:S.call(I,e))}function Ke(e){var r,n,t,o,i,s,u,_,c,l,a,d;return{giftWrappingForItems:{value:((r=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:r.value)??0,currency:((n=e==null?void 0:e.gift_wrapping_for_items)==null?void 0:n.currency)??"USD"},giftWrappingForItemsInclTax:{value:((t=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:t.value)??0,currency:((o=e==null?void 0:e.gift_wrapping_for_items_incl_tax)==null?void 0:o.currency)??"USD"},giftWrappingForOrder:{value:((i=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:i.value)??0,currency:((s=e==null?void 0:e.gift_wrapping_for_order)==null?void 0:s.currency)??"USD"},giftWrappingForOrderInclTax:{value:((u=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:u.value)??0,currency:((_=e==null?void 0:e.gift_wrapping_for_order_incl_tax)==null?void 0:_.currency)??"USD"},printedCard:{value:((c=e==null?void 0:e.printed_card)==null?void 0:c.value)??0,currency:((l=e==null?void 0:e.printed_card)==null?void 0:l.currency)??"USD"},printedCardInclTax:{value:((a=e==null?void 0:e.printed_card_incl_tax)==null?void 0:a.value)??0,currency:((d=e==null?void 0:e.printed_card_incl_tax)==null?void 0:d.currency)??"USD"}}}function Ce(e,r){return e!=null&&e.length?e.reduce((n,t)=>({value:n.value+t.amount.value,currency:t.amount.currency}),{value:0,currency:r}):{value:0,currency:r}}function Je(e,r){var n,t,o,i;return{src:e!=null&&e.useConfigurableParentThumbnail?r.product.thumbnail.url:((t=(n=r.configured_variant)==null?void 0:n.thumbnail)==null?void 0:t.url)||r.product.thumbnail.url,alt:e!=null&&e.useConfigurableParentThumbnail?r.product.thumbnail.label:((i=(o=r.configured_variant)==null?void 0:o.thumbnail)==null?void 0:i.label)||r.product.thumbnail.label}}function Ze(e){return e.__typename==="GiftCardCartItem"?{value:e.prices.price.value,currency:e.prices.price.currency}:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency}}function Ae(e,r){return e!=null&&e.length&&[...e].sort((t,o)=>o.quantity-t.quantity).find(t=>r>=t.quantity)||null}function q(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function et(e){var t,o,i;if(e.__typename==="BundleCartItem"&&((t=e.prices)!=null&&t.row_catalog_discount))return q(e.prices.row_catalog_discount.amount_off);const r=e.__typename==="ConfigurableCartItem"?(o=e.configured_variant)==null?void 0:o.price_tiers:e.product.price_tiers,n=Ae(r,e.quantity);return q(n?n.discount.amount_off:(i=e.prices.catalog_discount)==null?void 0:i.amount_off)}function tt(e){var r,n,t;return{senderName:((r=e==null?void 0:e.gift_message)==null?void 0:r.from)??"",recipientName:((n=e==null?void 0:e.gift_message)==null?void 0:n.to)??"",message:((t=e==null?void 0:e.gift_message)==null?void 0:t.message)??""}}function rt(e){return{currency:(e==null?void 0:e.currency)??"USD",value:(e==null?void 0:e.value)??0}}function nt(e){var t,o;const r=(t=e==null?void 0:e.product)==null?void 0:t.discounts;if(Array.isArray(r)&&r.length>0)return r;const n=(o=e==null?void 0:e.prices)==null?void 0:o.discounts;if(Array.isArray(n)&&n.length>0)return n}function Oe(e){if(!(e!=null&&e.is_free_gift))return!1;const r=nt(e);return Array.isArray(r)&&r.length>0}function L(e,r,n="unit"){var o,i;const t=r.currency??"USD";if(!(e!=null&&e.is_free_gift))return{value:r.value,currency:r.currency??"USD"};if(Oe(e)){if(n==="unit")return{value:Number(r.value??0),currency:t};const s=Number(r.value??0),u=Number(((i=(o=e.prices)==null?void 0:o.original_row_total)==null?void 0:i.value)??NaN);return Number.isFinite(u)&&s===u?{value:0,currency:t}:{value:s,currency:t}}return{value:0,currency:t}}function Te(e){var n;if(!((n=e==null?void 0:e.items)!=null&&n.length))return[];const r=p.config;return e.items.map(t=>{var l,a,d,m,b,f,I,S,T,y,O,C,A,P,x,F,$,k,se,ce,ue,le,ae;const o=!!(t!=null&&t.is_free_gift)&&Oe(t)&&Number(((a=(l=t.prices)==null?void 0:l.row_total)==null?void 0:a.value)??NaN)===Number(((m=(d=t.prices)==null?void 0:d.original_row_total)==null?void 0:m.value)??NaN),i=L(t,t.prices.row_total,"line"),s=o?{value:0,currency:((b=t.prices.row_total_including_tax)==null?void 0:b.currency)??((f=t.prices.row_total)==null?void 0:f.currency)??"USD"}:L(t,t.prices.row_total_including_tax,"line"),u=oe(t),_=!!((I=t.backorder_message)!=null&&I.trim()),c=t.__typename==="BundleCartItem"?lt(t.bundle_options):null;return{giftWrappingAvailable:((S=t==null?void 0:t.product)==null?void 0:S.gift_wrapping_available)??!1,giftWrappingPrice:rt((T=t==null?void 0:t.product)==null?void 0:T.gift_wrapping_price),giftMessage:tt(t),productGiftWrapping:((y=t==null?void 0:t.available_gift_wrapping)==null?void 0:y.map(h=>{var _e,pe,de,fe,ge;return{design:h.design??"",uid:h.uid,selected:((_e=t.gift_wrapping)==null?void 0:_e.uid)===h.uid,image:{url:((pe=h==null?void 0:h.image)==null?void 0:pe.url)??"",label:((de=h.image)==null?void 0:de.label)??""},price:{currency:((fe=h==null?void 0:h.price)==null?void 0:fe.currency)??"USD",value:((ge=h==null?void 0:h.price)==null?void 0:ge.value)??0}}}))??[],itemType:t.__typename,uid:t.uid,giftMessageAvailable:ot(t.product.gift_message_available),url:{urlKey:t.product.url_key,categories:t.product.categories.map(h=>h.url_key)},canonicalUrl:t.product.canonical_url,categories:t.product.categories.map(h=>h.name),priceTiers:t.__typename==="ConfigurableCartItem"?((C=(O=t.configured_variant)==null?void 0:O.price_tiers)==null?void 0:C.map(h=>h))||[]:((A=t.product.price_tiers)==null?void 0:A.map(h=>h))||[],quantity:t.quantity,sku:ht(t),topLevelSku:t.product.sku,name:t.product.name,image:Je(r,t),price:L(t,t.prices.price,"unit"),taxedPrice:L(t,t.prices.price_including_tax,"unit"),fixedProductTaxes:t.prices.fixed_product_taxes,rowTotal:i,rowTotalIncludingTax:s,links:dt(t.links),total:{value:(P=t.prices.original_row_total)==null?void 0:P.value,currency:(x=t.prices.original_row_total)==null?void 0:x.currency},discount:{value:t.prices.total_item_discount.value,currency:t.prices.total_item_discount.currency,label:(F=t.prices.discounts)==null?void 0:F.map(h=>h.label)},regularPrice:Ze(t),originalItemPrice:{value:($=t.prices.original_item_price)==null?void 0:$.value,currency:(k=t.prices.original_item_price)==null?void 0:k.currency},discounted:et(t),isFreeGift:!!t.is_free_gift,bundleOptions:t.__typename==="BundleCartItem"?ct(t.bundle_options):null,bundleOptionsUIDs:t.__typename==="BundleCartItem"?ut(t.bundle_options):null,...c?{bundleOptionQuantities:c}:{},selectedOptions:(se=he(t.configurable_options))==null?void 0:se.options,selectedOptionsUIDs:(ce=he(t.configurable_options))==null?void 0:ce.uids,customizableOptions:_t(t.customizable_options),customizableOptionEntries:at(t.customizable_options),sender:t.__typename==="GiftCardCartItem"?t.sender_name:null,senderEmail:t.__typename==="GiftCardCartItem"?t.sender_email:null,recipient:t.__typename==="GiftCardCartItem"?t.recipient_name:null,recipientEmail:t.__typename==="GiftCardCartItem"?t.recipient_email:null,message:t.__typename==="GiftCardCartItem"?t.message:null,discountedTotal:{value:i.value,currency:i.currency},onlyXLeftInStock:t.__typename==="ConfigurableCartItem"?(ue=t.configured_variant)==null?void 0:ue.only_x_left_in_stock:t.product.only_x_left_in_stock,lowInventory:u&&t.product.only_x_left_in_stock!=null,insufficientQuantity:!_&&(t.__typename==="ConfigurableCartItem"?t.configured_variant:t.product).stock_status==="IN_STOCK"&&!u,outOfStock:!_&&t.product.stock_status==="OUT_OF_STOCK"&&!u,...(le=t.backorder_message)!=null&&le.trim()?{backorderMessage:t.backorder_message.trim()}:{},...!u&&((ae=t.not_available_message)!=null&&ae.trim())?{notAvailableMessage:t.not_available_message.trim()}:{},stockLevel:Ct(t),discountPercentage:yt(t),savingsAmount:mt(t),productAttributes:It(t)}})}function ot(e){switch(+e){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}}function it(e){const r=Xe((e==null?void 0:e.items)??[]);return r.length?r:null}function ye(e){return e!=null&&e.length?e.map(r=>({amount:{value:r.amount.value,currency:r.amount.currency},label:r.label,coupon:r.coupon})):[]}function st(e){const r=e==null?void 0:e.label;if(!r)return"";const n=e.quantity;return Number.isFinite(n)&&n>0&&n!==1?`${n} x ${r}`:r}function ct(e){const r=e==null?void 0:e.map(t=>({uid:t==null?void 0:t.uid,label:t==null?void 0:t.label,value:((t==null?void 0:t.values)??[]).map(st).join(", ")})),n={};return r==null||r.forEach(t=>{n[t.label]=t.value}),Object.keys(n).length>0?n:null}function ut(e){if(!(e!=null&&e.length))return null;const r=[];return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(t=>{t!=null&&t.uid&&r.push(t.uid)})}),r.length>0?r:null}function lt(e){if(!(e!=null&&e.length))return null;const r={};return e.forEach(n=>{((n==null?void 0:n.values)??[]).forEach(t=>{t!=null&&t.uid&&Number.isFinite(t.quantity)&&t.quantity>0&&(r[t.uid]=t.quantity)})}),Object.keys(r).length>0?r:null}function he(e){const r=e==null?void 0:e.map(o=>({uid:o.configurable_product_option_uid,label:o.option_label,value:o.value_label,valueUid:o.configurable_product_option_value_uid})),n={},t={};return r==null||r.forEach(o=>{n[o.label]=o.value,t[o.label]=o.valueUid}),{options:Object.keys(n).length>0?n:null,uids:Object.keys(t).length>0?t:null}}function at(e){if(e!=null&&e.length)return e.map(r=>({uid:r.customizable_option_uid,label:r.label,type:r.type,values:(r.values??[]).map(n=>({uid:n.customizable_option_value_uid,label:n.label,value:n.value}))}))}function _t(e){const r=e==null?void 0:e.map(t=>({uid:t.customizable_option_uid,label:t.label,type:t.type,values:t.values.map(o=>({uid:o.customizable_option_value_uid,label:o.label,value:o.value}))})),n={};return r==null||r.forEach(t=>{var o;switch(t.type){case"field":case"area":case"date_time":n[t.label]=t.values[0].value;break;case"radio":case"drop_down":n[t.label]=t.values[0].label;break;case"multiple":case"checkbox":n[t.label]=t.values.reduce((i,s)=>i?`${i}, ${s.label}`:s.label,"");break;case"file":{const i=new DOMParser,s=t.values[0].value,_=((o=i.parseFromString(s,"text/html").querySelector("a"))==null?void 0:o.textContent)||"";n[t.label]=_;break}}}),n}function pt(e){var r,n;return((r=p.config)==null?void 0:r.cartSummaryDisplayTotal)===0?e.itemsV2.items.length:((n=p.config)==null?void 0:n.cartSummaryDisplayTotal)===1?e.total_quantity:e.itemsV2.items.length}function dt(e){return(e==null?void 0:e.length)>0?{count:e.length,result:e.map(r=>r.title).join(", ")}:null}function ft(e){var r,n,t,o;return(r=e.shipping_addresses)!=null&&r.length?(n=e.shipping_addresses)==null?void 0:n.map(i=>({countryCode:i.country.code,zipCode:i.postcode,regionCode:i.region.code})):(t=e.addresses)!=null&&t.length?(o=e.addresses)==null?void 0:o.filter(i=>i.default_shipping).map(i=>{var s;return i.default_shipping&&{countryCode:i.country_code,zipCode:i.postcode,regionCode:(s=i.region)==null?void 0:s.region_code}}):null}function gt(e){var r,n;return(n=(r=e==null?void 0:e.itemsV2)==null?void 0:r.items)==null?void 0:n.some(t=>{var o;return(o=t.backorder_message)!=null&&o.trim()?!1:!oe(t)})}function Ct(e){return e.not_available_message?e.product.quantity!=null?e.product.quantity:"noNumber":null}function Tt(e){var r,n;return(n=(r=e==null?void 0:e.itemsV2)==null?void 0:r.items)==null?void 0:n.some(t=>{var o,i;return!((o=t.backorder_message)!=null&&o.trim())&&!oe(t)&&((i=t==null?void 0:t.product)==null?void 0:i.stock_status)==="OUT_OF_STOCK"})}function yt(e){var o,i,s;const r=e.quantity;if(e.__typename==="BundleCartItem"){const u=(i=(o=e.prices)==null?void 0:o.catalog_discount)==null?void 0:i.percent_off;return q(u)?Math.round(u):void 0}const n=Ae(e.product.price_tiers,r);if(n){const u=n.discount.percent_off;return Number.isFinite(u)&&u>=0?Math.round(u):void 0}const t=(s=e.prices.catalog_discount)==null?void 0:s.percent_off;return q(t)?Math.round(t):void 0}function ht(e){var r;return e.__typename==="ConfigurableCartItem"?e.configured_variant.sku:((r=e.product)==null?void 0:r.variantSku)||e.product.sku}function mt(e){var t,o,i,s,u,_;const r=((o=(t=e==null?void 0:e.prices)==null?void 0:t.original_row_total)==null?void 0:o.value)-((s=(i=e==null?void 0:e.prices)==null?void 0:i.row_total)==null?void 0:s.value),n=(_=(u=e==null?void 0:e.prices)==null?void 0:u.row_total)==null?void 0:_.currency;if(r!==0)return{value:r,currency:n}}function It(e){var r,n,t;return(t=(n=(r=e==null?void 0:e.product)==null?void 0:r.custom_attributesV2)==null?void 0:n.items)==null?void 0:t.map(o=>{const i=o.code.split("_").map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(" ");return{...o,code:i}})}function bt(e){var t,o;if(!e)return null;const r=i=>{switch(i){case 1:return"EXCLUDING_TAX";case 2:return"INCLUDING_TAX";case 3:return"INCLUDING_EXCLUDING_TAX";default:return"EXCLUDING_TAX"}},n=i=>{switch(+i){case 0:return!1;case 1:return!0;case 2:return null;default:return!1}};return{displayMiniCart:e.minicart_display,miniCartMaxItemsDisplay:e.minicart_max_items,cartExpiresInDays:e.cart_expires_in_days,cartSummaryDisplayTotal:e.cart_summary_display_quantity,cartSummaryMaxItems:e.max_items_in_order_summary,defaultCountry:e.default_country,categoryFixedProductTaxDisplaySetting:e.category_fixed_product_tax_display_setting,productFixedProductTaxDisplaySetting:e.product_fixed_product_tax_display_setting,salesFixedProductTaxDisplaySetting:e.sales_fixed_product_tax_display_setting,shoppingCartDisplaySetting:{zeroTax:e.shopping_cart_display_zero_tax,subtotal:r(e.shopping_cart_display_subtotal),price:r(e.shopping_cart_display_price),shipping:r(e.shopping_cart_display_shipping),fullSummary:e.shopping_cart_display_full_summary,grandTotal:e.shopping_cart_display_grand_total,taxGiftWrapping:e.shopping_cart_display_tax_gift_wrapping},useConfigurableParentThumbnail:e.configurable_thumbnail_source==="parent",allowGiftWrappingOnOrder:n(e==null?void 0:e.allow_gift_wrapping_on_order),allowGiftWrappingOnOrderItems:n(e==null?void 0:e.allow_gift_wrapping_on_order_items),allowGiftMessageOnOrder:n(e==null?void 0:e.allow_order),allowGiftMessageOnOrderItems:n(e==null?void 0:e.allow_items),allowGiftReceipt:!!+(e==null?void 0:e.allow_gift_receipt),allowPrintedCard:!!+(e==null?void 0:e.allow_printed_card),printedCardPrice:{currency:((t=e==null?void 0:e.printed_card_priceV2)==null?void 0:t.currency)??"",value:((o=e==null?void 0:e.printed_card_priceV2)==null?void 0:o.value)!=null?+e.printed_card_priceV2.value:0},cartGiftWrapping:r(+e.cart_gift_wrapping),cartPrintedCard:r(+e.cart_printed_card)}}const v=e=>{const r=e.findIndex(({extensions:i})=>(i==null?void 0:i.category)==="graphql-authorization")>-1,n=e.findIndex(({path:i,extensions:s})=>(s==null?void 0:s.category)==="graphql-no-such-entity"&&!(i!=null&&i.includes("applyCouponsToCart")))>-1,t=ve(e.map(i=>i.message)).join(" "),o=e.findIndex(({path:i,extensions:s})=>(s==null?void 0:s.category)==="graphql-input"&&(i==null?void 0:i.includes("cart")))>-1;if(r||n||o)return $e(),console.error(t),null;throw Error(t)},Re=`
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
`;function V(e){const{cart:r,locale:n="en-US"}=e;return{id:r.id,items:De(r.items,n),prices:{subtotalExcludingTax:r.subtotal.excludingTax,subtotalIncludingTax:r.subtotal.includingTax},totalQuantity:r.totalUniqueItems,possibleOnepageCheckout:void 0,giftMessageSelected:void 0,giftWrappingSelected:void 0,source:void 0}}function De(e,r){return e.map(n=>({canApplyMsrp:!1,formattedPrice:Et(r,n.price.currency,n.price.value),id:n.uid,prices:{price:n.price,discount:n.discount&&n.discount.value!==void 0?{value:n.discount.value,currency:n.discount.currency}:void 0},product:{productId:n.uid,name:n.name,sku:n.sku,topLevelSku:n.topLevelSku,specialToDate:void 0,specialFromDate:void 0,newToDate:void 0,newFromDate:void 0,createdAt:void 0,updatedAt:void 0,manufacturer:void 0,countryOfManufacture:void 0,categories:n.categories,productType:n.itemType,pricing:{regularPrice:n.regularPrice.value,minimalPrice:void 0,maximalPrice:void 0,specialPrice:St(n),tierPricing:void 0,currencyCode:n.regularPrice.currency},canonicalUrl:n.canonicalUrl,mainImageUrl:n.image.src,image:{src:n.image.src,alt:n.image.alt}},configurableOptions:n.selectedOptions?Object.entries(n.selectedOptions).map(([t,o],i)=>({id:i+1,optionLabel:t,valueId:i+1,valueLabel:o})):[],bundleOptions:n.bundleOptions?Object.entries(n.bundleOptions).map(([t,o],i)=>({id:(i+1).toString(),optionLabel:t,valueId:i+1,valueLabel:o})):[],customizableOptions:n.customizableOptions?Object.entries(n.customizableOptions).map(([t,o],i)=>({id:(i+1).toString(),optionLabel:t,valueId:i+1,valueLabel:o})):[],quantity:n.quantity,selectedOptions:(()=>{const t={...n.selectedOptions,...n.bundleOptions,...n.customizableOptions};return Object.keys(t).length>0?t:void 0})()}))}function Et(e,r,n){const t=e.replace("_","-");return new Intl.NumberFormat(t,{style:"currency",currency:r}).format(n)}function St(e){var r;if(e.discounted)return(r=e.price)==null?void 0:r.value}const R={SHOPPING_CART_CONTEXT:"shoppingCartContext",PRODUCT_CONTEXT:"productContext",CHANGED_PRODUCTS_CONTEXT:"changedProductsContext",CHANNEL_CONTEXT:"channelContext"},G={OPEN_CART:"open-cart",ADD_TO_CART:"add-to-cart",REMOVE_FROM_CART:"remove-from-cart",SHOPPING_CART_VIEW:"shopping-cart-view",INITIATE_CHECKOUT:"initiate-checkout"};function ie(){return window.adobeDataLayer=window.adobeDataLayer||[],window.adobeDataLayer}function D(e,r){const n=ie();n.push({[e]:null}),n.push({[e]:r})}function j(e,r){ie().push(t=>{const o=t.getState?t.getState():{};t.push({event:e,eventInfo:{...o,...r}})})}function vt(){return{_id:"https://ns.adobe.com/xdm/channels/web",_type:"https://ns.adobe.com/xdm/channel-types/web"}}function H(){D(R.CHANNEL_CONTEXT,vt())}function At(e,r,n){const t=V({cart:e,locale:n});H(),D(R.SHOPPING_CART_CONTEXT,{...t});const o=De(r,n);D(R.CHANGED_PRODUCTS_CONTEXT,{items:o}),j(G.OPEN_CART),o.forEach(i=>{D(R.PRODUCT_CONTEXT,i.product),w(t,[i],G.ADD_TO_CART)})}function Ot(e,r){const n=V({cart:e,locale:r});H(),D(R.SHOPPING_CART_CONTEXT,{...n}),j(G.SHOPPING_CART_VIEW)}function w(e,r,n){const t={items:r};H(),D(R.SHOPPING_CART_CONTEXT,{...e}),D(R.CHANGED_PRODUCTS_CONTEXT,{...t}),j(n)}function M(e,r,n){const t=V({cart:e,locale:n}),o=t.items,i=ie(),s=i.getState?i.getState():{},{shoppingCartContext:{items:u=[]}={}}=s;r.forEach(_=>{const c=u.find(a=>a.id===_.uid),l=o.find(a=>a.id===_.uid);!l&&!c||(!c&&l?(D(R.PRODUCT_CONTEXT,l.product),w(t,[l],G.ADD_TO_CART)):c&&!l?(D(R.PRODUCT_CONTEXT,c.product),w(t,[c],G.REMOVE_FROM_CART)):l.quantity>c.quantity?(D(R.PRODUCT_CONTEXT,l.product),w(t,[l],G.ADD_TO_CART)):(D(R.PRODUCT_CONTEXT,l.product),w(t,[l],G.REMOVE_FROM_CART)))})}function dr(e,r){const n=V({cart:e,locale:r});H(),D(R.SHOPPING_CART_CONTEXT,{...n}),j(G.INITIATE_CHECKOUT)}const fr=async e=>{const r=p.cartId||await ke().then(n=>n);return E(Re,{variables:{cartId:r,cartItems:e.map(({sku:n,parentSku:t,quantity:o,optionsUIDs:i,enteredOptions:s,customFields:u})=>({sku:n,parent_sku:t,quantity:o,selected_options:i,entered_options:s,...u||{}}))}}).then(({errors:n,data:t})=>{var _;const o=[...((_=t==null?void 0:t.addProductsToCart)==null?void 0:_.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(t.addProductsToCart.cart),s=B(),u=(s==null?void 0:s.items)||[];if(g.emit("cart/updated",i),g.emit("cart/data",i),i){const c=i.items.filter(a=>!u.some(d=>d.sku===a.sku)),l=i.items.filter(a=>{const d=u.find(m=>m.sku===a.sku);return d&&a.quantity!==d.quantity});c.length>0&&g.emit("cart/product/added",c),l.length>0&&g.emit("cart/product/updated",l)}if(i){const c=i.items.filter(d=>e.some(({sku:m})=>m.toUpperCase()===d.topLevelSku.toUpperCase())),l=!s||(s.totalQuantity??0)===0,a=(i.totalQuantity??0)>0;l&&a?At(i,c,p.locale??"en-US"):M(i,c,p.locale??"en-US")}return i})},Rt=`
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
`,Dt=`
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
`,Ut=`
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

  ${Rt}
  ${N}
`,J=async()=>{const e=p.authenticated,r=p.cartId;if(e)return E(Ut,{method:"POST"}).then(({errors:n,data:t})=>{if(n)return v(n);const o={...t.cart,...t.customer};return U(o)});if(!r)throw new Error("No cart ID found");return E(Dt,{method:"POST",cache:"no-cache",variables:{cartId:r}}).then(({errors:n,data:t})=>n?v(n):U(t.cart))},Nt=`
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
`,X=async()=>{if(p.initializing)return null;p.initializing=!0,p.config||(p.config=await zt());const e=p.authenticated?await Ue():await Ne();return g.emit("cart/initialized",e),g.emit("cart/data",e),p.initializing=!1,e};async function Ue(){const e=p.cartId,r=await J();return r?(p.cartId=r.id,!e||r.id===e?r:await E(Nt,{variables:{guestCartId:e,customerCartId:r.id}}).then(()=>J()).then(n=>{const t={oldCartItems:r.items,newCart:n};return g.emit("cart/merged",t),n}).catch(()=>(console.error("Could not merge carts"),r))):null}async function Ne(){if(ne.getConfig().disableGuestCart===!0||!p.cartId)return null;try{return await J()}catch(e){return console.error(e),null}}const Pt=e=>new DOMParser().parseFromString(e,"text/html").body.textContent||"",Gt=new Set(["field","area"]),Pe=new Set(["date","date_time","time"]),Ge=/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,xt=new Set(["radio","drop_down","multiple","checkbox"]);function Mt(e,r){return e!=null&&e.length?e.filter(n=>{var o,i;if(!n||n.uid&&(r!=null&&r.has(n.uid)))return!1;const t=(i=(o=n.values)==null?void 0:o[0])==null?void 0:i.value;return t==null||t===""?!1:Pe.has(n.type)?!Ge.test(String(t)):n.type==="file"}):[]}function Z(e,r){const n=Mt(e,r);if(n.length===0)return;const t=n.map(o=>o.label||o.uid||o.type).join(", ");throw new Error(`Cannot preserve customizable option(s) (${t}) because their stored display value cannot be replayed without losing data.`)}function xe(e){var n,t;if(!(e!=null&&e.length))return[];const r=[];for(const o of e){if(!(o!=null&&o.uid))continue;const i=(t=(n=o.values)==null?void 0:n[0])==null?void 0:t.value;if(i==null||i==="")continue;const s=String(i);Gt.has(o.type)?r.push({uid:o.uid,value:Pt(s)}):Pe.has(o.type)&&Ge.test(s)&&r.push({uid:o.uid,value:s})}return r}function Me(e){if(!(e!=null&&e.length))return[];const r=[];for(const n of e)if(xt.has(n==null?void 0:n.type))for(const t of n.values??[])t!=null&&t.uid&&!r.includes(t.uid)&&r.push(t.uid);return r}function ee(e){const r=e.bundleOptionsUIDs||(e.selectedOptionsUIDs?Object.values(e.selectedOptionsUIDs):void 0),n=Me(e.customizableOptionEntries);if(n.length===0)return r;const t=[...r??[]];for(const o of n)t.includes(o)||t.push(o);return t}function gr(e){Z(e.customizableOptionEntries);const r=e.customizableOptionEntries?xe(e.customizableOptionEntries):e.customizableOptions?Object.entries(e.customizableOptions).map(([o,i])=>({uid:o,value:String(i)})):[],n=e.bundleOptionQuantities?Object.entries(e.bundleOptionQuantities).map(([o,i])=>({uid:o,value:String(i)})):[],t=[...r,...n];return t.length>0?t:e.customizableOptions||e.customizableOptionEntries?[]:void 0}const Ft=`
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
`,Fe=(e,r)=>{const n=[];return e.filter(t=>t.errors&&r.some(o=>o===t.uid)).forEach(t=>{var o;(o=t.errors)==null||o.forEach(i=>{n.push({message:i.message,path:[t.uid],extensions:{category:i.code}})})}),n},te=e=>{var r;return(r=e.bundleOptionsUIDs)!=null&&r.length?e.bundleOptionsUIDs:Object.values((e==null?void 0:e.selectedOptionsUIDs)??{})},z=(e,r)=>e.length===r.length&&e.every(n=>r.includes(n)),me=(e,r)=>{const n=te(r);if(z(e,n))return!0;const t=ee(r)??[];return t.length!==n.length&&z(e,t)},$t=(e,r)=>{const n=Object.entries(e.bundleOptionQuantities??{}),t=Object.entries(r.bundleOptionQuantities??{});return n.length!==t.length?!1:n.every(([o,i])=>{var s;return((s=r.bundleOptionQuantities)==null?void 0:s[o])===i})},Y=(e,r)=>{if(e===void 0)return!0;const n=r.bundleOptionQuantities;if(!n)return e.length===0&&!re(r);const t=new Set([...r.bundleOptionsUIDs??[],...Object.keys(n)]),o=new Map;for(const{uid:s,value:u}of e){if(!t.has(s))return!1;const _=Number(u);if(!Number.isFinite(_)||_<=0)return!1;o.set(s,_)}const i=Object.entries(n);return o.size!==i.length?!1:i.every(([s,u])=>o.get(s)===u)},kt=(e,r)=>{if(!r.bundleOptionQuantities||!(e!=null&&e.length))return;const n=e.filter(t=>{var o;return((o=r.bundleOptionQuantities)==null?void 0:o[t])!==void 0}).map(t=>({uid:t,value:String(r.bundleOptionQuantities[t])}));return n.length>0?n:void 0},Ie=(e,r,n)=>{const t=xe(n.customizableOptionEntries),o=kt(r,n)??[];if(e===void 0){Z(n.customizableOptionEntries);const c=[...t,...o];return c.length>0?c:void 0}if(e.length===0)return[];const i=new Set(e.map(c=>c.uid));Z(n.customizableOptionEntries,i);const s=t.filter(c=>!i.has(c.uid)),u=o.filter(c=>!i.has(c.uid)),_=e.filter(c=>c.value!=="");return[...s,...u,..._]},re=e=>{var r;return!!((r=e.customizableOptionEntries)!=null&&r.length||e.customizableOptions&&Object.keys(e.customizableOptions).length>0)},wt=(e,r)=>{const n=[],t=[],o=[],i=new Map,s=new Map,u=new Set;e.forEach(c=>{const l=r.find(a=>a.uid===c.uid);if(l){if(c.quantity<=0||c.customFields){u.add(c.uid);return}(c.optionsUIDs||c.enteredOptions)&&((!c.optionsUIDs||me(c.optionsUIDs,l))&&Y(c.enteredOptions,l)||u.add(c.uid))}}),e.forEach(c=>{const l=r.find(a=>a.uid===c.uid);if(l)if(c.quantity<=0)i.set(c.uid,{uid:c.uid,quantity:Q});else if(c.optionsUIDs||c.enteredOptions){const a=te(l),d=c.optionsUIDs??a;if((c.optionsUIDs?me(c.optionsUIDs,l):!0)&&Y(c.enteredOptions,l))i.set(c.uid,{uid:c.uid,quantity:c.quantity,giftOptions:c.giftOptions,customFields:c.customFields});else{const b=re(l)?void 0:r.find(f=>{if(f.uid===c.uid||f.sku!==l.sku||u.has(f.uid)||re(f))return!1;const I=te(f),S=c.enteredOptions!==void 0?Y(c.enteredOptions,f):$t(l,f);return z(d,I)&&S});if(b){const f=s.get(b.uid);s.set(b.uid,{delta:((f==null?void 0:f.delta)??0)+c.quantity,giftOptions:c.giftOptions??(f==null?void 0:f.giftOptions),customFields:c.customFields??(f==null?void 0:f.customFields)}),o.push(c.uid)}else{const{sku:f,topLevelSku:I}=l,{quantity:S,customFields:T}=c,y=ee(l),O=Me(l.customizableOptionEntries),C=c.optionsUIDs?O.length>0&&z(c.optionsUIDs,a)?y:c.optionsUIDs:y!=null&&y.length?y:void 0,A=Ie(c.enteredOptions,C,l);n.push({sku:f,parentSku:I,quantity:S,optionsUIDs:C,enteredOptions:A,customFields:T}),t.push({uid:c.uid,previousQty:l.quantity})}}}else if(c.customFields){const{sku:a,topLevelSku:d}=l,{quantity:m,customFields:b}=c,f=ee(l),I=f!=null&&f.length?f:void 0,S=Ie(void 0,I,l);n.push({sku:a,parentSku:d,quantity:m,optionsUIDs:I,enteredOptions:S,customFields:b}),t.push({uid:c.uid,previousQty:l.quantity})}else i.set(c.uid,{uid:c.uid,quantity:c.quantity,giftOptions:c.giftOptions,customFields:c.customFields});else throw Error(`Invalid Cart Item UID: No matching cart entry found for ${c.uid}`)});const _=new Map(i);return s.forEach((c,l)=>{const a=_.get(l),d=r.find(b=>b.uid===l),m=(a==null?void 0:a.quantity)??(d==null?void 0:d.quantity)??0;_.set(l,{uid:l,quantity:m+c.delta,giftOptions:(a==null?void 0:a.giftOptions)??c.giftOptions,customFields:(a==null?void 0:a.customFields)??c.customFields})}),o.forEach(c=>{_.has(c)||_.set(c,{uid:c,quantity:Q})}),{itemsToAdd:n,replaceItemsToRemove:t,itemsToUpdate:Array.from(_.values())}},Q=0,Cr=async e=>{const r=p.cartId,n=B();if(!r)return Promise.reject(new Error("Cart ID is not set"));if(!n)return Promise.reject(new Error("Cart is not set"));const{itemsToAdd:t,replaceItemsToRemove:o,itemsToUpdate:i}=wt(e,n.items);let s=null;return i.length>0&&(s=await be(r,i).catch(u=>Promise.reject(new Error(u)))),t.length>0&&(s=await E(Re,{variables:{cartId:r,cartItems:t.map(({parentSku:u,quantity:_,optionsUIDs:c,enteredOptions:l,customFields:a})=>({sku:u,quantity:_,selected_options:c,entered_options:l,...a||{}}))}}).then(({errors:u,data:_})=>{var d,m,b,f,I;const c=((b=(m=(d=_==null?void 0:_.addProductsToCart)==null?void 0:d.cart)==null?void 0:m.itemsV2)==null?void 0:b.items)||[],l=Fe(c,e.map(S=>S.uid)),a=[...((f=_==null?void 0:_.addProductsToCart)==null?void 0:f.user_errors)??[],...u??[],...l];if(a.length>0)return v(a);if(o.length>0){const S=new Map(c.map(C=>[C.uid,C.quantity])),T=new Map(i.map(({uid:C,quantity:A})=>[C,A])),y=new Map;o.forEach(({uid:C,previousQty:A})=>{y.has(C)||y.set(C,T.get(C)??A)});const O=Array.from(y.entries()).map(([C,A])=>{const P=S.get(C);if(P===void 0)return{uid:C,quantity:Q};const x=Math.max(Q,P-A);return x===P?null:{uid:C,quantity:x}}).filter(C=>C!==null);if(O.length>0)return be(r,O).catch(C=>Promise.reject(new Error(`Failed to update products in cart: ${C}`)))}return Promise.resolve(U((I=_==null?void 0:_.addProductsToCart)==null?void 0:I.cart))}).then(u=>(g.emit("cart/updated",u),g.emit("cart/data",u),M(u,e,p.locale??"en-US"),Promise.resolve(u))).catch(u=>Promise.reject(new Error(`Failed to add products to cart: ${u}`)))),s},be=async(e,r)=>E(Ft,{variables:{cartId:e,cartItems:r.map(({uid:n,quantity:t,giftOptions:o})=>({cart_item_uid:n,quantity:t,...o}))}}).then(({errors:n,data:t})=>{var u,_,c;const o=Fe(((_=(u=t==null?void 0:t.updateCartItems)==null?void 0:u.cart)==null?void 0:_.itemsV2.items)||[],r.map(l=>l.uid)),i=[...((c=t==null?void 0:t.updateCartItems)==null?void 0:c.errors)??[],...n??[],...o],s=(t==null?void 0:t.updateCartItems)&&U(t.updateCartItems.cart);if(s&&g.emit("cart/data",s),i.length>0)return v(i);if(g.emit("cart/updated",s),s){const l=s.items.filter(a=>r.some(d=>d.uid===a.uid));g.emit("cart/product/updated",l)}return s&&M(s,r,p.locale??"en-US"),s}),$e=()=>(p.cartId=null,p.authenticated=!1,Promise.resolve(null)),qt=`
    mutation CREATE_GUEST_CART_MUTATION {
        createGuestCart {
          cart {
            id
          }
        }
    }
`,ke=async()=>{const{disableGuestCart:e}=ne.getConfig();if(e)throw new Error("Guest cart is disabled");return await E(qt).then(({data:r})=>{const n=r.createGuestCart.cart.id;return p.cartId=n,n})},Lt=`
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
`,zt=async()=>E(Lt,{method:"GET",cache:"force-cache"}).then(({errors:e,data:r})=>e?v(e):bt(r.storeConfig)),Qt=e=>{var r,n;return{countryCode:e.country_code||"US",postCode:e.postcode||"",region:((r=e.region)==null?void 0:r.region)||"",regionId:(n=e.region)==null?void 0:n.id}},Bt=e=>e?{carrierCode:e.carrier_code||"",methodCode:e.method_code||"",amount:e.amount,...e.price_excl_tax&&{amountExclTax:{value:e.price_excl_tax.value,currency:e.price_excl_tax.currency}},...e.price_incl_tax&&{amountInclTax:{value:e.price_incl_tax.value,currency:e.price_incl_tax.currency}}}:null,Vt=`
query COUNTRIES_QUERY {
  countries {
    label: full_name_locale
    id
  }
  storeConfig {
    defaultCountry: default_country
  }
}
`,jt=`
query REGIONS_QUERY($id: String) {
  country(id: $id) {
    available_regions {
      code
			name
    }
  }
}
`,Ht=`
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
`,Tr=async e=>{const r=p.cartId;if(!r)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:t,region:o}=e,i={country_code:n||"US",postcode:t||"",region:{region:(o==null?void 0:o.region)||"",region_id:o==null?void 0:o.id}};return E(Ht,{variables:{cartId:r,address:i}}).then(({errors:s,data:u})=>{if(s)return v(s);const c=u.estimateShippingMethods.find(l=>!l.error_message)||null;return g.emit("shipping/estimate",{address:Qt(i),shippingMethod:Bt(c)}),c})},yr=async()=>E(Vt,{method:"GET"}).then(({errors:e,data:r})=>{var o,i;if(e)return v(e);const n=((o=r==null?void 0:r.countries)==null?void 0:o.sort((s,u)=>s.label.localeCompare(u.label)))||[],t=((i=r==null?void 0:r.storeConfig)==null?void 0:i.defaultCountry)||"US";return n.forEach(s=>{s.isDefaultCountry=s.id===t}),n}),hr=async e=>E(jt,{method:"GET",variables:{id:e}}).then(({errors:r,data:n})=>{var t;return r?v(r):((t=n==null?void 0:n.country)==null?void 0:t.available_regions)||[]}),Xt=`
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
  `,mr=async e=>{var u,_;const r=p.cartId;if(!r)throw new Error("No cart ID found");if(!e)throw new Error("No address parameter found");const{countryCode:n,postcode:t,region:o}=e,i=(u=e.shipping_method)==null?void 0:u.carrier_code,s=(_=e.shipping_method)==null?void 0:_.method_code;return E(Xt,{variables:{cartId:r,address:{country_code:n||"US",postcode:t,region:(o==null?void 0:o.id)!==void 0?{region_id:o.id}:{region:(o==null?void 0:o.region)??""}},shipping_method:{carrier_code:i||"",method_code:s||""}}}).then(({errors:c,data:l})=>{if(c)return v(c);const a=l.estimateTotals;return a?U(a.cart):null})},Ee=async()=>{const e=p.authenticated?await Ue():await Ne();return g.emit("cart/data",e),e},Yt=`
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
`;var Wt=(e=>(e.APPEND="APPEND",e.REPLACE="REPLACE",e))(Wt||{});const Ir=async(e,r)=>{const n=p.cartId;if(!n)throw Error("Cart ID is not set");return E(Yt,{variables:{cartId:n,couponCodes:e,type:r}}).then(({errors:t,data:o})=>{var u;const i=[...((u=o==null?void 0:o.applyCouponsToCart)==null?void 0:u.user_errors)??[],...t??[]];if(i.length>0)return v(i);const s=U(o.applyCouponsToCart.cart);return g.emit("cart/updated",s),g.emit("cart/data",s),s})},br=()=>{const e=p.locale??"en-US",r=B();r&&Ot(r,e)},Kt=`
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
`,Er=async e=>{const r=p.cartId;if(!r)throw Error("Cart ID is not set");return E(Kt,{variables:{cartId:r,giftCardCode:e}}).then(({errors:n,data:t})=>{var s;const o=[...((s=t==null?void 0:t.applyGiftCardToCart)==null?void 0:s.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(t.applyGiftCardToCart.cart);return g.emit("cart/updated",i),g.emit("cart/data",i),i&&M(i,[],p.locale??"en-US"),i})},Jt=`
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
`,Sr=async e=>{const r=p.cartId;if(!r)throw Error("Cart ID is not set");return E(Jt,{variables:{cartId:r,giftCardCode:e}}).then(({errors:n,data:t})=>{var s;const o=[...((s=t==null?void 0:t.addProductsToCart)==null?void 0:s.user_errors)??[],...n??[]];if(o.length>0)return v(o);const i=U(t.removeGiftCardFromCart.cart);return g.emit("cart/updated",i),g.emit("cart/data",i),i&&M(i,[],p.locale??"en-US"),i})},Zt=`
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
`,vr=async e=>{const r=p.cartId;if(!r)throw Error("Cart ID is not set");const{recipientName:n,senderName:t,message:o,giftReceiptIncluded:i,printedCardIncluded:s,giftWrappingId:u,isGiftWrappingSelected:_}=e;return E(Zt,{variables:{cartId:r,giftMessage:{from:t,to:n,message:o},giftWrappingId:_?u:null,giftReceiptIncluded:i,printedCardIncluded:s}}).then(({errors:c,data:l})=>{var m;const a=[...((m=l==null?void 0:l.addProductsToCart)==null?void 0:m.user_errors)??[],...c??[]];if(a.length>0)return v(a);const d=U(l.setGiftOptionsOnCart.cart);return g.emit("cart/updated",d),g.emit("cart/data",d),d&&M(d,[],p.locale??"en-US"),d})},er=`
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
`,Ar=async({ruleId:e,sku:r,quantity:n,enteredOptions:t,selectedOptions:o})=>{const s={cart_id:p.cartId||await ke().then(u=>u),rule_id:e,sku:r};return n!=null&&(s.quantity=n),t!=null&&t.length&&(s.entered_options=t.map(({uid:u,value:_})=>({uid:u,value:_}))),o!=null&&o.length&&(s.selected_options=o),E(er,{variables:{input:s}}).then(({errors:u,data:_})=>{var b;const c=[...u??[]];if(c.length>0)return v(c);const l=(b=_==null?void 0:_.selectFreeGiftForCart)==null?void 0:b.cart;if(!l)throw new Error("selectFreeGiftForCart did not return a cart");const a=U(l),d=B(),m=(d==null?void 0:d.items)||[];if(g.emit("cart/updated",a),g.emit("cart/data",a),a){const f=a.items.filter(I=>!m.some(S=>S.uid===I.uid));f.length>0&&g.emit("cart/product/added",f),M(a,a.items.filter(I=>I.sku===r||I.topLevelSku===r),p.locale??"en-US")}return a})},we=`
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
`,tr=`
  query GUEST_AVAILABLE_FREE_GIFTS_QUERY($cartId: String!) {
    cart(cart_id: $cartId) {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${we}
`,rr=`
  query CUSTOMER_AVAILABLE_FREE_GIFTS_QUERY {
    cart: customerCart {
      ...AVAILABLE_FREE_GIFTS_FRAGMENT
    }
  }

  ${we}
`,Or=async()=>{if(p.authenticated)return E(rr,{method:"POST"}).then(({errors:r,data:n})=>{var t;return r?(v(r),[]):K((t=n==null?void 0:n.cart)==null?void 0:t.available_free_gifts)});const e=p.cartId;if(!e)throw new Error("No cart ID found");return E(tr,{method:"POST",cache:"no-cache",variables:{cartId:e}}).then(({errors:r,data:n})=>{var t;return r?(v(r),[]):K((t=n==null?void 0:n.cart)==null?void 0:t.available_free_gifts)})};export{Wt as ApplyCouponsStrategy,ee as a,fr as addProductsToCart,Ir as applyCouponsToCart,Er as applyGiftCardToCart,gr as b,cr as c,ne as config,ke as createGuestCart,Pt as d,E as fetchGraphQl,Or as getAvailableFreeGiftsForCart,J as getCartData,B as getCartDataFromCache,pr as getConfig,yr as getCountries,Ue as getCustomerCartPayload,Tr as getEstimateShipping,mr as getEstimatedTotals,Ne as getGuestCartPayload,hr as getRegions,zt as getStoreConfig,Se as initialize,X as initializeCart,dr as p,br as publishShoppingCartViewEvent,Ee as refreshCart,ar as removeFetchGraphQlHeader,Sr as removeGiftCardFromCart,$e as resetCart,p as s,Ar as selectFreeGiftForCart,ur as setEndpoint,lr as setFetchGraphQlHeader,_r as setFetchGraphQlHeaders,vr as setGiftOptionsOnCart,Cr as updateProductsFromCart};
//# sourceMappingURL=api.js.map
