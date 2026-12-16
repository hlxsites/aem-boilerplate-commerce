/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as mt}from"@dropins/tools/event-bus.js";import{Initializer as ht,merge as V}from"@dropins/tools/lib.js";import{FetchGraphQL as pt}from"@dropins/tools/fetch-graphql.js";import{COMPANY_ADDRESS_FRAGMENT as W,BASIC_CUSTOMER_INFO_FRAGMENT as Et,CUSTOMER_REVIEW_FRAGMENT as At,CUSTOMER_ORDER_FRAGMENT as St,ADDRESS_FRAGMENT as Ct,ORDER_SUMMARY_FRAGMENT as yt}from"./fragments.js";const lt=new ht({init:async t=>{const r={authHeaderConfig:{header:"Authorization",tokenPrefix:"Bearer"}};lt.config.setConfig({...r,...t})},listeners:()=>[]}),M=lt.config,{setEndpoint:je,setFetchGraphQlHeader:Je,removeFetchGraphQlHeader:Qe,setFetchGraphQlHeaders:Ze,fetchGraphQl:f,getConfig:Xe}=new pt().getMethods(),Tt=`
  query GET_ATTRIBUTES_FORM($formCode: String!) {
    attributesForm(formCode: $formCode) {
      items {
        code
        default_value
        entity_type
        frontend_class
        frontend_input
        is_required
        is_unique
        label
        options {
          is_default
          label
          value
        }
        ... on CustomerAttributeMetadata {
          multiline_count
          sort_order
          validate_rules {
            name
            value
          }
        }
      }
      errors {
        type
        message
      }
    }
  }
`,bt=`
  query GET_ATTRIBUTES_FORM_SHORT {
    attributesForm(formCode: "customer_register_address") {
      items {
        frontend_input
        label
        code
        ... on CustomerAttributeMetadata {
          multiline_count
          sort_order
        }
      }
    }
  }
`,m=t=>{throw t instanceof DOMException&&t.name==="AbortError"||mt.emit("error",{source:"auth",type:"network",error:t}),t},h=t=>{const r=t.map(e=>e.message).join(" ");throw Error(r)},Z=t=>t.replace(/_([a-z])/g,(r,e)=>e.toUpperCase()),Rt=t=>t.replace(/([A-Z])/g,r=>`_${r.toLowerCase()}`),v=(t,r,e)=>{const n=["string","boolean","number"],a=r==="camelCase"?Z:Rt;return Array.isArray(t)?t.map(i=>n.includes(typeof i)||i===null?i:typeof i=="object"?v(i,r,e):i):t!==null&&typeof t=="object"?Object.entries(t).reduce((i,[c,s])=>{const o=e&&e[c]?e[c]:a(c);return i[o]=n.includes(typeof s)||s===null?s:v(s,r,e),i},{}):t},It=t=>{const r=[];for(const e of t)if(!(e.frontend_input!=="MULTILINE"||e.multiline_count<2))for(let n=2;n<=e.multiline_count;n++){const a={...e,is_required:!1,name:`${e.code}_multiline_${n}`,code:`${e.code}_multiline_${n}`,id:`${e.code}_multiline_${n}`};r.push(a)}return r},Nt=t=>{switch(t){case"middlename":return"middleName";case"firstname":return"firstName";case"lastname":return"lastName";default:return Z(t)}},Ot=t=>{var r;return t!=null&&t.options?(r=t==null?void 0:t.options)==null?void 0:r.map(e=>({isDefault:(e==null?void 0:e.is_default)??!1,text:(e==null?void 0:e.label)??"",value:(e==null?void 0:e.value)??""})):[]},Mt=t=>{var i,c,s;const r=((c=(i=t==null?void 0:t.data)==null?void 0:i.attributesForm)==null?void 0:c.items)||[];if(!r.length)return[];const e=(s=r.filter(o=>{var u;return!((u=o.frontend_input)!=null&&u.includes("HIDDEN"))}))==null?void 0:s.map(({code:o,...u})=>{const _=o!=="country_id"?o:"country_code";return{...u,name:_,id:_,code:_}}),n=It(e);return e.concat(n).map(o=>({code:o==null?void 0:o.code,name:o==null?void 0:o.name,id:o==null?void 0:o.id,label:(o==null?void 0:o.label)??"",entityType:o==null?void 0:o.entity_type,className:(o==null?void 0:o.frontend_class)??"",defaultValue:(o==null?void 0:o.default_value)??"",fieldType:o==null?void 0:o.frontend_input,multilineCount:(o==null?void 0:o.multiline_count)??0,orderNumber:Number(o==null?void 0:o.sort_order)||0,isHidden:!1,isUnique:(o==null?void 0:o.is_unique)??!1,required:(o==null?void 0:o.is_required)??!1,validateRules:(o==null?void 0:o.validate_rules)??[],options:Ot(o),customUpperCode:Nt(o==null?void 0:o.code)})).sort((o,u)=>Number(o.orderNumber)-Number(u.orderNumber))},wt=t=>{const r={};for(const e in t){const n=t[e];!Array.isArray(n)||n.length===0||(e==="custom_attributesV2"?n.forEach(a=>{typeof a=="object"&&"value"in a&&(r[a==null?void 0:a.code]=a==null?void 0:a.value)}):n.length>1?n.forEach((a,i)=>{i===0?r[e]=a:r[`${e}_multiline_${i+1}`]=a}):r[e]=n[0])}return r},Pt=t=>({prefix:(t==null?void 0:t.prefix)??"",suffix:(t==null?void 0:t.suffix)??"",firstname:(t==null?void 0:t.firstname)??"",lastname:(t==null?void 0:t.lastname)??"",nickname:(t==null?void 0:t.nickname)??"",middlename:(t==null?void 0:t.middlename)??""}),Dt=t=>({id:(t==null?void 0:t.id)??"",vat_id:(t==null?void 0:t.vat_id)??"",postcode:(t==null?void 0:t.postcode)??"",country_code:(t==null?void 0:t.country_code)??"",uid:(t==null?void 0:t.uid)??""}),vt=t=>({company:(t==null?void 0:t.company)??"",telephone:(t==null?void 0:t.telephone)??"",fax:(t==null?void 0:t.fax)??""}),H=t=>{var n,a,i;const r=t==null?void 0:t.address_type;return v({...Pt(t),...Dt(t),...vt(t),...r?{address_type:r}:{},city:(t==null?void 0:t.city)??"",region:{region:((n=t==null?void 0:t.region)==null?void 0:n.region)??"",region_code:((a=t==null?void 0:t.region)==null?void 0:a.region_code)??"",region_id:((i=t==null?void 0:t.region)==null?void 0:i.region_id)??""},default_shipping:(t==null?void 0:t.default_shipping)||!1,default_billing:(t==null?void 0:t.default_billing)||!1,...wt(t)},"camelCase",{})},kt=t=>{var n,a;const r=((a=(n=t==null?void 0:t.data)==null?void 0:n.customer)==null?void 0:a.addresses)||[];return r.length?r.map(H).sort((i,c)=>(Number(c.defaultBilling)||Number(c.defaultShipping))-(Number(i.defaultBilling)||Number(i.defaultShipping))):[]},Gt=t=>{var n,a,i,c,s,o,u,_,p,g,E,T,S,b,C,A,R,k,G,B,U,$,x,F,L,w,z;const r=(i=(a=(n=t==null?void 0:t.data)==null?void 0:n.customer)==null?void 0:a.custom_attributes)==null?void 0:i.filter(N=>N).reduce((N,I)=>{var l;const q=Z(I.code);return(l=I.selected_options)!=null&&l.length?N[q]=I.selected_options[0].value??"":N[q]=I.value??"",N},{}),e={email:((s=(c=t==null?void 0:t.data)==null?void 0:c.customer)==null?void 0:s.email)||"",firstName:((u=(o=t==null?void 0:t.data)==null?void 0:o.customer)==null?void 0:u.firstname)||"",lastName:((p=(_=t==null?void 0:t.data)==null?void 0:_.customer)==null?void 0:p.lastname)||"",middleName:((E=(g=t==null?void 0:t.data)==null?void 0:g.customer)==null?void 0:E.middlename)||"",gender:((S=(T=t==null?void 0:t.data)==null?void 0:T.customer)==null?void 0:S.gender)||"1",dateOfBirth:((C=(b=t==null?void 0:t.data)==null?void 0:b.customer)==null?void 0:C.date_of_birth)||"",prefix:((R=(A=t==null?void 0:t.data)==null?void 0:A.customer)==null?void 0:R.prefix)||"",suffix:((G=(k=t==null?void 0:t.data)==null?void 0:k.customer)==null?void 0:G.suffix)||"",createdAt:((U=(B=t==null?void 0:t.data)==null?void 0:B.customer)==null?void 0:U.created_at)||"",allowRemoteShoppingAssistance:(x=($=t==null?void 0:t.data)==null?void 0:$.customer)==null?void 0:x.allow_remote_shopping_assistance,...r};return V(e,(z=(w=(L=(F=M==null?void 0:M.getConfig())==null?void 0:F.models)==null?void 0:L.CustomerDataModelShort)==null?void 0:w.transformer)==null?void 0:z.call(w,t.data))},dt=(t,r="en-US",e={})=>{const n={day:"2-digit",month:"2-digit",year:"numeric"},a=/^\d{4}-\d{2}-\d{2}$/.test(t.trim()),i={...n,...a?{timeZone:"UTC"}:{},...e},c=new Date(t.trim());return isNaN(c.getTime())?"Invalid Date":new Intl.DateTimeFormat(r,i).format(c)},Bt=t=>{const r=t.slice(0,10),e=new Date(`${r}T00:00:00Z`);return!/^\d{4}-\d{2}-\d{2}$/.test(r)||!Number.isFinite(e.getTime())||e.toISOString().slice(0,10)!==r?null:dt(r,void 0,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},P=t=>typeof t=="object"&&t!==null&&!Array.isArray(t);function Ut(t){var i,c,s;if(!P(t)||!Array.isArray(t.items)||!P(t.page_info))throw new Error("Invalid customer reviews response.");const{current_page:r,page_size:e,total_pages:n}=t.page_info;if(typeof r!="number"||!Number.isSafeInteger(r)||r<1||typeof e!="number"||!Number.isSafeInteger(e)||e<1||typeof n!="number"||!Number.isSafeInteger(n)||n<0||t.items.length>e||t.items.length>0&&r>n)throw new Error("Invalid customer reviews page information.");const a=t.items.map(o=>{var T,S,b;if(!P(o)||typeof o.nickname!="string"||typeof o.summary!="string"||typeof o.text!="string"||typeof o.created_at!="string"||typeof o.average_rating!="number"||!Number.isFinite(o.average_rating)||o.average_rating<0||o.average_rating>100)throw new Error("Invalid customer review.");let u=null;if(o.product!==null&&o.product!==void 0)if(!P(o.product)||typeof o.product.sku!="string"||!o.product.sku.trim()||typeof o.product.name!="string"||!o.product.name.trim())console.warn("[Account Reviews] Invalid review product.");else{let C=null;if(o.product.thumbnail!==null&&o.product.thumbnail!==void 0){const A=o.product.thumbnail;if(!P(A)||typeof A.url!="string")console.warn("[Account Reviews] Invalid product thumbnail.");else try{const R=new URL(A.url);if(!["https:","http:"].includes(R.protocol))throw new TypeError("Expected an HTTP product thumbnail.");C={url:R.href,label:typeof A.label=="string"&&A.label.trim()?A.label:o.product.name}}catch(R){if(!(R instanceof TypeError))throw R;console.warn("[Account Reviews] Invalid product thumbnail.",R)}}u={sku:o.product.sku,name:o.product.name,urlKey:typeof o.product.url_key=="string"&&o.product.url_key.trim()?o.product.url_key:null,thumbnail:C}}const _=[];Array.isArray(o.ratings_breakdown)?o.ratings_breakdown.forEach(C=>{if(!P(C)||typeof C.name!="string"||typeof C.value!="string"||!C.value.trim()){console.warn("[Account Reviews] Invalid rating criterion.");return}const A=Number(C.value);if(!Number.isFinite(A)||A<1||A>5){console.warn("[Account Reviews] Invalid rating criterion score.");return}_.push({name:C.name,value:A})}):console.warn("[Account Reviews] Missing rating criteria.");const p={nickname:o.nickname,summary:o.summary,text:o.text,createdAt:o.created_at,createdDate:null,rating:o.average_rating===0&&!_.length?null:o.average_rating/20,ratingsBreakdown:_,product:u},g=(b=(S=(T=M.getConfig().models)==null?void 0:T.CustomerReviewModel)==null?void 0:S.transformer)==null?void 0:b.call(S,o),E=V(p,g);return(g==null?void 0:g.createdDate)===void 0&&(E.createdDate=Bt(E.createdAt)),E});return V({items:a,pageInfo:{currentPage:r,pageSize:e,totalPages:n}},(s=(c=(i=M.getConfig().models)==null?void 0:i.CustomerReviewsModel)==null?void 0:c.transformer)==null?void 0:s.call(c,t))}const $t=t=>{var c,s;if(!((s=(c=t==null?void 0:t.data)==null?void 0:c.countries)!=null&&s.length))return{availableCountries:[],countriesWithRequiredRegion:[],optionalZipCountries:[]};const{countries:r,storeConfig:e}=t.data,n=e==null?void 0:e.countries_with_required_region.split(","),a=e==null?void 0:e.optional_zip_countries.split(",");return{availableCountries:r.filter(({two_letter_abbreviation:o,full_name_locale:u})=>!!(o&&u)).map(o=>{const{two_letter_abbreviation:u,full_name_locale:_,available_regions:p}=o,g=Array.isArray(p)&&p.length>0;return{value:u,text:_,availableRegions:g?p:void 0}}).sort((o,u)=>o.text.localeCompare(u.text)),countriesWithRequiredRegion:n,optionalZipCountries:a}},xt=t=>{var n,a;const r=(a=(n=t==null?void 0:t.data)==null?void 0:n.country)==null?void 0:a.available_regions;return r?r.filter(i=>{if(!i)return!1;const{id:c,code:s,name:o}=i;return!!(c&&s&&o)}).map(i=>{const{id:c}=i;return{id:c,text:i.name,value:`${i.code},${i.id}`}}):[]},Ft=(t,r="en-US",e={})=>{const a={...{hour:"2-digit",minute:"2-digit"},...e},i=new Date(t);return isNaN(i.getTime())?"Invalid Time":new Intl.DateTimeFormat(r,a).format(i)},O={value:0,currency:"USD"},Lt=t=>{var r,e,n,a,i,c,s,o,u,_;return{subtotal:((r=t==null?void 0:t.total)==null?void 0:r.subtotal)??O,grandTotal:((e=t==null?void 0:t.total)==null?void 0:e.grand_total)??O,grandTotalExclTax:((n=t==null?void 0:t.total)==null?void 0:n.grand_total_excl_tax)??O,totalGiftcard:((a=t==null?void 0:t.total)==null?void 0:a.total_giftcard)??O,subtotalExclTax:((i=t==null?void 0:t.total)==null?void 0:i.subtotal_excl_tax)??O,subtotalInclTax:((c=t==null?void 0:t.total)==null?void 0:c.subtotal_incl_tax)??O,taxes:((s=t==null?void 0:t.total)==null?void 0:s.taxes)??[],totalTax:((o=t==null?void 0:t.total)==null?void 0:o.total_tax)??O,totalShipping:((u=t==null?void 0:t.total)==null?void 0:u.total_shipping)??O,discounts:((_=t==null?void 0:t.total)==null?void 0:_.discounts)??[]}},zt=t=>{var a,i,c,s,o,u,_,p,g,E,T,S,b,C,A,R,k,G,B,U,$,x,F,L,w,z,N,I,q;if(!((i=(a=t.data)==null?void 0:a.customer)!=null&&i.orders))return null;const r=((s=(c=t==null?void 0:t.data)==null?void 0:c.customer)==null?void 0:s.returns)??[],n={items:(((_=(u=(o=t==null?void 0:t.data)==null?void 0:o.customer)==null?void 0:u.orders)==null?void 0:_.items)??[]).map(l=>{var tt;return{adminAssistedOrder:(l==null?void 0:l.admin_assisted_order)??null,items:l==null?void 0:l.items.map(d=>{var et,rt,nt;return{status:(d==null?void 0:d.status)??"",productName:(d==null?void 0:d.product_name)??"",id:d==null?void 0:d.id,quantityOrdered:(d==null?void 0:d.quantity_ordered)??0,quantityShipped:(d==null?void 0:d.quantity_shipped)??0,quantityInvoiced:(d==null?void 0:d.quantity_invoiced)??0,sku:(d==null?void 0:d.product_sku)??"",urlKey:(d==null?void 0:d.product_url_key)??"",topLevelSku:((et=d==null?void 0:d.product)==null?void 0:et.sku)??"",product:{smallImage:{url:((nt=(rt=d==null?void 0:d.product)==null?void 0:rt.small_image)==null?void 0:nt.url)??""}}}}),token:l==null?void 0:l.token,email:l==null?void 0:l.email,shippingMethod:l==null?void 0:l.shipping_method,paymentMethods:(l==null?void 0:l.payment_methods)??[],shipments:(l==null?void 0:l.shipments)??[],id:l==null?void 0:l.id,carrier:l==null?void 0:l.carrier,status:l==null?void 0:l.status,number:l==null?void 0:l.number,returns:(tt=r==null?void 0:r.items)==null?void 0:tt.filter(d=>d.order.id===l.id),orderDate:dt(l.order_date),orderTime:Ft(l.order_date),shippingAddress:H(l.shipping_address),billingAddress:H(l.billing_address),total:Lt(l)}}),pageInfo:{pageSize:((T=(E=(g=(p=t==null?void 0:t.data)==null?void 0:p.customer)==null?void 0:g.orders)==null?void 0:E.page_info)==null?void 0:T.page_size)??10,totalPages:((A=(C=(b=(S=t==null?void 0:t.data)==null?void 0:S.customer)==null?void 0:b.orders)==null?void 0:C.page_info)==null?void 0:A.total_pages)??1,currentPage:((B=(G=(k=(R=t==null?void 0:t.data)==null?void 0:R.customer)==null?void 0:k.orders)==null?void 0:G.page_info)==null?void 0:B.current_page)??1},totalCount:((x=($=(U=t==null?void 0:t.data)==null?void 0:U.customer)==null?void 0:$.orders)==null?void 0:x.total_count)??0,dateOfFirstOrder:((w=(L=(F=t==null?void 0:t.data)==null?void 0:F.customer)==null?void 0:L.orders)==null?void 0:w.date_of_first_order)??""};return V(n,(q=(I=(N=(z=M==null?void 0:M.getConfig())==null?void 0:z.models)==null?void 0:N.OrderHistoryModel)==null?void 0:I.transformer)==null?void 0:q.call(I,t.data))},qt=t=>{var e,n,a,i,c,s,o,u,_,p,g,E,T,S,b;const{product_reviews_enabled:r=!1}=((e=t==null?void 0:t.data)==null?void 0:e.storeConfig)??{};if(![!0,!1,1,0,"1","0"].includes(r))throw new Error("Invalid product reviews store configuration.");return{baseMediaUrl:(a=(n=t==null?void 0:t.data)==null?void 0:n.storeConfig)==null?void 0:a.base_media_url,minLength:+((c=(i=t==null?void 0:t.data)==null?void 0:i.storeConfig)==null?void 0:c.minimum_password_length)||3,requiredCharacterClasses:+((o=(s=t==null?void 0:t.data)==null?void 0:s.storeConfig)==null?void 0:o.required_character_classes_number)||0,storeCode:((_=(u=t==null?void 0:t.data)==null?void 0:u.storeConfig)==null?void 0:_.store_code)??"",productReviewsEnabled:[!0,1,"1"].includes(r),shoppingAssistanceEnabled:((g=(p=t==null?void 0:t.data)==null?void 0:p.storeConfig)==null?void 0:g.shopping_assistance_enabled)??!1,shoppingAssistanceCheckboxTitle:((T=(E=t==null?void 0:t.data)==null?void 0:E.storeConfig)==null?void 0:T.shopping_assistance_checkbox_title)||"",shoppingAssistanceCheckboxTooltip:((b=(S=t==null?void 0:t.data)==null?void 0:S.storeConfig)==null?void 0:b.shopping_assistance_checkbox_tooltip)||""}},tr=t=>({firstName:t.firstName,lastName:t.lastName,emailAddress:(t==null?void 0:t.email)||"",accountId:(t==null?void 0:t.email)||""}),Yt={VI:"Visa",MC:"Mastercard",MD:"Maestro",AE:"American Express",DI:"Discover",DN:"Diners",JCB:"JCB",UN:"UnionPay",VISA:"Visa",MASTERCARD:"Mastercard",MAESTRO:"Maestro",AMEX:"American Express",AMERICAN_EXPRESS:"American Express",DISCOVER:"Discover",DINERS:"Diners",DINERS_CLUB:"Diners",UNIONPAY:"UnionPay"};function Vt(t){try{return JSON.parse(t)}catch{return null}}function _t(t){return t.trim().toUpperCase().replaceAll(/\s+/g,"_")}function ot(t){return!(t!=null&&t.trim())||_t(t)==="UNKNOWN"}function at(t){if(t!=null&&t.trim())return Yt[_t(t)]}function Ht(t){return t.replaceAll("_"," ").toLowerCase().split(/\s+/).filter(Boolean).map(r=>r.charAt(0).toUpperCase()+r.slice(1)).join(" ")}function Kt(t,r){var a,i;const e=(a=t==null?void 0:t.brand)==null?void 0:a.trim(),n=(i=t==null?void 0:t.type)==null?void 0:i.trim();if(!ot(e)){const c=at(e);return c||Ht(e)}if(!ot(n)){const c=at(n);return c||n}return r.payment_method_code}function Wt(t){if(!t)return!1;const r=/^(\d{1,2})\/(\d{4})$/.exec(t.trim());if(!r)return!1;const e=Number.parseInt(r[1],10),n=Number.parseInt(r[2],10);if(e<1||e>12)return!1;const a=new Date(n,e,0,23,59,59,999);return Date.now()>a.getTime()}function jt(t,r){return r.some(e=>t.payment_method_code===e||t.payment_method_code.startsWith(`${e}_`))}function Jt(t,r){var n;const e=a=>{if(!a)return"";const i=a.replaceAll(/\D/g,"");return i.length>=4?i.slice(-4):""};if(t){const a=e(t.maskedCC)||e(t.lastFour)||e(t.last_four)||e(t.ccLast4)||e(t.cc_last4);if(a)return a}return((n=r.match(/\d{4}/g))==null?void 0:n.at(-1))??""}function Qt(t){const r=t.replaceAll(/[^a-zA-Z0-9]/g,"");return r.length>=4?r.slice(-4).toUpperCase():r.padEnd(4,"0").slice(0,4).toUpperCase()}function Zt(t){if(!t.public_hash)return null;const r=Vt(t.details),e=Kt(r,t),n=Jt(r,t.details)||Qt(t.public_hash);return{publicHash:t.public_hash,cardBrand:e,lastFourDigits:n,expired:Wt(r==null?void 0:r.expirationDate)}}function Xt(t,r){return(r!=null&&r.length?t.filter(n=>jt(n,r)):t).map(n=>Zt(n)).filter(n=>n!==null)}function te(t){var e,n,a,i,c,s;const r=(n=(e=t==null?void 0:t.data)==null?void 0:e.customer)==null?void 0:n.admin_assistance_actions;return r?{totalCount:r.total_count||0,items:((a=r.items)==null?void 0:a.map(o=>({action:o.action||"",date:o.date||"",details:o.details||""})))||[],pageInfo:{currentPage:((i=r.page_info)==null?void 0:i.current_page)||1,pageSize:((c=r.page_info)==null?void 0:c.page_size)||10,totalPages:((s=r.page_info)==null?void 0:s.total_pages)||1}}:null}const ee=t=>"address_type"in t||"company_id"in t,re=t=>[...t.custom_attributes??[],...t.extension_attributes??[]].filter(e=>!!(e!=null&&e.code||e!=null&&e.attribute_code)).map(e=>({code:e.code||e.attribute_code||"",value:e.value==null?"":String(e.value)})),ne=t=>{var r,e,n;return{address_type:t.address_type??"SHIPPING",firstname:t.firstname??"",lastname:t.lastname??"",nickname:t.nickname??"",middlename:t.middlename??"",prefix:t.prefix??"",suffix:t.suffix??"",city:t.city??"",company:t.company??"",country_code:t.country_code??"",region:{region:((r=t.region)==null?void 0:r.region)??"",region_code:((e=t.region)==null?void 0:e.region_code)??"",region_id:((n=t.region)==null?void 0:n.region_id)??t.region_id??""},telephone:t.telephone??"",id:t.id??"",vat_id:t.vat_id??"",postcode:t.postcode??"",street:t.street??[],default_shipping:t.address_type==="SHIPPING"?t.is_default??!1:!1,default_billing:t.address_type==="BILLING"?t.is_default??!1:!1,custom_attributesV2:re(t),fax:t.fax??"",uid:t.uid??""}},j=t=>{if(!t)return{};const r=ee(t)?ne(t):t;return H(r)},ft=t=>{var r,e;return{addressBookEnabled:((r=t==null?void 0:t.config)==null?void 0:r.address_book_enabled)??(t==null?void 0:t.address_book_enabled)??!1,addressBookCustomShippingAddressEnabled:((e=t==null?void 0:t.config)==null?void 0:e.address_book_custom_shipping_address_enabled)??(t==null?void 0:t.address_book_custom_shipping_address_enabled)??!1}},oe=t=>{var c,s,o,u,_,p;const r=(c=t==null?void 0:t.data)==null?void 0:c.company,e=r==null?void 0:r.addresses,n=(s=r==null?void 0:r.default_shipping_address)==null?void 0:s.id,a=(o=r==null?void 0:r.default_billing_address)==null?void 0:o.id,i=((e==null?void 0:e.items)??[]).map(g=>{const E=j(g),T=E.id?String(E.id):"",S=n?T===String(n):E.defaultShipping,b=a?T===String(a):E.defaultBilling;return{...E,defaultShipping:!!S,defaultBilling:!!b}});return i.sort((g,E)=>(Number(E.defaultBilling)||Number(E.defaultShipping))-(Number(g.defaultBilling)||Number(g.defaultShipping))),{...ft(r),hasDefaultShippingAddress:!!n||i.some(g=>g.defaultShipping),hasDefaultBillingAddress:!!a||i.some(g=>g.defaultBilling),addresses:{items:i,pageInfo:{currentPage:((u=e==null?void 0:e.page_info)==null?void 0:u.current_page)??1,pageSize:((_=e==null?void 0:e.page_info)==null?void 0:_.page_size)??i.length,totalPages:((p=e==null?void 0:e.page_info)==null?void 0:p.total_pages)??1},totalCount:(e==null?void 0:e.total_count)??i.length}}},er=async t=>{const r=`_account_attributesForm_${t}`,e=sessionStorage.getItem(r);return e?JSON.parse(e):await f(t!=="shortRequest"?Tt:bt,{method:"GET",cache:"force-cache",variables:{formCode:t}}).then(n=>{var i;if((i=n.errors)!=null&&i.length)return h(n.errors);const a=Mt(n);return sessionStorage.setItem(r,JSON.stringify(a)),a}).catch(m)},ae=`
  mutation CREATE_CUSTOMER_ADDRESS($input: CustomerAddressInput!) {
    createCustomerAddress(input: $input) {
      firstname
      uid
    }
  }
`,rr=async t=>await f(ae,{method:"POST",variables:{input:v(t,"snakeCase",{custom_attributesV2:"custom_attributesV2",firstName:"firstname",lastName:"lastname",middleName:"middlename"})}}).then(r=>{var n,a;if((n=r.errors)!=null&&n.length)return h(r.errors);const e=(a=r==null?void 0:r.data)==null?void 0:a.createCustomerAddress;return{firstname:(e==null?void 0:e.firstname)??"",uid:(e==null?void 0:e.uid)??""}}).catch(m),ie=`
  mutation CREATE_COMPANY_ADDRESS($input: CompanyAddressInput!) {
    createCompanyAddress(input: $input) {
      ...COMPANY_ADDRESS_FRAGMENT
    }
  }
  ${W}
`,Q=t=>{if(Array.isArray(t))return t.reduce((r,e)=>(r.push(...Q(e)),r),[]);if(typeof t=="string"){const r=t.trim();return r?[r]:[]}return[]},gt=(t,r)=>{const e=t,n=[...Q(e.street),...Q(e.streetMultiline_2)],a=t.region?{region:t.region.region||"",region_code:t.region.regionCode||"",region_id:typeof t.region.regionId=="string"?Number(t.region.regionId):t.region.regionId}:void 0,i=t.addressTypeShipping&&!t.addressTypeBilling?"SHIPPING":t.addressTypeBilling&&!t.addressTypeShipping?"BILLING":void 0,c=t.addressType||i||(t.defaultBilling&&!t.defaultShipping?"BILLING":"SHIPPING"),o=typeof t.isDefault=="boolean"||typeof t.defaultShipping=="boolean"||typeof t.defaultBilling=="boolean"?typeof t.isDefault=="boolean"?t.isDefault:!!(t.defaultShipping||t.defaultBilling):r!=null&&r.preserveIsDefaultWhenUnset?void 0:!1;return{company:t.company||"",address_type:c,...typeof o=="boolean"?{is_default:o}:{},city:t.city||"",country_code:t.countryCode||"",region:a,street:n,telephone:t.telephone||"",postcode:t.postcode||"",firstname:t.firstName||"",middlename:t.middleName||"",lastname:t.lastName||"",nickname:t.nickname||"",prefix:t.prefix||"",suffix:t.suffix||"",fax:t.fax||"",vat_id:t.vatId||""}},nr=async t=>{const r=gt(t);return await f(ie,{method:"POST",variables:{input:r}}).then(e=>{var n,a;return(n=e.errors)!=null&&n.length?h(e.errors):j((a=e==null?void 0:e.data)==null?void 0:a.createCompanyAddress)}).catch(m)},ce=`
  mutation UPDATE_COMPANY_ADDRESS(
    $id: ID!
    $input: CompanyAddressUpdateInput!
  ) {
    updateCompanyAddress(id: $id, input: $input) {
      ...COMPANY_ADDRESS_FRAGMENT
    }
  }
  ${W}
`,or=async(t,r)=>{if(!t)return{};const n={...gt(r,{preserveIsDefaultWhenUnset:!0})};return delete n.address_type,await f(ce,{method:"POST",variables:{id:t,input:n}}).then(a=>{var i,c;return(i=a.errors)!=null&&i.length?h(a.errors):j((c=a==null?void 0:a.data)==null?void 0:c.updateCompanyAddress)}).catch(m)},se=`
  mutation DELETE_COMPANY_ADDRESS($id: ID!) {
    deleteCompanyAddress(id: $id)
  }
`,ar=async t=>await f(se,{method:"POST",variables:{id:t}}).then(r=>{var e,n;return(e=r.errors)!=null&&e.length?h(r.errors):!!((n=r==null?void 0:r.data)!=null&&n.deleteCompanyAddress)}).catch(r=>(console.error("[Account][API][deleteCompanyAddress] network error",r),m(r))),ue=`
  mutation SET_DEFAULT_COMPANY_ADDRESS($id: ID!) {
    setDefaultCompanyAddress(id: $id) {
      ...COMPANY_ADDRESS_FRAGMENT
    }
  }
  ${W}
`,ir=async t=>t?await f(ue,{method:"POST",variables:{id:t}}).then(r=>{var e,n;return(e=r.errors)!=null&&e.length?h(r.errors):j((n=r==null?void 0:r.data)==null?void 0:n.setDefaultCompanyAddress)}).catch(m):{},le=`
  query GET_COMPANY_ADDRESS_BOOK($pageSize: Int, $currentPage: Int) {
    company {
      config {
        address_book_enabled
        address_book_custom_shipping_address_enabled
        __typename
      }
      default_billing_address {
        ...COMPANY_ADDRESS_FRAGMENT
      }
      default_shipping_address {
        ...COMPANY_ADDRESS_FRAGMENT
      }
      addresses(pageSize: $pageSize, currentPage: $currentPage) {
        items {
          ...COMPANY_ADDRESS_FRAGMENT
        }
        page_info {
          current_page
          page_size
          total_pages
        }
        total_count
      }
    }
  }
  ${W}
`,it=5,cr=t=>!!(t&&typeof t=="object"&&"isCompanyAddressBookPageError"in t&&t.isCompanyAddressBookPageError),K=t=>typeof t=="number"&&Number.isInteger(t)&&t>0?t:void 0,de=t=>{if(!t||!(t.message||"").toLowerCase().includes("the company address does not exist"))return!1;const n=(t.path||[]).join(".");return n==="company.default_shipping_address"||n==="company.default_billing_address"},J=async t=>{var c,s;const r=K(t==null?void 0:t.pageSize),e=K(t==null?void 0:t.currentPage),n={...r!==void 0?{pageSize:r}:{},...e!==void 0?{currentPage:e}:{}},a=Object.keys(n).length>0?{method:"GET",cache:"no-cache",variables:n}:{method:"GET",cache:"no-cache"},i=await f(le,a).catch(o=>m(o));return(c=i.errors)!=null&&c.length&&!(!!((s=i==null?void 0:i.data)!=null&&s.company)&&i.errors.every(u=>de(u)))?h(i.errors):oe(i)},_e=t=>{const r=new Set,e=[];for(const n of t)for(const a of n.addresses.items){const i=a.id?String(a.id):"";i&&r.has(i)||(i&&r.add(i),e.push(a))}return e.sort((n,a)=>(Number(a.defaultBilling)||Number(a.defaultShipping))-(Number(n.defaultBilling)||Number(n.defaultShipping))),e},sr=async t=>{if(!(t!=null&&t.fetchAll))return J(t?{pageSize:t.pageSize,currentPage:t.currentPage}:void 0);const r=K(t.pageSize),e=await J({pageSize:r,currentPage:1}),n=e.addresses.pageInfo.totalPages;if(!e.addressBookEnabled||n<=1)return e;const a=r??K(e.addresses.pageInfo.pageSize),i=Array.from({length:n-1},(o,u)=>u+2),c=[];try{for(let o=0;o<i.length;o+=it){const u=i.slice(o,o+it),_=await Promise.all(u.map(p=>J({pageSize:a,currentPage:p})));c.push(..._)}}catch(o){const u=new Error(o instanceof Error?o.message:"Failed to load company address book page");throw u.isCompanyAddressBookPageError=!0,u.addressBookEnabled=e.addressBookEnabled,u.addressBookCustomShippingAddressEnabled=e.addressBookCustomShippingAddressEnabled,u}const s=_e([e,...c]);return{...e,hasDefaultShippingAddress:!!e.hasDefaultShippingAddress||s.some(o=>o.defaultShipping),hasDefaultBillingAddress:!!e.hasDefaultBillingAddress||s.some(o=>o.defaultBilling),addresses:{items:s,pageInfo:{currentPage:1,pageSize:s.length,totalPages:1},totalCount:Math.max(e.addresses.totalCount,s.length)}}},fe=`
  query GET_COMPANY_ADDRESS_BOOK_CONFIG {
    company {
      config {
        address_book_enabled
        address_book_custom_shipping_address_enabled
      }
    }
  }
`,ct={addressBookEnabled:!1,addressBookCustomShippingAddressEnabled:!1},ur=async()=>{var t,r;try{const e=await f(fe,{method:"GET",cache:"no-cache"});return(t=e==null?void 0:e.errors)!=null&&t.length?ct:ft((r=e==null?void 0:e.data)==null?void 0:r.company)}catch{return ct}},Y={VIEW:"Magento_CompanyAddressStorefrontCompatibility::company_address",ADD:"Magento_CompanyAddressStorefrontCompatibility::add",EDIT:"Magento_CompanyAddressStorefrontCompatibility::edit",DELETE:"Magento_CompanyAddressStorefrontCompatibility::delete",SET_DEFAULT:"Magento_CompanyAddressStorefrontCompatibility::default"},ge=`
  query GET_CUSTOMER_ADDRESS {
    customer {
      addresses {
        firstname
        lastname
        middlename
        fax
        prefix
        suffix
        city
        company
        country_code
        region {
          region
          region_code
          region_id
        }
        custom_attributesV2 {
          ... on AttributeValue {
            code
            value
          }
        }
        telephone
        id
        vat_id
        postcode
        street
        default_shipping
        default_billing
        uid
      }
    }
  }
`,lr=async()=>await f(ge,{method:"GET",cache:"no-cache"}).then(t=>{var r;return(r=t.errors)!=null&&r.length?h(t.errors):kt(t)}).catch(m),me=`
  query GET_CUSTOMER_COMPANY_CONTEXT {
    company {
      id
      name
    }
  }
`,dr=async()=>await f(me,{method:"GET",cache:"no-cache"}).then(t=>{var r,e,n;return(r=t.errors)!=null&&r.length&&h(t.errors),!!((n=(e=t==null?void 0:t.data)==null?void 0:e.company)!=null&&n.id)}).catch(m),X={canAccessAddressBook:!1,canViewAddress:!1,canCreateAddress:!1,canEditAddress:!1,canDeleteAddress:!1,canSetDefaultAddress:!1},y=(t,r)=>r.some(e=>t.has(e)),D={view:Y.VIEW,add:Y.ADD,edit:Y.EDIT,delete:Y.DELETE,default:Y.SET_DEFAULT,setDefaultLegacy:"Magento_CompanyAddressStorefrontCompatibility::set_default"},he=[D.default,D.setDefaultLegacy],pe=["Magento_Company::view_address","company_address_view"],Ee=["company_address_edit","Magento_Company::edit_address"],Ae=["company_address_add","Magento_Company::add_address","Magento_Company::edit_address"],Se=["company_address_delete","Magento_Company::delete_address","Magento_Company::edit_address"],Ce=["company_address_set_default","Magento_Company::set_default_address","Magento_Company::edit_address"],ye=(t=[])=>{const r=new Set,e=[...t];for(;e.length;){const n=e.pop();n&&(typeof n.id=="string"&&r.add(n.id),Array.isArray(n.children)&&n.children.length&&e.push(...n.children))}return r},Te=t=>Array.from(t).some(r=>r.startsWith("Magento_CompanyAddressStorefrontCompatibility::")),be=t=>y(t,["company_address_add","company_address_edit","company_address_delete","company_address_set_default"]),Re=t=>t?t.id==="0"||t.id===0||t.id==="MA=="||t.name==="Company Administrator":!1,Ie=()=>["Magento_Company::view_address","Magento_Company::edit_address","Magento_CompanyAddressStorefrontCompatibility::company_address","Magento_CompanyAddressStorefrontCompatibility::add","Magento_CompanyAddressStorefrontCompatibility::edit","Magento_CompanyAddressStorefrontCompatibility::delete","Magento_CompanyAddressStorefrontCompatibility::default","Magento_CompanyAddressStorefrontCompatibility::set_default","company_address_add","company_address_edit","company_address_delete","company_address_set_default"],Ne=t=>{if(!t)return X;const r=ye(t.permissions||[]),e=new Set(r);Re(t)&&Ie().forEach(p=>e.add(p));const n=Te(e),a=n?y(e,[D.view]):y(e,pe),i=be(e),c=n?y(e,[D.edit]):i?y(e,["company_address_edit"]):y(e,Ee),s=n?y(e,[D.add]):i?y(e,["company_address_add"]):y(e,Ae),o=n?y(e,[D.delete]):i?y(e,["company_address_delete"]):y(e,Se),u=n?y(e,he):i?y(e,["company_address_set_default"]):y(e,Ce);return{canAccessAddressBook:a,canViewAddress:a,canCreateAddress:s,canEditAddress:c,canDeleteAddress:o,canSetDefaultAddress:u}},Oe=t=>{var e,n,a;if((e=t==null?void 0:t.errors)!=null&&e.length)return X;const r=((a=(n=t==null?void 0:t.data)==null?void 0:n.customer)==null?void 0:a.role)??null;return Ne(r)},_r=()=>X,Me=`
  query GET_CUSTOMER_ROLE_PERMISSIONS {
    customer {
      role {
        id
        name
        permissions {
          id
          text
          children {
            id
            text
            children {
              id
              text
              children {
                id
                text
                children {
                  id
                  text
                }
              }
            }
          }
        }
      }
      status
    }
  }
`,fr=async()=>await f(Me,{method:"GET",cache:"no-cache"}).then(t=>Oe(t)).catch(m),we=`
  query GET_COUNTRIES_QUERY {
    countries {
      two_letter_abbreviation
      full_name_locale
      available_regions {
        id
        code
        name
      }
    }
    storeConfig {
      countries_with_required_region
      optional_zip_countries
    }
  }
`,gr=async()=>{const t="_account_countries",r=sessionStorage.getItem(t);return r?JSON.parse(r):await f(we,{method:"GET",cache:"no-cache"}).then(e=>{var a;if((a=e.errors)!=null&&a.length)return h(e.errors);const n=$t(e);return sessionStorage.setItem(t,JSON.stringify(n)),n}).catch(m)},Pe=`
  query GET_REGIONS($countryCode: String!) {
    country(id: $countryCode) {
      id
      available_regions {
        id
        code
        name
      }
    }
  }
`,mr=async t=>{const r=`_account_regions_${t}`,e=sessionStorage.getItem(r);return e?JSON.parse(e):await f(Pe,{method:"GET",cache:"no-cache",variables:{countryCode:t}}).then(n=>{var i;if((i=n.errors)!=null&&i.length)return h(n.errors);const a=xt(n);return sessionStorage.setItem(r,JSON.stringify(a)),a}).catch(m)},De=`
  mutation UPDATE_CUSTOMER_ADDRESS($id: Int!, $input: CustomerAddressInput) {
    updateCustomerAddress(id: $id, input: $input) {
      firstname
    }
  }
`,hr=async t=>{const{addressId:r,...e}=t;return r?await f(De,{method:"POST",variables:{id:Number(r),input:v(e,"snakeCase",{custom_attributesV2:"custom_attributesV2",firstName:"firstname",lastName:"lastname",middleName:"middlename"})}}).then(n=>{var a,i,c;return(a=n.errors)!=null&&a.length?h(n.errors):((c=(i=n==null?void 0:n.data)==null?void 0:i.updateCustomerAddress)==null?void 0:c.firstname)||""}).catch(m):""},ve=`
  query GET_CUSTOMER {
    customer {
      ...BASIC_CUSTOMER_INFO_FRAGMENT
      custom_attributes {
        ... on AttributeValue {
          code
          value
        }
        ... on AttributeSelectedOptions {
          code
          selected_options {
            value
          }
        }
        code
      }
    }
  }
  ${Et}
`,pr=async()=>await f(ve,{method:"GET",cache:"no-cache"}).then(t=>{var r;return(r=t.errors)!=null&&r.length?h(t.errors):Gt(t)}).catch(m),ke=`
  query GET_CUSTOMER_REVIEWS($pageSize: Int!, $currentPage: Int!) {
    customer {
      reviews(
        filter: { status: [APPROVED] }
        pageSize: $pageSize
        currentPage: $currentPage
      ) {
        items {
          ...CUSTOMER_REVIEW_FRAGMENT
        }
        page_info {
          current_page
          page_size
          total_pages
        }
      }
    }
  }
  ${At}
`;async function Er({pageSize:t=10,currentPage:r=1,signal:e}={}){var n,a,i;if(!Number.isSafeInteger(t)||t<1||!Number.isSafeInteger(r)||r<1)throw new RangeError("Customer review page size and current page must be positive integers.");try{const c=await f(ke,{method:"GET",cache:"no-store",variables:{pageSize:t,currentPage:r},signal:e});if((n=c.errors)!=null&&n.length)return h(c.errors);if(!((i=(a=c.data)==null?void 0:a.customer)!=null&&i.reviews))throw new Error("Customer reviews are unavailable.");return Ut(c.data.customer.reviews)}catch(c){if(e!=null&&e.aborted)throw c;return m(c instanceof Error?c:new Error(String(c)))}}const Ge=`
  query GET_ADMIN_ASSISTANCE_ACTIONS($currentPage: Int, $pageSize: Int) {
    customer {
      admin_assistance_actions(pageSize: $pageSize, currentPage: $currentPage) {
        total_count
        items {
          action
          date
          details
        }
        page_info {
          current_page
          page_size
          total_pages
        }
      }
    }
  }
`,Ar=async(t,r)=>await f(Ge,{method:"GET",cache:"no-cache",variables:{pageSize:t,currentPage:r}}).then(e=>{var n;return(n=e.errors)!=null&&n.length?h(e.errors):te(e)}).catch(m),Be=`
  mutation REMOVE_CUSTOMER_ADDRESS($id: Int!) {
    deleteCustomerAddress(id: $id)
  }
`,Sr=async t=>await f(Be,{method:"POST",variables:{id:t}}).then(r=>{var e;return(e=r.errors)!=null&&e.length?h(r.errors):r.data.deleteCustomerAddress}).catch(m),Ue=`
  query getCustomerPaymentTokens {
    customerPaymentTokens {
      items {
        details
        public_hash
        payment_method_code
        type
      }
    }
  }
`,Cr=async t=>await f(Ue,{method:"GET",cache:"no-cache"}).then(r=>{var n,a,i;if((n=r.errors)!=null&&n.length)return h(r.errors);const e=((i=(a=r.data)==null?void 0:a.customerPaymentTokens)==null?void 0:i.items)??[];return Xt(e,t)}).catch(m),$e=`
  mutation deletePaymentToken($public_hash: String!) {
    deletePaymentToken(public_hash: $public_hash) {
      result
    }
  }
`,yr=async t=>await f($e,{method:"POST",variables:{public_hash:t}}).then(r=>{var e,n,a;return(e=r.errors)!=null&&e.length?h(r.errors):!!((a=(n=r.data)==null?void 0:n.deletePaymentToken)!=null&&a.result)}).catch(m),xe=`
  query GET_CUSTOMER_ORDERS_LIST(
    $currentPage: Int
    $pageSize: Int
    $filter: CustomerOrdersFilterInput
    $sort: CustomerOrderSortInput
  ) {
    customer {
      returns {
        items {
          uid
          number
          order {
            id
          }
        }
      }
      orders(
        currentPage: $currentPage
        pageSize: $pageSize
        filter: $filter
        sort: $sort
      ) {
        page_info {
          page_size
          total_pages
          current_page
        }
        date_of_first_order
        total_count
        items {
          ...CUSTOMER_ORDER_FRAGMENT
          shipping_address {
            ...ADDRESS_FRAGMENT
          }
          billing_address {
            ...ADDRESS_FRAGMENT
          }
          total {
            ...ORDER_SUMMARY_FRAGMENT
          }
        }
      }
    }
  }
  ${St}
  ${Ct}
  ${yt}
`,st=3,ut=100,Fe={sort_direction:"DESC",sort_field:"CREATED_AT"},Tr=async(t,r,e,n="",a)=>{const i={};r!=="viewAll"&&(i.order_date=JSON.parse(r));const c=n.trim();if(c&&c.length<st)throw new RangeError(`Order search must contain at least ${st} characters.`);if(c.length>ut)throw new RangeError(`Order search cannot exceed ${ut} characters.`);return c&&(i.search=c),await f(xe,{method:"GET",cache:"no-cache",signal:a,variables:{pageSize:t,currentPage:e,filter:i,sort:Fe}}).then(s=>{var o;return(o=s.errors)!=null&&o.length?h(s.errors):zt(s)}).catch(m)},Le=`
  mutation CHANGE_CUSTOMER_PASSWORD(
    $currentPassword: String!
    $newPassword: String!
  ) {
    changeCustomerPassword(
      currentPassword: $currentPassword
      newPassword: $newPassword
    ) {
      email
    }
  }
`,br=async({currentPassword:t,newPassword:r})=>await f(Le,{method:"POST",variables:{currentPassword:t,newPassword:r}}).then(e=>{var n,a,i;return(n=e.errors)!=null&&n.length?h(e.errors):((i=(a=e==null?void 0:e.data)==null?void 0:a.changeCustomerPassword)==null?void 0:i.email)||""}).catch(m),ze=`
  query GET_STORE_CONFIG {
    storeConfig {
      base_media_url
      autocomplete_on_storefront
      minimum_password_length
      required_character_classes_number
      store_code
      product_reviews_enabled
      shopping_assistance_enabled
      shopping_assistance_checkbox_title
      shopping_assistance_checkbox_tooltip
    }
  }
`,Rr=async()=>await f(ze,{method:"GET",cache:"force-cache"}).then(t=>{var r;return(r=t.errors)!=null&&r.length?h(t.errors):qt(t)}).catch(m),qe=`
  mutation UPDATE_CUSTOMER_EMAIL($email: String!, $password: String!) {
    updateCustomerEmail(email: $email, password: $password) {
      customer {
        email
      }
    }
  }
`,Ir=async({email:t,password:r})=>await f(qe,{method:"POST",variables:{email:t,password:r}}).then(e=>{var n,a,i,c;return(n=e.errors)!=null&&n.length?h(e.errors):((c=(i=(a=e==null?void 0:e.data)==null?void 0:a.updateCustomerEmail)==null?void 0:i.customer)==null?void 0:c.email)||""}).catch(m),Ye=`
  mutation UPDATE_CUSTOMER_V2($input: CustomerUpdateInput!) {
    updateCustomerV2(input: $input) {
      customer {
        email
        allow_remote_shopping_assistance
      }
    }
  }
`,Nr=async t=>await f(Ye,{method:"POST",variables:{input:v(t,"snakeCase",{firstName:"firstname",lastName:"lastname",middleName:"middlename",dob:"date_of_birth",custom_attributesV2:"custom_attributes"})}}).then(r=>{var e,n,a,i;return(e=r.errors)!=null&&e.length?h(r.errors):((i=(a=(n=r==null?void 0:r.data)==null?void 0:n.updateCustomerV2)==null?void 0:a.customer)==null?void 0:i.email)||""}).catch(m);export{Y as COMPANY_ADDRESS_PERMISSIONS,ut as O,Rt as a,Z as b,v as c,M as config,nr as createCompanyAddress,rr as createCustomerAddress,st as d,ar as deleteCompanyAddress,yr as deletePaymentToken,f as fetchGraphQl,_r as g,Ar as getAdminAssistanceActions,er as getAttributesForm,sr as getCompanyAddressBook,ur as getCompanyAddressBookConfig,Xe as getConfig,gr as getCountries,pr as getCustomer,lr as getCustomerAddress,dr as getCustomerCompanyContext,Cr as getCustomerPaymentTokens,Er as getCustomerReviews,fr as getCustomerRolePermissions,Tr as getOrderHistoryList,mr as getRegions,Rr as getStoreConfig,cr as i,lt as initialize,Sr as removeCustomerAddress,Qe as removeFetchGraphQlHeader,ir as setDefaultCompanyAddress,je as setEndpoint,Je as setFetchGraphQlHeader,Ze as setFetchGraphQlHeaders,tr as t,or as updateCompanyAddress,Nr as updateCustomer,hr as updateCustomerAddress,Ir as updateCustomerEmail,br as updateCustomerPassword};
//# sourceMappingURL=api.js.map
