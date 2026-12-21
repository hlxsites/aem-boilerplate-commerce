/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as m}from"@dropins/tools/event-bus.js";import{FetchGraphQL as $}from"@dropins/tools/fetch-graphql.js";import{Initializer as C}from"@dropins/tools/lib.js";var v=(e=>(e.NEW="NEW",e.SUBMITTED="SUBMITTED",e.PENDING="PENDING",e.UPDATED="UPDATED",e.OPEN="OPEN",e.ORDERED="ORDERED",e.CLOSED="CLOSED",e.DECLINED="DECLINED",e.EXPIRED="EXPIRED",e.DRAFT="DRAFT",e))(v||{}),E=(e=>(e.ACTIVE="Active",e.IN_REVIEW="In Review",e.INACTIVE="Inactive",e.SUBMITTED="Submitted",e.PENDING="Pending",e.CLOSED="Closed",e.OPEN="Open",e.UPDATED="Updated",e.EDITED="Edited",e.NEW="New",e.DRAFT="Draft",e.DECLINED="Declined",e.CANCELED="Canceled",e.EXPIRED="Expired",e))(E||{}),A=(e=>(e[e.TAX_EXCLUDED=1]="TAX_EXCLUDED",e[e.TAX_INCLUDED=2]="TAX_INCLUDED",e[e.TAX_INCLUDED_AND_EXCLUDED=3]="TAX_INCLUDED_AND_EXCLUDED",e))(A||{});const N={requestQuote:!1,editQuote:!1,deleteQuote:!1,checkoutQuote:!1,viewQuoteTemplates:!1,manageQuoteTemplates:!1,generateQuoteFromTemplate:!1},Q={quoteSummaryDisplayTotal:1,quoteSummaryMaxItems:10,quoteDisplaySettings:{zeroTax:!1,subtotal:A.TAX_INCLUDED,price:A.TAX_INCLUDED,shipping:A.TAX_INCLUDED,fullSummary:!1,grandTotal:!0},useConfigurableParentThumbnail:!0,quoteMinimumAmount:null,quoteMinimumAmountMessage:null},R={authenticated:!1,permissions:N,config:Q,initialized:!1,quoteDataLoaded:!1,quoteDataInitialized:!1},c=new Proxy(R,{get:(e,a)=>e[a],set:(e,a,t)=>(e[a]=t,!0)}),I={QUOTE_ALL:"Magento_NegotiableQuote::all",QUOTE_MANAGE:"Magento_NegotiableQuote::manage",QUOTE_CHECKOUT:"Magento_NegotiableQuote::checkout",TEMPLATE_ALL:"Magento_NegotiableQuoteTemplate::all",TEMPLATE_VIEW:"Magento_NegotiableQuoteTemplate::view_template",TEMPLATE_MANAGE:"Magento_NegotiableQuoteTemplate::manage",TEMPLATE_GENERATE_QUOTE:"Magento_NegotiableQuoteTemplate::generate_quote"};function G(e){if(!e||typeof e!="object")return{requestQuote:!1,editQuote:!1,deleteQuote:!1,checkoutQuote:!1,viewQuoteTemplates:!1,manageQuoteTemplates:!1,generateQuoteFromTemplate:!1};const a=e[I.QUOTE_ALL]===!1,t=e[I.TEMPLATE_ALL]===!1;if(e.all===!0)return{requestQuote:!a,editQuote:!a,deleteQuote:!a,checkoutQuote:!a,viewQuoteTemplates:!t,manageQuoteTemplates:!t,generateQuoteFromTemplate:!t};const r=e[I.QUOTE_ALL]===!0,o=e[I.TEMPLATE_ALL]===!0,n=!a&&(r||e[I.QUOTE_MANAGE]===!0);return{requestQuote:n,editQuote:n,deleteQuote:n,checkoutQuote:!a&&(r||e[I.QUOTE_CHECKOUT]===!0),viewQuoteTemplates:!t&&(o||e[I.TEMPLATE_VIEW]===!0),manageQuoteTemplates:!t&&(o||e[I.TEMPLATE_MANAGE]===!0),generateQuoteFromTemplate:!t&&(o||e[I.TEMPLATE_GENERATE_QUOTE]===!0)}}function w(e){if(c.quoteDataLoaded)return;const a=U.config.getConfig(),{quoteId:t,quoteTemplateId:r}=a;!e.editQuote||!t&&!r||(c.quoteDataLoaded=!0,t&&se(t).then(o=>{c.quoteDataInitialized||m.emit("quote-management/quote-data/initialized",{quote:o,permissions:e}),c.quoteDataInitialized=!0}).catch(o=>{c.quoteDataLoaded=!1,m.emit("quote-management/quote-data/error",{error:o})}),r&&ve(r).catch(o=>{c.quoteDataLoaded=!1,m.emit("quote-management/quote-template-data/error",{error:o})}))}const U=new C({init:async e=>{const a={};U.config.setConfig({...a,...e}),await fe().then(t=>{c.config=t}).catch(t=>{console.error("Failed to fetch store config: ",t),c.config=Q}),c.initialized=!0,m.emit("quote-management/initialized",{config:c.config})},listeners:()=>[m.on("authenticated",async e=>{c.authenticated=!!e,e||(c.permissions=N,c.quoteDataLoaded=!1,m.emit("quote-management/permissions",N))},{eager:!0}),m.on("auth/permissions",async e=>{const a=G(e);c.permissions=a,c.quoteDataLoaded=!1,m.emit("quote-management/permissions",c.permissions)},{eager:!0}),m.on("quote-management/permissions",async e=>{c.initialized&&w(e)},{eager:!0}),m.on("quote-management/initialized",async()=>{w(c.permissions)},{eager:!0}),m.on("checkout/updated",async e=>{c.initialized&&(e==null?void 0:e.type)==="quote"&&(c.quoteDataLoaded=!1,w(c.permissions))},{eager:!0})]}),Ke=U.config,{setEndpoint:Je,setFetchGraphQlHeader:Ze,removeFetchGraphQlHeader:et,setFetchGraphQlHeaders:tt,fetchGraphQl:p,getConfig:rt}=new $().getMethods(),z=`
  fragment SELECTED_SHIPPING_METHOD_FRAGMENT on SelectedShippingMethod {
    amount {
      currency
      value
    }
    carrier_code
    carrier_title
    method_code
    method_title
    price_excl_tax {
      value
      currency
    }
    price_incl_tax {
      value
      currency
    }
  }
`,k=`
  fragment NEGOTIABLE_QUOTE_SHIPPING_ADDRESS_FRAGMENT on NegotiableQuoteShippingAddress {
    uid
    customer_address_uid
    company_address_id
    firstname
    lastname
    company
    street
    city
    region {
      code
      label
      region_id
    }
    postcode
    country {
      code
      label
    }
    telephone

    selected_shipping_method {
      ...SELECTED_SHIPPING_METHOD_FRAGMENT
    }
  }

  ${z}
`,h=`
  fragment NegotiableQuoteFragment on NegotiableQuote {
    uid
    name
    created_at
    is_virtual
    status
    sales_rep_name
    expiration_date
    updated_at
    buyer {
      firstname
      lastname
    }
    email
    comments {
      uid
      created_at
      author {
        firstname
        lastname
      }
      text
      attachments {
        name
        url
      }
    }
    template_id
    template_name
    total_quantity
    items {
      __typename
      uid
      product {
        name
        sku
        uid
        stock_status
        quantity
        thumbnail {
          label
          url
        }
        price_range {
          minimum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
            discount {
              percent_off
              amount_off
            }
          }
          maximum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
            discount {
              percent_off
              amount_off
            }
          }
        }
        price_tiers {
          quantity
          final_price {
            value
          }
          discount {
            amount_off
            percent_off
          }
        }
      }
      prices {
        price {
          currency
          value
        }
        price_including_tax {
          value
          currency
        }
        original_item_price {
          currency
          value
        }
        original_row_total {
          currency
          value
        }
        row_total {
          currency
          value
        }
        row_total_including_tax {
          value
          currency
        }
        catalog_discount {
          amount_off
          percent_off
        }
        row_catalog_discount {
          amount_off
          percent_off
        }
        discounts {
          label
          value
          amount {
            currency
            value
          }
        }
      }
      quantity
      is_available
      note_from_buyer {
        created_at
        creator_id
        creator_type
        negotiable_quote_item_uid
        note
        note_uid
        __typename
      }
      note_from_seller {
        created_at
        creator_id
        creator_type
        negotiable_quote_item_uid
        note
        note_uid
        __typename
      }
      ... on SimpleCartItem {
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
      ... on ConfigurableCartItem {
        configurable_options {
          option_label
          value_label
        }
        configured_variant {
          uid
          sku
          stock_status
          thumbnail {
            label
            url
          }
          price_range {
            minimum_price {
              regular_price {
                value
                currency
              }
              final_price {
                value
                currency
              }
              discount {
                percent_off
                amount_off
              }
            }
            maximum_price {
              regular_price {
                value
                currency
              }
              final_price {
                value
                currency
              }
              discount {
                percent_off
                amount_off
              }
            }
          }
          price_tiers {
            quantity
            final_price {
              value
            }
            discount {
              amount_off
              percent_off
            }
          }
        }
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
      ... on BundleCartItem {
        bundle_options {
          label
          values {
            label
            quantity
            original_price {
              currency
              value
            }
            priceV2 {
              currency
              value
            }
          }
        }
      }
      ... on DownloadableCartItem {
        links {
          sort_order
          title
        }
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
    }
    history {
      uid
      created_at
      author {
        firstname
        lastname
      }
      change_type
      changes {
        comment_added {
          comment
        }
        custom_changes {
          new_value
          old_value
          title
        }
        statuses {
          changes {
            new_status
            old_status
          }
        }
        expiration {
          new_expiration
          old_expiration
        }
        total {
          new_price {
            currency
            value
          }
          old_price {
            currency
            value
          }
        }
        products_removed {
          products_removed_from_catalog
          products_removed_from_quote {
            uid
            name
            sku
            quantity
          }
        }
      }
    }
    prices {
      subtotal_with_discount_excluding_tax {
        currency
        value
      }
      subtotal_including_tax {
        currency
        value
      }
      subtotal_excluding_tax {
        currency
        value
      }
      grand_total {
        currency
        value
      }
      grand_total_excluding_tax {
        currency
        value
      }
      applied_taxes {
        label
        amount {
          value
          currency
        }
      }
      discounts {
        amount {
          value
          currency
        }
        label
        coupon {
          code
        }
        applied_to
      }
    }

    shipping_addresses {
      ...NEGOTIABLE_QUOTE_SHIPPING_ADDRESS_FRAGMENT
    }
  }

  ${k}
`,B=`
  mutation REQUEST_NEGOTIABLE_QUOTE_MUTATION(
    $cartId: ID!
    $quoteName: String!
    $comment: NegotiableQuoteCommentInput!
    $isDraft: Boolean
  ) {
    requestNegotiableQuote(
      input: {
        cart_id: $cartId
        quote_name: $quoteName
        comment: $comment
        is_draft: $isDraft
      }
    ) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`;function j(e){if(!e)return Q;const a=t=>[A.TAX_EXCLUDED,A.TAX_INCLUDED,A.TAX_INCLUDED_AND_EXCLUDED].includes(t)?t:A.TAX_EXCLUDED;return{quoteSummaryDisplayTotal:e.cart_summary_display_quantity,quoteSummaryMaxItems:e.max_items_in_order_summary,quoteDisplaySettings:{zeroTax:e.shopping_cart_display_zero_tax,subtotal:a(e.shopping_cart_display_subtotal),price:a(e.shopping_cart_display_price),shipping:a(e.shopping_cart_display_shipping),fullSummary:e.shopping_cart_display_full_summary,grandTotal:e.shopping_cart_display_grand_total},useConfigurableParentThumbnail:e.configurable_thumbnail_source==="parent",quoteMinimumAmount:e.quote_minimum_amount??null,quoteMinimumAmountMessage:e.quote_minimum_amount_message??null}}function V(e){var a,t,r,o,n,s,d;return{uid:e.uid,createdAt:e.created_at,author:{firstname:e.author.firstname,lastname:e.author.lastname},changeType:e.change_type,changes:{commentAdded:((a=e.changes)==null?void 0:a.comment_added)&&{comment:e.changes.comment_added.comment},customChanges:((t=e.changes)==null?void 0:t.custom_changes)&&{new_value:e.changes.custom_changes.new_value,old_value:e.changes.custom_changes.old_value,title:e.changes.custom_changes.title},expiration:((r=e.changes)==null?void 0:r.expiration)&&{newExpiration:e.changes.expiration.new_expiration,oldExpiration:e.changes.expiration.old_expiration},productsRemoved:((o=e.changes)==null?void 0:o.products_removed)&&{productsRemovedFromCatalog:e.changes.products_removed.products_removed_from_catalog||[],productsRemovedFromQuote:e.changes.products_removed.products_removed_from_quote||[]},statuses:((n=e.changes)==null?void 0:n.statuses)&&{changes:((s=e.changes.statuses.changes)==null?void 0:s.map(u=>({newStatus:u==null?void 0:u.new_status,oldStatus:u==null?void 0:u.old_status})))||[]},total:((d=e.changes)==null?void 0:d.total)&&e.changes.total.new_price&&e.changes.total.old_price&&{newPrice:{value:e.changes.total.new_price.value,currency:e.changes.total.new_price.currency},oldPrice:{value:e.changes.total.old_price.value,currency:e.changes.total.old_price.currency}}}}}function O(e){if(e)return e.map(V)}function P(e,a){return e!=null&&e.length&&[...e].sort((r,o)=>o.quantity-r.quantity).find(r=>a>=r.quantity)||null}function X(e){var t,r,o,n;const a=c.config;return{src:a!=null&&a.useConfigurableParentThumbnail?e.product.thumbnail.url:((r=(t=e.configured_variant)==null?void 0:t.thumbnail)==null?void 0:r.url)||e.product.thumbnail.url,alt:a!=null&&a.useConfigurableParentThumbnail?e.product.thumbnail.label:((n=(o=e.configured_variant)==null?void 0:o.thumbnail)==null?void 0:n.label)||e.product.thumbnail.label}}function H(e){var a;return((a=e.links)==null?void 0:a.length)>0?{count:e.links.length,result:e.links.map(t=>t.title).join(", ")}:null}function W(e){var s,d,u,i;const a=e.quantity,t=e.__typename==="ConfigurableCartItem",r=t?(s=e.configured_variant)==null?void 0:s.price_tiers:e.product.price_tiers,o=t?(d=e.configured_variant)==null?void 0:d.price_range:e.product.price_range,n=P(r,a);return n?n.discount.amount_off>0:(((i=(u=o==null?void 0:o.maximum_price)==null?void 0:u.discount)==null?void 0:i.amount_off)??0)>0}function Y(e){var o,n,s,d,u,i,_,l;const a=e.quantity,t=P(e.product.price_tiers,a);if(t)return Math.round(t.discount.percent_off);let r;if(e.__typename==="ConfigurableCartItem")r=(d=(s=(n=(o=e==null?void 0:e.configured_variant)==null?void 0:o.price_range)==null?void 0:n.maximum_price)==null?void 0:s.discount)==null?void 0:d.percent_off;else{if(e.__typename==="BundleCartItem")return;r=(l=(_=(i=(u=e==null?void 0:e.product)==null?void 0:u.price_range)==null?void 0:i.maximum_price)==null?void 0:_.discount)==null?void 0:l.percent_off}if(r!==0)return Math.round(r)}function K(e){var a,t,r,o;return e.__typename==="ConfigurableCartItem"?{value:(t=(a=e.configured_variant)==null?void 0:a.price_range)==null?void 0:t.maximum_price.regular_price.value,currency:(o=(r=e.configured_variant)==null?void 0:r.price_range)==null?void 0:o.maximum_price.regular_price.currency}:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency}}function J(e){var r,o,n,s,d,u;const a=((o=(r=e==null?void 0:e.prices)==null?void 0:r.original_row_total)==null?void 0:o.value)-((s=(n=e==null?void 0:e.prices)==null?void 0:n.row_total)==null?void 0:s.value),t=(u=(d=e==null?void 0:e.prices)==null?void 0:d.row_total)==null?void 0:u.currency;if(a!==0)return{value:a,currency:t}}function Z(e){var a,t,r,o,n,s,d,u;return{itemType:e.__typename,uid:e.uid,product:{uid:e.product.uid,sku:e.product.sku,name:e.product.name,priceRange:{maximumPrice:{regularPrice:{value:e.product.price_range.maximum_price.regular_price.value,currency:e.product.price_range.maximum_price.regular_price.currency}}}},image:X(e),links:H(e),discounted:W(e),discountedTotal:{value:e.prices.row_total.value,currency:e.prices.row_total.currency},catalogDiscount:{amountOff:e.prices.catalog_discount.amount_off,percentOff:e.prices.catalog_discount.percent_off},rowCatalogDiscount:{amountOff:e.prices.row_catalog_discount.amount_off,percentOff:e.prices.row_catalog_discount.percent_off},discounts:((t=(a=e.prices)==null?void 0:a.discounts)==null?void 0:t.map(i=>({label:i.label,value:i.value,amount:{value:i.amount.value,currency:i.amount.currency}})))??[],discountPercentage:Y(e),insufficientQuantity:(e.__typename==="ConfigurableCartItem"?((r=e.configured_variant)==null?void 0:r.stock_status)??e.product.stock_status:e.product.stock_status)==="IN_STOCK"&&!e.is_available,outOfStock:e.product.stock_status==="OUT_OF_STOCK",stockStatus:e.product.stock_status,quantity:e.quantity,prices:{regularPrice:K(e),priceIncludingTax:{value:e.prices.price_including_tax.value,currency:e.prices.price_including_tax.currency},originalItemPrice:{value:e.prices.original_item_price.value,currency:e.prices.original_item_price.currency},originalRowTotal:{value:e.prices.original_row_total.value,currency:e.prices.original_row_total.currency},rowTotal:{value:e.prices.row_total.value,currency:e.prices.row_total.currency},rowTotalIncludingTax:{value:e.prices.row_total_including_tax.value,currency:e.prices.row_total_including_tax.currency}},savingsAmount:J(e),noteFromBuyer:(o=e.note_from_buyer)==null?void 0:o.map(i=>({createdAt:i.created_at,creatorId:i.creator_id,creatorType:i.creator_type,negotiableQuoteItemUid:i.negotiable_quote_item_uid,note:i.note,noteUid:i.note_uid})),noteFromSeller:(n=e.note_from_seller)==null?void 0:n.map(i=>({createdAt:i.created_at,creatorId:i.creator_id,creatorType:i.creator_type,negotiableQuoteItemUid:i.negotiable_quote_item_uid,note:i.note,noteUid:i.note_uid})),configurableOptions:(s=e.configurable_options)==null?void 0:s.map(i=>({optionLabel:i.option_label,valueLabel:i.value_label})),bundleOptions:(d=e.bundle_options)==null?void 0:d.map(i=>({label:i.label,values:i.values.map(_=>({label:_.label,quantity:_.quantity,originalPrice:{value:_.original_price.value,currency:_.original_price.currency},price:{value:_.priceV2.value,currency:_.priceV2.currency}}))})),customizableOptions:(u=e.customizable_options)==null?void 0:u.map(i=>({type:i.type,label:i.label,values:i.values.map(_=>({label:_.label,value:_.value}))}))}}function L(e){return e?e.map(Z):[]}const q=["DRAFT","UPDATED","DECLINED","EXPIRED","NEW","OPEN"];function ee(e){if(!e.items)return 0;const a=c.config;return(a==null?void 0:a.quoteSummaryDisplayTotal)===0?e.items.length:(a==null?void 0:a.quoteSummaryDisplayTotal)===1?e.total_quantity:e.items.length}function te(e){return e.every(a=>!a.outOfStock&&!a.insufficientQuantity)}function re(e){var o,n,s,d,u,i,_;const a=M(e),t=!!((o=e.template_name)!=null&&o.trim()),r=L(e.items);return{uid:e.uid,name:e.name,createdAt:e.created_at,updatedAt:e.updated_at,expirationDate:e.expiration_date,status:a?v.NEW:e.status,isVirtual:!!e.is_virtual,salesRepName:e.sales_rep_name,buyer:{firstname:e.buyer.firstname,lastname:e.buyer.lastname},email:e.email,templateName:e.template_name,orderNumber:((n=e.order)==null?void 0:n.number)??void 0,totalQuantity:ee(e),comments:(s=e.comments)==null?void 0:s.map(l=>{const g={uid:l.uid,createdAt:l.created_at,author:{firstname:l.author.firstname,lastname:l.author.lastname},text:l.text};return Array.isArray(l.attachments)&&l.attachments.length>0&&(g.attachments=l.attachments.map(b=>({name:b.name,url:b.url}))),g}),prices:e.prices&&{appliedDiscounts:(d=e.prices.discounts)==null?void 0:d.map(l=>({amount:{value:l.amount.value,currency:l.amount.currency},label:l.label,coupon:l.coupon})),appliedTaxes:(u=e.prices.applied_taxes)==null?void 0:u.map(l=>({amount:{value:l.amount.value,currency:l.amount.currency},label:l.label})),discount:e.prices.discounts&&e.prices.grand_total&&D(e.prices.discounts,e.prices.grand_total.currency),grandTotal:e.prices.grand_total&&{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency},grandTotalExcludingTax:e.prices.grand_total_excluding_tax&&{value:e.prices.grand_total_excluding_tax.value,currency:e.prices.grand_total_excluding_tax.currency},subtotalExcludingTax:e.prices.subtotal_excluding_tax&&{value:e.prices.subtotal_excluding_tax.value,currency:e.prices.subtotal_excluding_tax.currency},subtotalIncludingTax:e.prices.subtotal_including_tax&&{value:e.prices.subtotal_including_tax.value,currency:e.prices.subtotal_including_tax.currency},subtotalWithDiscountExcludingTax:e.prices.subtotal_with_discount_excluding_tax&&{value:e.prices.subtotal_with_discount_excluding_tax.value,currency:e.prices.subtotal_with_discount_excluding_tax.currency},...ne(e),totalTax:e.prices.applied_taxes&&e.prices.grand_total&&D(e.prices.applied_taxes,e.prices.grand_total.currency)},history:O(e.history),items:r,shippingAddresses:(i=e.shipping_addresses)==null?void 0:i.map(l=>{const g={uid:l.uid,customerAddressUid:l.customer_address_uid,companyAddressId:l.company_address_id,firstname:l.firstname,lastname:l.lastname,company:l.company,street:l.street,city:l.city,postcode:l.postcode,country:{code:l.country.code,label:l.country.label},telephone:l.telephone};return l.region&&(g.region={code:l.region.code,label:l.region.label,regionId:l.region.region_id}),g}),canCheckout:["UPDATED","DECLINED"].includes(e.status)&&c.permissions.checkoutQuote&&((_=e.shipping_addresses)==null?void 0:_.length)>0&&te(r),canSendForReview:!t&&(a||q.includes(e.status))&&c.permissions.editQuote,canUpdateQuote:!t&&(a||q.includes(e.status))&&c.permissions.editQuote,canDelete:!t&&!["PENDING","SUBMITTED","ORDERED"].includes(e.status)&&c.permissions.deleteQuote,canClose:e.status?!t&&!["DRAFT","CLOSED","ORDERED","OPEN"].includes(e.status):!1,readOnly:t||!a&&["ORDERED","SUBMITTED","CLOSED","PENDING"].includes(e.status)||!c.permissions.editQuote}}function y(e){return e?re(e):null}function M(e){return e.status==="SUBMITTED"&&!(e.history??[]).some(a=>{var t,r;return a.change_type==="UPDATED"&&(((r=(t=a.changes)==null?void 0:t.statuses)==null?void 0:r.changes)??[]).length>0})}function ae(e){const a=M(e);return{uid:e.uid,name:e.name,createdAt:e.created_at,updatedAt:e.updated_at,status:a?v.NEW:e.status,buyer:{firstname:e.buyer.firstname,lastname:e.buyer.lastname},templateName:e.template_name,prices:{grandTotal:{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency}}}}function oe(e){var r;if(!e)return null;const a={items:((r=e.items)==null?void 0:r.filter(o=>o==null?void 0:o.uid).map(ae))||[],pageInfo:{currentPage:e.page_info.current_page,pageSize:e.page_info.page_size,totalPages:e.page_info.total_pages},totalCount:e.total_count,sortFields:e.sort_fields?{default:e.sort_fields.default,options:e.sort_fields.options}:void 0},t=S(a);return{...a,paginationInfo:t||void 0}}function S(e){if(!(e!=null&&e.pageInfo)||!e.totalCount)return null;const{currentPage:a,pageSize:t,totalPages:r}=e.pageInfo,{totalCount:o}=e,n=o>0?(a-1)*t+1:0,s=Math.min(a*t,o);return{currentPage:a,totalCount:o,pageSize:t,startItem:n,endItem:s,totalPages:r,pageSizeOptions:[20,30,50,100,200]}}const at=()=>[20,30,50,100,200];function D(e,a){return e!=null&&e.length?e.reduce((t,r)=>({value:t.value+r.amount.value,currency:r.amount.currency}),{value:0,currency:a}):{value:0,currency:a}}function ne(e){var r;if(!e||!((r=e.shipping_addresses)!=null&&r.length))return{};const t=e.shipping_addresses[0].selected_shipping_method;return t?{shippingIncludingTax:t.price_incl_tax&&{value:t.price_incl_tax.value,currency:t.price_incl_tax.currency},shippingExcludingTax:t.price_excl_tax&&{value:t.price_excl_tax.value,currency:t.price_excl_tax.currency}}:{}}function f(e){var a,t,r,o;return e?{id:e.template_id,uid:e.uid,name:e.name,createdAt:e.created_at,updatedAt:e.updated_at,expirationDate:e.expiration_date,status:e.status,salesRepName:e.sales_rep_name,buyer:{firstname:e.buyer.firstname,lastname:e.buyer.lastname},comments:(a=e.comments)==null?void 0:a.map(n=>{var s;return{uid:n.uid,createdAt:n.created_at,author:{firstname:n.author.firstname,lastname:n.author.lastname},text:n.text,attachments:(s=n.attachments)==null?void 0:s.map(d=>({name:d.name,url:d.url}))}}),prices:e.prices&&{subtotalExcludingTax:e.prices.subtotal_excluding_tax&&{value:e.prices.subtotal_excluding_tax.value,currency:e.prices.subtotal_excluding_tax.currency},subtotalIncludingTax:e.prices.subtotal_including_tax&&{value:e.prices.subtotal_including_tax.value,currency:e.prices.subtotal_including_tax.currency},subtotalWithDiscountExcludingTax:e.prices.subtotal_with_discount_excluding_tax&&{value:e.prices.subtotal_with_discount_excluding_tax.value,currency:e.prices.subtotal_with_discount_excluding_tax.currency},appliedTaxes:(t=e.prices.applied_taxes)==null?void 0:t.map(n=>({amount:{value:n.amount.value,currency:n.amount.currency},label:n.label})),grandTotal:e.prices.grand_total&&{value:e.prices.grand_total.value,currency:e.prices.grand_total.currency}},history:O(e.history),items:L(e.items),shippingAddresses:(r=e.shipping_addresses)==null?void 0:r.map(n=>({uid:n.uid,customerAddressUid:n.customer_address_uid,companyAddressId:n.company_address_id,firstname:n.firstname,lastname:n.lastname,company:n.company,street:n.street,city:n.city,postcode:n.postcode,country:{code:n.country.code,label:n.country.label},telephone:n.telephone,region:n.region?{code:n.region.code,label:n.region.label,regionId:n.region.region_id}:void 0})),referenceDocuments:(o=e.reference_document_links)==null?void 0:o.map(n=>({uid:n.link_id,name:n.document_name,identifier:n.document_identifier,url:n.reference_document_url})),canAccept:[E.SUBMITTED,E.PENDING,E.OPEN].includes(e.status),canDelete:e.status===E.DRAFT,canReopen:[E.DECLINED,E.CANCELED,E.EXPIRED].includes(e.status),canCancel:[E.SUBMITTED,E.PENDING,E.OPEN,E.ACTIVE,E.EDITED].includes(e.status),canSendForReview:[E.OPEN,E.DRAFT,E.NEW,E.EDITED].includes(e.status),canGenerateQuoteFromTemplate:[E.ACTIVE].includes(e.status),canEditTemplateItems:[E.SUBMITTED,E.DRAFT,E.OPEN,E.EDITED].includes(e.status)}:null}function ie(e){var r;if(!e)return null;const a={items:((r=e.items)==null?void 0:r.map(o=>{var n,s,d;return{id:o.template_id,uid:o.uid,name:o.name,createdAt:o.created_at,updatedAt:o.updated_at,status:o.status,state:o.state,prices:{grandTotal:(n=o.prices)!=null&&n.grand_total?{value:o.prices.grand_total.value,currency:o.prices.grand_total.currency}:{value:0,currency:"USD"},minNegotiatedGrandTotal:{value:o.min_negotiated_grand_total,currency:((d=(s=o.prices)==null?void 0:s.grand_total)==null?void 0:d.currency)||"USD"}},lastSharedAt:o.last_shared_at,lastOrderedAt:o.last_ordered_at,expirationDate:o.expiration_date,ordersPlaced:o.orders_placed,canGenerateQuoteFromTemplate:[E.ACTIVE].includes(o.status)}}))||[],pageInfo:{currentPage:e.page_info.current_page,pageSize:e.page_info.page_size,totalPages:e.page_info.total_pages},totalCount:e.total_count,sortFields:e.sort_fields?{default:e.sort_fields.default,options:e.sort_fields.options}:void 0},t=S(a);return{...a,paginationInfo:t||void 0}}const ot=async e=>{const{cartId:a,quoteName:t,comment:r,attachments:o,isDraft:n}=e;if(!a)throw new Error("Cart ID is required");if(!t)throw new Error("Quote name is required");if(!r)throw new Error("Comment is required");return p(B,{variables:{cartId:a,quoteName:t,comment:o!=null&&o.length?{comment:r,attachments:o}:{comment:r},isDraft:n}}).then(s=>{var i,_;const{errors:d}=s;if(d){const l=d.map(g=>g.message).join("; ");throw new Error(`Failed to request negotiable quote: ${l}`)}const u=y((_=(i=s.data)==null?void 0:i.requestNegotiableQuote)==null?void 0:_.quote);if(!u)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/negotiable-quote-requested",{quote:u,input:{cartId:a,quoteName:t,comment:r,attachments:o,isDraft:n}}),u})},ue=`
    query QUOTE_DATA_QUERY(
        $quoteId: ID!
    ) {
        negotiableQuote(
            uid: $quoteId
        ) {
            ...NegotiableQuoteFragment
            order {
                number
            }
        }
    }

    ${h}
`,se=async e=>{var a;if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));if(!c.permissions.editQuote)return Promise.reject(new Error("Unauthorized"));try{const t=await p(ue,{variables:{quoteId:e}}),r=y((a=t==null?void 0:t.data)==null?void 0:a.negotiableQuote);if(!r)throw new Error("Failed to transform quote data");return m.emit("quote-management/quote-data",{quote:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},ce=`
  fragment NegotiableQuoteListFragment on NegotiableQuote {
    uid
    name
    created_at
    updated_at
    status
    buyer {
      firstname
      lastname
    }
    template_name
    prices {
      grand_total {
        value
        currency
      }
    }
    history {
      change_type
      changes {
        statuses {
          changes {
            new_status
            old_status
          }
        }
      }
    }
  }
`,le=`
  fragment SearchResultPageInfoFragment on SearchResultPageInfo {
    current_page
    page_size
    total_pages
  }
`,de=`
  fragment SortFieldsFragment on SortFields {
    default
    options {
      label
      value
    }
  }
`,_e=`
  query negotiableQuotes(
    $filter: NegotiableQuoteFilterInput
    $pageSize: Int
    $currentPage: Int
    $sort: NegotiableQuoteSortInput
  ) {
    negotiableQuotes(
      filter: $filter
      pageSize: $pageSize
      currentPage: $currentPage
      sort: $sort
    ) {
      items {
        ...NegotiableQuoteListFragment
      }
      page_info {
        ...SearchResultPageInfoFragment
      }
      sort_fields {
        ...SortFieldsFragment
      }
      total_count
    }
  }

  ${ce}
  ${le}
  ${de}
`;var me=(e=>(e.FULL="FULL",e.PARTIAL="PARTIAL",e))(me||{}),pe=(e=>(e.ASC="ASC",e.DESC="DESC",e))(pe||{}),ge=(e=>(e.QUOTE_NAME="QUOTE_NAME",e.CREATED_AT="CREATED_AT",e.UPDATED_AT="UPDATED_AT",e))(ge||{});const nt=async(e={})=>{var t;if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));const a={filter:e.filter||null,pageSize:e.pageSize||20,currentPage:e.currentPage||1,sort:e.sort||null};try{const r=await p(_e,{variables:a});if(!((t=r==null?void 0:r.data)!=null&&t.negotiableQuotes))throw new Error("No quotes data received");const o=oe(r.data.negotiableQuotes);if(!o)throw new Error("Failed to transform quotes data");return o}catch(r){return Promise.reject(r)}},Ee=`
  query STORE_CONFIG_QUERY {
    storeConfig {
      cart_summary_display_quantity
      max_items_in_order_summary
      shopping_cart_display_full_summary
      shopping_cart_display_grand_total
      shopping_cart_display_price
      shopping_cart_display_shipping
      shopping_cart_display_subtotal
      shopping_cart_display_zero_tax
      configurable_thumbnail_source
      quote_minimum_amount
      quote_minimum_amount_message
    }
  }
`,fe=async()=>p(Ee,{method:"GET",cache:"force-cache"}).then(({errors:e,data:a})=>{if(e){const t=e.map(r=>r.message).join(", ");throw new Error(`Failed to get store config: ${t}`)}return j(a.storeConfig)}),Te=`
  mutation DELETE_QUOTE_MUTATION($quoteUids: [ID!]!) {
    deleteNegotiableQuotes(
      input: {
        quote_uids: $quoteUids
      }
    ) {
      result_status
      operation_results {
        __typename
        ... on NegotiableQuoteUidOperationSuccess {
          quote_uid
        }
        ... on DeleteNegotiableQuoteOperationFailure {
          quote_uid
          errors {
            __typename
            ... on ErrorInterface {
              message
            }
            ... on NoSuchEntityUidError {
              uid
              message
            }
            ... on NegotiableQuoteInvalidStateError {
              message
            }
          }
        }
      }
    }
  }
`,it=async e=>{var t;if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));const a=Array.isArray(e)?e:[e];try{const r=await p(Te,{variables:{quoteUids:a}}),{errors:o}=r||{};if(o&&o.length){const u=o.map(i=>i==null?void 0:i.message).filter(Boolean).join("; ");throw new Error(u||"Failed to delete negotiable quotes")}const n=(t=r==null?void 0:r.data)==null?void 0:t.deleteNegotiableQuotes;if(!n)throw new Error("No delete result returned");const s={resultStatus:n.result_status,operationResults:(n.operation_results||[]).map(u=>(u==null?void 0:u.__typename)==="NegotiableQuoteUidOperationSuccess"?{__typename:"NegotiableQuoteUidOperationSuccess",quoteUid:u==null?void 0:u.quote_uid}:{__typename:"DeleteNegotiableQuoteOperationFailure",quoteUid:u==null?void 0:u.quote_uid,errors:((u==null?void 0:u.errors)||[]).map(l=>({__typename:l==null?void 0:l.__typename,message:l==null?void 0:l.message,uid:l==null?void 0:l.uid}))})},d=s.operationResults.filter(u=>u.__typename==="NegotiableQuoteUidOperationSuccess").map(u=>u.quoteUid);return d.length>0&&m.emit("quote-management/negotiable-quote-deleted",{deletedQuoteUids:d,resultStatus:s.resultStatus}),s}catch(r){return m.emit("quote-management/negotiable-quote-delete-error",{error:r instanceof Error?r:new Error(String(r)),attemptedQuoteUids:a}),Promise.reject(r)}},Ie=`
  mutation SET_NEGOTIABLE_QUOTE_SHIPPING_ADDRESS_MUTATION(
    $quoteUid: ID!
    $addressId: ID
    $companyAddressId: ID
    $addressData: NegotiableQuoteAddressInput
  ) {
    setNegotiableQuoteShippingAddress(
      input: {
        quote_uid: $quoteUid
        shipping_addresses: {
          customer_address_uid: $addressId
          company_address_id: $companyAddressId
          address: $addressData
        }
      }
    ) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`;function he(e){const{additionalInput:a,...t}=e,r={city:t.city,company:t.company,country_code:t.countryCode,firstname:t.firstname,lastname:t.lastname,postcode:t.postcode,region:t.region,region_id:t.regionId,save_in_address_book:t.saveInAddressBook,street:t.street,telephone:t.telephone};return{...a||{},...r}}const ut=async e=>{const{quoteUid:a,addressId:t,companyAddressId:r,addressData:o}=e;if(!a)throw new Error("Quote UID is required");const n=[t!=null,r!=null,!!o].filter(Boolean).length;if(n===0)throw new Error("One of addressId, companyAddressId or addressData must be provided");if(n>1)throw new Error("Provide only one of addressId, companyAddressId or addressData");const s=o?he(o):null;return p(Ie,{variables:{quoteUid:a,addressId:t??null,companyAddressId:r??null,addressData:s}}).then(d=>{var _,l;const{errors:u}=d;if(u){const g=u.map(b=>b.message).join("; ");throw new Error(`Failed to set shipping address: ${g}`)}const i=y((l=(_=d.data)==null?void 0:_.setNegotiableQuoteShippingAddress)==null?void 0:l.quote);if(!i)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/shipping-address-set",{quote:i,input:{quoteUid:a,addressId:t,companyAddressId:r,addressData:o}}),i})},ye=`
  mutation SEND_NEGOTIABLE_QUOTE_FOR_REVIEW_MUTATION(
    $quoteUid: ID!
    $comment: NegotiableQuoteCommentInput
  ) {
    sendNegotiableQuoteForReview(
      input: {
        quote_uid: $quoteUid
        comment: $comment
      }
    ) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,st=async e=>{const{quoteUid:a,comment:t,attachments:r}=e;if(!a)throw new Error("Quote UID is required");const o=r!=null&&r.length?{comment:t||"",attachments:r}:t?{comment:t}:null;return p(ye,{variables:{quoteUid:a,comment:o}}).then(n=>{var u,i;const{errors:s}=n;if(s){const _=s.map(l=>l.message).join("; ");throw new Error(`Failed to send quote for review: ${_}`)}const d=y((i=(u=n.data)==null?void 0:u.sendNegotiableQuoteForReview)==null?void 0:i.quote);if(!d)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/quote-sent-for-review",{quote:d,input:{quoteUid:a,comment:t,attachments:r}}),d})},Ae=`
  mutation INITIATE_UPLOAD_MUTATION($input: initiateUploadInput!) {
    initiateUpload(input: $input) {
      upload_url
      key
      expires_at
    }
  }
`,be=`
  mutation FINISH_UPLOAD_MUTATION($input: finishUploadInput!) {
    finishUpload(input: $input) {
      success
      key
      message
    }
  }
`,ct=async e=>{const a="NEGOTIABLE_QUOTE_ATTACHMENT";try{const t=e==null?void 0:e.name;if(!e||!t)throw new Error("Invalid file");const r=x=>x.map(F=>F.message).join("; "),{data:o,errors:n}=await p(Ae,{variables:{input:{key:t,media_resource_type:a}}});if(n&&n.length)throw new Error(r(n));const{upload_url:s,key:d}=(o==null?void 0:o.initiateUpload)||{};if(!s||!d)throw new Error("Failed to initiate upload");const u=await fetch(s,{method:"PUT",body:e});if(!u.ok)throw new Error(`Upload failed: ${u.status} ${u.statusText}`);const{data:i,errors:_}=await p(be,{variables:{input:{key:d,media_resource_type:a}}});if(_&&_.length)throw new Error(r(_));const{success:l,key:g,message:b}=(i==null?void 0:i.finishUpload)||{};if(!l||!g)throw new Error(b||"Failed to finish upload");return{key:g}}catch(t){throw m.emit("quote-management/file-upload-error",{error:(t==null?void 0:t.message)||"File upload failed",fileName:e==null?void 0:e.name}),t instanceof Error?t:new Error("File upload failed")}},we=`
  mutation CLOSE_NEGOTIABLE_QUOTE_MUTATION(
    $quoteUids: [ID!]!
  ) {
    closeNegotiableQuotes(input: { quote_uids: $quoteUids }) {
      result_status
      operation_results {
        ... on NegotiableQuoteUidOperationSuccess {
          __typename
          quote_uid
        }
        ... on CloseNegotiableQuoteOperationFailure {
          __typename
          quote_uid
          errors {
            __typename
            ... on ErrorInterface {
              message
            }
            ... on NoSuchEntityUidError {
              uid
            }
            ... on NegotiableQuoteInvalidStateError {
              message
            }
          }
        }
      }
    }
  }
`,lt=async e=>{var t;if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));const{quoteUids:a}=e;if(!a||a.length===0)throw new Error("Quote UIDs are required");try{const r=await p(we,{variables:{quoteUids:a}}),{errors:o}=r||{};if(o&&o.length){const i=o.map(_=>_==null?void 0:_.message).filter(Boolean).join("; ");throw new Error(i||"Failed to close negotiable quotes")}const n=(t=r==null?void 0:r.data)==null?void 0:t.closeNegotiableQuotes;if(!n)throw new Error("No close result returned");const s={resultStatus:n.result_status,operationResults:(n.operation_results||[]).map(i=>(i==null?void 0:i.__typename)==="NegotiableQuoteUidOperationSuccess"?{__typename:"NegotiableQuoteUidOperationSuccess",quoteUid:i==null?void 0:i.quote_uid}:{__typename:"CloseNegotiableQuoteOperationFailure",quoteUid:i==null?void 0:i.quote_uid,errors:((i==null?void 0:i.errors)||[]).map(g=>({__typename:g==null?void 0:g.__typename,message:g==null?void 0:g.message,uid:g==null?void 0:g.uid}))})},d=s.operationResults.filter(i=>i.__typename==="CloseNegotiableQuoteOperationFailure").map(i=>i);if(d.length>0){const i=d.map(_=>_.errors&&_.errors.length>0?_.errors.map(l=>l.message||`Failed to close quote ${_.quoteUid}`).join(", "):`Failed to close quote ${_.quoteUid}`).join("; ");throw new Error(i)}const u=s.operationResults.filter(i=>i.__typename==="NegotiableQuoteUidOperationSuccess").map(i=>i.quoteUid);return u.length>0&&m.emit("quote-management/negotiable-quote-closed",{closedQuoteUids:u,resultStatus:s.resultStatus}),s}catch(r){return m.emit("quote-management/negotiable-quote-close-error",{error:r instanceof Error?r:new Error(String(r)),attemptedQuoteUids:a}),Promise.reject(r)}},T=`
  fragment NegotiableQuoteTemplateFragment on NegotiableQuoteTemplate {
    uid
    template_id
    name
    created_at
    updated_at
    status
    sales_rep_name
    expiration_date
    buyer {
      firstname
      lastname
    }
    comments {
      uid
      created_at
      author {
        firstname
        lastname
      }
      text
      attachments {
        name
        url
      }
    }
    items {
      __typename
      uid
      product {
        name
        sku
        uid
        stock_status
        quantity
        thumbnail {
          label
          url
        }
        price_range {
          minimum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
            discount {
              percent_off
              amount_off
            }
          }
          maximum_price {
            regular_price {
              value
              currency
            }
            final_price {
              value
              currency
            }
            discount {
              percent_off
              amount_off
            }
          }
        }
        price_tiers {
          quantity
          final_price {
            value
          }
          discount {
            amount_off
            percent_off
          }
        }
      }
      prices {
        price {
          currency
          value
        }
        price_including_tax {
          value
          currency
        }
        original_item_price {
          currency
          value
        }
        original_row_total {
          currency
          value
        }
        row_total {
          currency
          value
        }
        row_total_including_tax {
          value
          currency
        }
        catalog_discount {
          amount_off
          percent_off
        }
        row_catalog_discount {
          amount_off
          percent_off
        }
        discounts {
          label
          value
          amount {
            currency
            value
          }
        }
      }
      quantity
      is_available
      note_from_buyer {
        created_at
        creator_id
        creator_type
        negotiable_quote_item_uid
        note
        note_uid
        __typename
      }
      note_from_seller {
        created_at
        creator_id
        creator_type
        negotiable_quote_item_uid
        note
        note_uid
        __typename
      }
      ... on SimpleCartItem {
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
      ... on ConfigurableCartItem {
        configurable_options {
          option_label
          value_label
        }
        configured_variant {
          uid
          sku
          stock_status
          thumbnail {
            label
            url
          }
          price_range {
            minimum_price {
              regular_price {
                value
                currency
              }
              final_price {
                value
                currency
              }
              discount {
                percent_off
                amount_off
              }
            }
            maximum_price {
              regular_price {
                value
                currency
              }
              final_price {
                value
                currency
              }
              discount {
                percent_off
                amount_off
              }
            }
          }
          price_tiers {
            quantity
            final_price {
              value
            }
            discount {
              amount_off
              percent_off
            }
          }
        }
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
      ... on BundleCartItem {
        bundle_options {
          label
          values {
            label
            quantity
            original_price {
              currency
              value
            }
            priceV2 {
              currency
              value
            }
          }
        }
      }
      ... on DownloadableCartItem {
        links {
          sort_order
          title
        }
        customizable_options {
          type
          label
          values {
            label
            value
          }
        }
      }
    }
    history {
      uid
      created_at
      author {
        firstname
        lastname
      }
      change_type
      changes {
        comment_added {
          comment
        }
        custom_changes {
          new_value
          old_value
          title
        }
        statuses {
          changes {
            new_status
            old_status
          }
        }
        expiration {
          new_expiration
          old_expiration
        }
        total {
          new_price {
            currency
            value
          }
          old_price {
            currency
            value
          }
        }
      }
    }
    prices {
      subtotal_excluding_tax {
        currency
        value
      }
      subtotal_including_tax {
        currency
        value
      }
      subtotal_with_discount_excluding_tax {
        currency
        value
      }
      applied_taxes {
        amount {
          currency
          value
        }
        label
      }
      grand_total {
        currency
        value
      }
    }
    shipping_addresses {
      uid
      customer_address_uid
      company_address_id
      firstname
      lastname
      company
      street
      city
      region {
        code
        label
        region_id
      }
      postcode
      country {
        code
        label
      }
      telephone
    }
    reference_document_links {
      link_id
      document_name
      document_identifier
      reference_document_url
    }
  }
`,Ne=`
  query QUOTE_TEMPLATE_DATA_QUERY($templateId: ID!) {
    negotiableQuoteTemplate(templateId: $templateId) {
      ...NegotiableQuoteTemplateFragment
    }
  }

  ${T}
`,ve=async e=>{var a;if(!c.authenticated)throw new Error("Unauthorized");if(!e)throw new Error("Template ID is required");try{const t=await p(Ne,{variables:{templateId:e}});if(!((a=t==null?void 0:t.data)!=null&&a.negotiableQuoteTemplate))throw new Error("Quote template not found");const r=f(t.data.negotiableQuoteTemplate);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Qe=`
  mutation CREATE_QUOTE_TEMPLATE_MUTATION($cartId: ID!) {
    requestNegotiableQuoteTemplateFromQuote(input: { cart_id: $cartId }) {
      ...NegotiableQuoteTemplateFragment
    }
  }

  ${T}
`,dt=async e=>{var a;if(!c.authenticated)throw new Error("Unauthorized");if(!e)throw new Error("Cart ID is required");try{const t=await p(Qe,{variables:{cartId:e}});if(!((a=t==null?void 0:t.data)!=null&&a.requestNegotiableQuoteTemplateFromQuote))throw new Error("Failed to create quote template");const r=f(t.data.requestNegotiableQuoteTemplateFromQuote);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Ue=`
  query QUOTE_TEMPLATES_QUERY(
    $filter: NegotiableQuoteTemplateFilterInput
    $pageSize: Int
    $currentPage: Int
    $sort: NegotiableQuoteTemplateSortInput
  ) {
    negotiableQuoteTemplates(
      filter: $filter
      pageSize: $pageSize
      currentPage: $currentPage
      sort: $sort
    ) {
      items {
        uid
        template_id
        name
        created_at
        updated_at
        last_ordered_at
        status
        state
        min_negotiated_grand_total
        last_shared_at
        expiration_date
        orders_placed
        prices {
          grand_total {
            currency
            value
          }
        }
      }
      page_info {
        current_page
        page_size
        total_pages
      }
      total_count
      sort_fields {
        default
        options {
          label
          value
        }
      }
    }
  }
`;var qe=(e=>(e.ACTIVE="ACTIVE",e.IN_REVIEW="IN_REVIEW",e.INACTIVE="INACTIVE",e))(qe||{}),De=(e=>(e.NAME="NAME",e.CREATED_AT="CREATED_AT",e.UPDATED_AT="UPDATED_AT",e))(De||{}),Oe=(e=>(e.ASC="ASC",e.DESC="DESC",e))(Oe||{});const _t=async(e={})=>{var a;if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Ue,{variables:{filter:e.filter||null,pageSize:e.pageSize||20,currentPage:e.currentPage||1,sort:e.sort||null}});if(!((a=t==null?void 0:t.data)!=null&&a.negotiableQuoteTemplates))throw new Error("No quote templates data received");const r=ie(t.data.negotiableQuoteTemplates);if(!r)throw new Error("Failed to transform quote templates data");return m.emit("quote-management/quote-templates-data",{quoteTemplates:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Pe=`
  mutation SEND_QUOTE_TEMPLATE_FOR_REVIEW_MUTATION(
    $templateId: ID!
    $comment: String
    $name: String
    $referenceDocumentLinks: [NegotiableQuoteTemplateReferenceDocumentLinkInput]
    $attachments: [NegotiableQuoteCommentAttachmentInput]
  ) {
    submitNegotiableQuoteTemplateForReview(
      input: {
        template_id: $templateId
        name: $name
        comment: $comment
        reference_document_links: $referenceDocumentLinks
        attachments: $attachments
      }
    ) {
      ...NegotiableQuoteTemplateFragment
    }
  }
  ${T}
`,mt=async e=>{var a,t,r;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const o=(a=e.referenceDocumentLinks)==null?void 0:a.map(u=>({link_id:u.uid,document_name:u.name,document_identifier:u.identifier,reference_document_url:u.url})),n=(t=e.attachments)!=null&&t.length?e.attachments.map(u=>({key:u.key})):void 0,s=await p(Pe,{variables:{templateId:e.templateId,name:e.name,comment:e.comment||void 0,referenceDocumentLinks:o,attachments:n}});if(!((r=s==null?void 0:s.data)!=null&&r.submitNegotiableQuoteTemplateForReview))throw new Error("No quote template data received");const d=f(s.data.submitNegotiableQuoteTemplateForReview);if(!d)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:d,permissions:c.permissions}),d}catch(o){return Promise.reject(o)}},Le=`
  mutation SET_QUOTE_TEMPLATE_EXPIRATION_DATE_MUTATION(
    $templateId: ID!
    $expirationDate: String!
  ) {
    setQuoteTemplateExpirationDate(
      input: { template_id: $templateId, expiration_date: $expirationDate }
    ) {
      ...NegotiableQuoteTemplateFragment
    }
  }
  ${T}
`,pt=async e=>{var a;if(!c.authenticated)throw new Error("Unauthorized");if(!e.templateId)throw new Error("Template ID is required");if(!e.expirationDate)throw new Error("Expiration date is required");try{const t=await p(Le,{variables:{templateId:e.templateId,expirationDate:e.expirationDate}});if(!((a=t==null?void 0:t.data)!=null&&a.setQuoteTemplateExpirationDate))throw new Error("Failed to set expiration date");const r=f(t.data.setQuoteTemplateExpirationDate);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Me=`
  mutation ACCEPT_QUOTE_TEMPLATE_MUTATION($templateId: ID!) {
    acceptNegotiableQuoteTemplate(input: { template_id: $templateId }) {
      ...NegotiableQuoteTemplateFragment
    }
  }

  ${T}
`,gt=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Me,{variables:{templateId:e.templateId}});if(!((a=t==null?void 0:t.data)!=null&&a.acceptNegotiableQuoteTemplate))throw new Error("No quote template data received");const r=f(t.data.acceptNegotiableQuoteTemplate);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Se=`
  mutation CANCEL_QUOTE_TEMPLATE_MUTATION($templateId: ID!, $comment: String) {
    cancelNegotiableQuoteTemplate(
      input: { template_id: $templateId, cancellation_comment: $comment }
    ) {
      ...NegotiableQuoteTemplateFragment
    }
  }
  ${T}
`,Et=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Se,{variables:{templateId:e.templateId,comment:e.comment}});if(!((a=t==null?void 0:t.data)!=null&&a.cancelNegotiableQuoteTemplate))throw new Error("No quote template data received");const r=f(t.data.cancelNegotiableQuoteTemplate);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},xe=`
  mutation DELETE_QUOTE_TEMPLATE_MUTATION($templateId: ID!) {
    deleteNegotiableQuoteTemplate(input: { template_id: $templateId })
  }
`,ft=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(xe,{variables:{templateId:e.templateId}});if(t!=null&&t.errors&&t.errors.length>0){const o=t.errors.map(n=>n==null?void 0:n.message).filter(Boolean).join("; ");throw new Error(o||"Failed to delete quote template")}if(!((a=t==null?void 0:t.data)==null?void 0:a.deleteNegotiableQuoteTemplate))throw new Error("Failed to delete quote template");return m.emit("quote-management/quote-template-deleted",{templateId:e.templateId}),{templateId:e.templateId}}catch(t){return Promise.reject(t)}},Fe=`
  mutation OPEN_QUOTE_TEMPLATE_MUTATION($templateId: ID!) {
    openNegotiableQuoteTemplate(input: { template_id: $templateId }) {
      ...NegotiableQuoteTemplateFragment
    }
  }

  ${T}
`,Tt=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Fe,{variables:{templateId:e.templateId}});if(!((a=t==null?void 0:t.data)!=null&&a.openNegotiableQuoteTemplate))throw new Error("No quote template data received");const r=f(t.data.openNegotiableQuoteTemplate);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},$e=`
  mutation SET_NEGOTIABLE_QUOTE_TEMPLATE_SHIPPING_ADDRESS_MUTATION(
    $templateId: ID!
    $shippingAddress: NegotiableQuoteTemplateShippingAddressInput!
  ) {
    setNegotiableQuoteTemplateShippingAddress(
      input: { template_id: $templateId, shipping_address: $shippingAddress }
    ) {
      ...NegotiableQuoteTemplateFragment
    }
  }

  ${T}
`,It=async e=>{var t;if(!e.templateId)throw new Error("Template ID is required");if(!e.shippingAddress)throw new Error("Shipping address is required");if(!c.authenticated)throw new Error("Unauthorized");const a=[!!e.shippingAddress.address,e.shippingAddress.customerAddressUid!=null,e.shippingAddress.companyAddressId!=null].filter(Boolean).length;if(a===0)throw new Error("One of address, customerAddressUid or companyAddressId must be provided");if(a>1)throw new Error("Provide only one of address, customerAddressUid or companyAddressId");try{const r=await p($e,{variables:{templateId:e.templateId,shippingAddress:{address:e.shippingAddress.address?{city:e.shippingAddress.address.city,company:e.shippingAddress.address.company,country_code:e.shippingAddress.address.countryCode,fax:e.shippingAddress.address.fax,firstname:e.shippingAddress.address.firstname,lastname:e.shippingAddress.address.lastname,middlename:e.shippingAddress.address.middlename,postcode:e.shippingAddress.address.postcode,prefix:e.shippingAddress.address.prefix,region:e.shippingAddress.address.region,region_id:e.shippingAddress.address.regionId,save_in_address_book:e.shippingAddress.address.saveInAddressBook,street:e.shippingAddress.address.street,suffix:e.shippingAddress.address.suffix,telephone:e.shippingAddress.address.telephone,vat_id:e.shippingAddress.address.vatId}:void 0,customer_address_uid:e.shippingAddress.customerAddressUid,company_address_id:e.shippingAddress.companyAddressId,customer_notes:e.shippingAddress.customerNotes}}});if(!((t=r==null?void 0:r.data)!=null&&t.setNegotiableQuoteTemplateShippingAddress))throw new Error("No quote template data received");const o=f(r.data.setNegotiableQuoteTemplateShippingAddress);if(!o)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:o,permissions:c.permissions}),o}catch(r){return Promise.reject(r)}},Ce=`
  mutation UPDATE_NEGOTIABLE_QUOTE_TEMPLATE_QUANTITIES_MUTATION(
    $input: UpdateNegotiableQuoteTemplateQuantitiesInput!
  ) {
    updateNegotiableQuoteTemplateQuantities(input: $input) {
      quote_template {
        ...NegotiableQuoteTemplateFragment
      }
    }
  }
  ${T}
`,ht=async e=>{var a,t;if(!e.templateId)throw new Error("Template ID is required");if(!e.items||e.items.length===0)throw new Error("Items array is required and must not be empty");if(!c.authenticated)throw new Error("Unauthorized");try{const r=await p(Ce,{variables:{input:{template_id:e.templateId,items:e.items.map(n=>({item_id:n.itemId,quantity:n.quantity,min_qty:n.minQty,max_qty:n.maxQty}))}}});if(!((t=(a=r==null?void 0:r.data)==null?void 0:a.updateNegotiableQuoteTemplateQuantities)!=null&&t.quote_template))throw new Error("No quote template data received");const o=f(r.data.updateNegotiableQuoteTemplateQuantities.quote_template);if(!o)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:o,permissions:c.permissions}),o}catch(r){return Promise.reject(r)}},Re=`
  mutation REMOVE_NEGOTIABLE_QUOTE_TEMPLATE_ITEMS_MUTATION(
    $input: RemoveNegotiableQuoteTemplateItemsInput!
  ) {
    removeNegotiableQuoteTemplateItems(input: $input) {
      ...NegotiableQuoteTemplateFragment
    }
  }
  ${T}
`,yt=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!e.itemUids||e.itemUids.length===0)throw new Error("Item UIDs array is required and must not be empty");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Re,{variables:{input:{template_id:e.templateId,item_uids:e.itemUids}}});if(!((a=t==null?void 0:t.data)!=null&&a.removeNegotiableQuoteTemplateItems))throw new Error("No quote template data received");const r=f(t.data.removeNegotiableQuoteTemplateItems);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},Ge=`
  mutation SET_QUOTE_TEMPLATE_LINE_ITEM_NOTE_MUTATION(
    $input: QuoteTemplateLineItemNoteInput!
  ) {
    setQuoteTemplateLineItemNote(input: $input) {
      ...NegotiableQuoteTemplateFragment
    }
  }
  ${T}
`,At=async e=>{var a;if(!e.templateId)throw new Error("Template ID is required");if(!e.itemId)throw new Error("Item ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const t=await p(Ge,{variables:{input:{templateId:e.templateId,item_uid:e.itemId,note:e.note}}});if(!((a=t==null?void 0:t.data)!=null&&a.setQuoteTemplateLineItemNote))throw new Error("No quote template data received");const r=f(t.data.setQuoteTemplateLineItemNote);if(!r)throw new Error("Failed to transform quote template data");return m.emit("quote-management/quote-template-data",{quoteTemplate:r,permissions:c.permissions}),r}catch(t){return Promise.reject(t)}},ze=`
  mutation GENERATE_NEGOTIABLE_QUOTE_FROM_TEMPLATE_MUTATION(
    $input: GenerateNegotiableQuoteFromTemplateInput!
  ) {
    generateNegotiableQuoteFromTemplate(input: $input) {
      negotiable_quote_uid
    }
  }
`,bt=async e=>{var a,t;if(!e.templateId)throw new Error("Template ID is required");if(!c.authenticated)throw new Error("Unauthorized");try{const r=await p(ze,{variables:{input:{template_id:e.templateId}}});if(!((t=(a=r==null?void 0:r.data)==null?void 0:a.generateNegotiableQuoteFromTemplate)!=null&&t.negotiable_quote_uid))throw new Error("No quote UID received");const o=r.data.generateNegotiableQuoteFromTemplate.negotiable_quote_uid;return m.emit("quote-management/quote-template-generated",{quoteId:o}),{quoteId:o}}catch(r){return Promise.reject(r)}},ke=`
  mutation renameNegotiableQuote($input: RenameNegotiableQuoteInput!) {
    renameNegotiableQuote(input: $input) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,wt=async e=>{const{quoteUid:a,quoteName:t,quoteComment:r}=e;if(!a)throw new Error("Quote UID is required");if(!t)throw new Error("Quote name is required");return p(ke,{variables:{input:{quote_uid:a,quote_name:t,quote_comment:r||""}}}).then(n=>{var u,i;const{errors:s}=n;if(s){const _=s.map(l=>l.message).join("; ");throw new Error(`Failed to rename quote: ${_}`)}const d=y((i=(u=n.data)==null?void 0:u.renameNegotiableQuote)==null?void 0:i.quote);if(!d)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/quote-renamed",{quote:d,input:{quoteUid:a,quoteName:t,quoteComment:r}}),d})},Be=`
  mutation DUPLICATE_NEGOTIABLE_QUOTE_MUTATION($quoteUid: ID!, $duplicatedQuoteUid: ID!) {
    duplicateNegotiableQuote(input: { quote_uid: $quoteUid, duplicated_quote_uid: $duplicatedQuoteUid }) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,Nt=async e=>{if(!c.authenticated)throw new Error("Unauthorized");const{quoteUid:a,duplicatedQuoteUid:t,hasOutOfStockItems:r}=e;if(!a||!a.trim())throw new Error("Quote UID is required");if(!t||!t.trim())throw new Error("Duplicated Quote UID is required");return p(Be,{variables:{quoteUid:a,duplicatedQuoteUid:t}}).then(o=>{var d,u;const{errors:n}=o;if(n){const i=n.map(_=>_.message).join("; ");throw new Error(`Failed to duplicate quote: ${i}`)}const s=y((u=(d=o.data)==null?void 0:d.duplicateNegotiableQuote)==null?void 0:u.quote);if(!s)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/quote-duplicated",{quote:s,input:{quoteUid:a,duplicatedQuoteUid:t},hasOutOfStockItems:r}),s})},je=`
  mutation UPDATE_NEGOTIABLE_QUOTE_QUANTITIES_MUTATION(
    $quoteUid: ID!
    $items: [NegotiableQuoteItemQuantityInput!]!
  ) {
    updateNegotiableQuoteQuantities(
      input: {
        quote_uid: $quoteUid
        items: $items
      }
    ) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,vt=async e=>{if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));const{quoteUid:a,items:t}=e;if(!a)throw new Error("Quote UID is required");if(!t||!Array.isArray(t)||t.length===0)throw new Error("Items array is required and must not be empty");for(const o of t){if(!o.quoteItemUid)throw new Error("Each item must have a quoteItemUid");if(typeof o.quantity!="number"||o.quantity<=0)throw new Error(`Invalid quantity for item ${o.quoteItemUid}: quantity must be a positive number`);if(!Number.isInteger(o.quantity))throw new Error(`Invalid quantity for item ${o.quoteItemUid}: quantity must be an integer`)}const r=t.map(o=>({quote_item_uid:o.quoteItemUid,quantity:o.quantity}));return p(je,{variables:{quoteUid:a,items:r}}).then(o=>{var d,u;const{errors:n}=o;if(n){const i=n.map(_=>_.message).join("; ");throw new Error(`Failed to update quote quantities: ${i}`)}const s=y((u=(d=o.data)==null?void 0:d.updateNegotiableQuoteQuantities)==null?void 0:u.quote);if(!s)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/quantities-updated",{quote:s,input:{quoteUid:a,items:t}}),s})},Ve=`
  mutation REMOVE_NEGOTIABLE_QUOTE_ITEMS_MUTATION(
    $quoteUid: ID!
    $quoteItemUids: [ID!]!
  ) {
    removeNegotiableQuoteItems(
      input: {
        quote_uid: $quoteUid
        quote_item_uids: $quoteItemUids
      }
    ) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,Qt=async e=>{var d;if(!c.authenticated)return Promise.reject(new Error("Unauthorized"));const{quoteUid:a,quoteItemUids:t}=e;if(!a)throw new Error("Quote UID is required");if(!Array.isArray(t)||t.length===0)throw new Error("At least one quote item UID is required");const r=await p(Ve,{variables:{quoteUid:a,quoteItemUids:t}}),{errors:o,data:n}=r;if(o!=null&&o.length){const u=o.map(i=>i.message).join("; ");throw new Error(`Failed to remove negotiable quote items: ${u}`)}const s=y((d=n==null?void 0:n.removeNegotiableQuoteItems)==null?void 0:d.quote);if(!s)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/quote-items-removed",{quote:s,removedItemUids:t,input:e}),s},Xe=`
  mutation SET_LINE_ITEM_NOTE_MUTATION($input: LineItemNoteInput!) {
    setLineItemNote(input: $input) {
      quote {
        ...NegotiableQuoteFragment
      }
    }
  }
  ${h}
`,Ut=async e=>{if(!c.authenticated)throw new Error("Unauthorized");const{quoteUid:a,itemUid:t,note:r,quantity:o}=e;if(!a)throw new Error("Quote UID is required");if(!t)throw new Error("Item UID is required");if(!r)throw new Error("Note is required");const n={quote_uid:a,quote_item_uid:t,note:r.trim()};return p(Xe,{variables:{input:n}}).then(s=>{var i,_;const{errors:d}=s;if(d){const l=d.map(g=>g.message).join("; ");throw new Error(`Failed to set line item note: ${l}`)}const u=y((_=(i=s.data)==null?void 0:i.setLineItemNote)==null?void 0:_.quote);if(!u)throw new Error("Failed to transform quote data: Invalid response structure");return m.emit("quote-management/line-item-note-set",{quote:u,input:{quoteUid:a,itemUid:t,note:r,quantity:o}}),m.emit("quote-management/quote-data",{quote:u,permissions:c.permissions}),u})};export{me as FilterMatchTypeEnum,E as N,ge as NegotiableQuoteSortableField,A as Q,I as QUOTE_PERMISSIONS,qe as QuoteTemplateFilterStatus,De as QuoteTemplateSortField,Oe as SortDirection,pe as SortEnum,gt as acceptQuoteTemplate,At as addQuoteTemplateLineItemNote,It as addQuoteTemplateShippingAddress,Et as cancelQuoteTemplate,lt as closeNegotiableQuote,Ke as config,dt as createQuoteTemplate,it as deleteQuote,ft as deleteQuoteTemplate,Nt as duplicateQuote,p as fetchGraphQl,at as g,bt as generateQuoteFromTemplate,rt as getConfig,se as getQuoteData,ve as getQuoteTemplateData,_t as getQuoteTemplates,fe as getStoreConfig,U as initialize,nt as negotiableQuotes,Tt as openQuoteTemplate,et as removeFetchGraphQlHeader,Qt as removeNegotiableQuoteItems,yt as removeQuoteTemplateItems,wt as renameNegotiableQuote,ot as requestNegotiableQuote,c as s,st as sendForReview,mt as sendQuoteTemplateForReview,Je as setEndpoint,Ze as setFetchGraphQlHeader,tt as setFetchGraphQlHeaders,Ut as setLineItemNote,pt as setQuoteTemplateExpirationDate,ut as setShippingAddress,vt as updateQuantities,ht as updateQuoteTemplateItemQuantities,ct as uploadFile};
//# sourceMappingURL=api.js.map
