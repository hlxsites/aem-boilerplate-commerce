/*! Copyright 2026 Adobe
All Rights Reserved. */
import{events as O}from"@dropins/tools/event-bus.js";import{verifyReCaptcha as ct}from"@dropins/tools/recaptcha.js";import{CUSTOMER_INFORMATION_FRAGMENT as x}from"./fragments.js";import{FetchGraphQL as st}from"@dropins/tools/fetch-graphql.js";import{merge as J,Initializer as ut,Config as mt}from"@dropins/tools/lib.js";const f={auth_dropin_user_token:"auth_dropin_user_token",auth_dropin_firstname:"auth_dropin_firstname",auth_dropin_lastname:"auth_dropin_lastname",auth_dropin_admin_session:"auth_dropin_admin_session",auth_dropin_website_code:"auth_dropin_website_code"},_t=["localhost","127.0.0.1","::1"],D=3600,dt="storeConfig",L=t=>{const e=document.cookie.split(";");let o;return e.forEach(a=>{const[r,i]=a.trim().split("=");r===t&&(o=decodeURIComponent(i))}),o},I=t=>{document.cookie=`${t}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`},V=t=>{const e=_t.includes(window.location.hostname)?"":"Secure";return`path=/; ${t}; SameSite=Lax; ${e};`},lt=async()=>{try{const t=await nt({cache:"no-store"});return t&&sessionStorage.setItem(dt,JSON.stringify(t)),{lifetime:`Max-Age=${(t==null?void 0:t.customerAccessTokenLifetime)||D}`,websiteCode:(t==null?void 0:t.websiteCode)||""}}catch(t){return console.error("getAuthCookieContext() Error:",t),{lifetime:`Max-Age=${D}`,websiteCode:""}}},U={GLOBAL:0,PER_WEBSITE:1};var ft=(t=>(t.BOOLEAN="BOOLEAN",t.DATE="DATE",t.DATETIME="DATETIME",t.DROPDOWN="DROPDOWN",t.FILE="FILE",t.GALLERY="GALLERY",t.HIDDEN="HIDDEN",t.IMAGE="IMAGE",t.MEDIA_IMAGE="MEDIA_IMAGE",t.MULTILINE="MULTILINE",t.MULTISELECT="MULTISELECT",t.PRICE="PRICE",t.SELECT="SELECT",t.TEXT="TEXT",t.TEXTAREA="TEXTAREA",t.UNDEFINED="UNDEFINED",t.VISUAL="VISUAL",t.WEIGHT="WEIGHT",t.EMPTY="",t))(ft||{});const{setEndpoint:fe,setFetchGraphQlHeader:q,removeFetchGraphQlHeader:X,setFetchGraphQlHeaders:he,fetchGraphQl:h,getConfig:Ee}=new st().getMethods(),ht=async t=>{if(!t||t.trim()==="")return"";try{const e=atob(t),o=new Uint8Array(e.length);for(let n=0;n<e.length;n++)o[n]=e.charCodeAt(n);const a=await crypto.subtle.digest("SHA-1",o);return Array.from(new Uint8Array(a)).map(n=>n.toString(16).padStart(2,"0")).join("")}catch(e){return console.error(`Failed to convert base64 to SHA1: ${e instanceof Error?e.message:"Unknown error"}`),""}},Et="b6589fc6ab0dc82cf12099d1c2d40ab994e8410c",y=async t=>{const e=t?await ht(t):Et;O.emit("auth/group-uid",e)},Y=t=>({firstName:t.firstName,lastName:t.lastName,emailAddress:(t==null?void 0:t.email)||"",accountId:(t==null?void 0:t.email)||""}),gt=t=>{var e,o,a,r,i,n,u,c,m,_,d,l,T,E,g,C,R,w,s,S,M,Q;return{autocompleteOnStorefront:((o=(e=t==null?void 0:t.data)==null?void 0:e.storeConfig)==null?void 0:o.autocomplete_on_storefront)||!1,minLength:((r=(a=t==null?void 0:t.data)==null?void 0:a.storeConfig)==null?void 0:r.minimum_password_length)||3,requiredCharacterClasses:+((n=(i=t==null?void 0:t.data)==null?void 0:i.storeConfig)==null?void 0:n.required_character_classes_number)||0,createAccountConfirmation:((c=(u=t==null?void 0:t.data)==null?void 0:u.storeConfig)==null?void 0:c.create_account_confirmation)||!1,customerAccessTokenLifetime:((_=(m=t==null?void 0:t.data)==null?void 0:m.storeConfig)==null?void 0:_.customer_access_token_lifetime)*D||D,websiteName:((l=(d=t==null?void 0:t.data)==null?void 0:d.storeConfig)==null?void 0:l.website_name)||"",shoppingAssistanceEnabled:((E=(T=t==null?void 0:t.data)==null?void 0:T.storeConfig)==null?void 0:E.shopping_assistance_enabled)||!1,shoppingAssistanceCheckboxTitle:((C=(g=t==null?void 0:t.data)==null?void 0:g.storeConfig)==null?void 0:C.shopping_assistance_checkbox_title)||"",shoppingAssistanceCheckboxTooltip:((w=(R=t==null?void 0:t.data)==null?void 0:R.storeConfig)==null?void 0:w.shopping_assistance_checkbox_tooltip)||"",websiteCode:((S=(s=t==null?void 0:t.data)==null?void 0:s.storeConfig)==null?void 0:S.website_code)||"",shareCustomerAccountsScope:((Q=(M=t==null?void 0:t.data)==null?void 0:M.storeConfig)==null?void 0:Q.share_customer_accounts_scope)===U.PER_WEBSITE?U.PER_WEBSITE:U.GLOBAL}},Tt=t=>{var o,a,r;let e="";return(o=t==null?void 0:t.errors)!=null&&o.length&&(e=(a=t==null?void 0:t.errors[0])==null?void 0:a.message),{message:e,success:!!((r=t==null?void 0:t.data)!=null&&r.requestPasswordResetEmail)}},Ct=t=>{var o,a,r;let e="";return(o=t==null?void 0:t.errors)!=null&&o.length&&(e=((a=t==null?void 0:t.errors[0])==null?void 0:a.message)||"Unknown error"),{message:e,success:!!((r=t==null?void 0:t.data)!=null&&r.revokeCustomerToken)}},Ot=t=>{var o,a,r,i,n,u,c,m,_,d,l,T,E,g,C;const e={email:((a=(o=t==null?void 0:t.data)==null?void 0:o.customer)==null?void 0:a.email)??"",firstName:((i=(r=t==null?void 0:t.data)==null?void 0:r.customer)==null?void 0:i.firstname)??"",lastName:((u=(n=t==null?void 0:t.data)==null?void 0:n.customer)==null?void 0:u.lastname)??"",groupUid:((_=(m=(c=t==null?void 0:t.data)==null?void 0:c.customer)==null?void 0:m.group)==null?void 0:_.uid)??"",allowRemoteShoppingAssistance:(l=(d=t==null?void 0:t.data)==null?void 0:d.customer)==null?void 0:l.allow_remote_shopping_assistance};return J(e,(C=(g=(E=(T=b==null?void 0:b.getConfig())==null?void 0:T.models)==null?void 0:E.CustomerModel)==null?void 0:g.transformer)==null?void 0:C.call(g,t.data))},Z=t=>t.replace(/_([a-z])/g,(e,o)=>o.toUpperCase()),At=t=>t.replace(/([A-Z])/g,e=>`_${e.toLowerCase()}`),p=(t,e,o)=>{const a=["string","boolean","number"],r=e==="camelCase"?Z:At;return Array.isArray(t)?t.map(i=>a.includes(typeof i)||i===null?i:typeof i=="object"?p(i,e,o):i):t!==null&&typeof t=="object"?Object.entries(t).reduce((i,[n,u])=>{const c=o&&o[n]?o[n]:r(n);return i[c]=a.includes(typeof u)||u===null?u:p(u,e,o),i},{}):t},Rt=t=>{const e=[];for(const o of t)if(!(o.frontend_input!=="MULTILINE"||o.multiline_count<2))for(let a=2;a<=o.multiline_count;a++){const r={...o,is_required:!1,name:`${o.code}_multiline_${a}`,code:`${o.code}_multiline_${a}`,id:`${o.code}_multiline_${a}`};e.push(r)}return e},St=t=>{var i,n,u;const e=((n=(i=t==null?void 0:t.data)==null?void 0:i.attributesForm)==null?void 0:n.items)||[];if(!e.length)return[];const o=(u=e.filter(c=>{var m;return!((m=c.frontend_input)!=null&&m.includes("HIDDEN"))}))==null?void 0:u.map(({code:c,...m})=>{const _=c!=="country_id"?c:"country_code";return{...m,name:_,id:_,code:_}}),a=Rt(o);return o.concat(a).map(c=>{var d;const m=c.code==="firstname"?"firstName":c.code==="lastname"?"lastName":Z(c.code),_=(d=c.options)==null?void 0:d.map(l=>({isDefault:l.is_default,text:l.label,value:l.value}));return p({...c,options:_,customUpperCode:m},"camelCase",{frontend_input:"fieldType",frontend_class:"className",is_required:"required",sort_order:"orderNumber"})}).sort((c,m)=>c.orderNumber-m.orderNumber)},wt=(t,e)=>{var a,r,i,n,u,c,m,_,d,l,T,E,g,C,R,w;let o;if(e){const{data:s}=t;o={firstName:((r=(a=s==null?void 0:s.createCustomerV2)==null?void 0:a.customer)==null?void 0:r.firstname)??"",lastName:((n=(i=s==null?void 0:s.createCustomerV2)==null?void 0:i.customer)==null?void 0:n.lastname)??"",email:((c=(u=s==null?void 0:s.createCustomerV2)==null?void 0:u.customer)==null?void 0:c.email)??"",customAttributes:((m=s==null?void 0:s.createCustomerV2)==null?void 0:m.custom_attributes)??[],errors:(t==null?void 0:t.errors)??[]}}else{const{data:s}=t;o={firstName:((d=(_=s==null?void 0:s.createCustomer)==null?void 0:_.customer)==null?void 0:d.firstname)??"",lastName:((T=(l=s==null?void 0:s.createCustomer)==null?void 0:l.customer)==null?void 0:T.lastname)??"",email:((g=(E=s==null?void 0:s.createCustomer)==null?void 0:E.customer)==null?void 0:g.email)??"",errors:(t==null?void 0:t.errors)??[]}}return J(o,(w=(R=(C=b.getConfig().models)==null?void 0:C.CustomerModel)==null?void 0:R.transformer)==null?void 0:w.call(R,t))},It=t=>{var e,o;return{priceBookId:((o=(e=t==null?void 0:t.data)==null?void 0:e.commerceOptimizer)==null?void 0:o.priceBookId)||""}},tt="accountContext",bt="channelContext";var k=(t=>(t.CREATE_ACCOUNT_EVENT="create-account",t.SIGN_IN="sign-in",t.SIGN_OUT="sign-out",t))(k||{});const H={CREATE_ACCOUNT:"create-account",SIGN_IN:"sign-in",SIGN_OUT:"sign-out"};function et(){return window.adobeDataLayer=window.adobeDataLayer||[],window.adobeDataLayer}function B(t,e){const o=et();o.push({[t]:null}),o.push({[t]:e})}function Nt(){B(bt,{_id:"https://ns.adobe.com/xdm/channels/web",_type:"https://ns.adobe.com/xdm/channel-types/web"})}function F(t,e){et().push(a=>{const r=a.getState?a.getState():{};a.push({event:t,eventInfo:{...r,...e}})})}function Mt(t){const e=Y(t);B(tt,e),F(H.CREATE_ACCOUNT)}function yt(t){const e=Y(t);B(tt,e),F(H.SIGN_IN)}function kt(){F(H.SIGN_OUT)}const ot=(t,e)=>{const o=sessionStorage.getItem("storeConfig");let a={};try{a=o?JSON.parse(o):{}}catch{a={}}const r={...a,...e};switch(Nt(),t){case"create-account":Mt(r);break;case"sign-in":yt(r);break;case"sign-out":kt();break;default:return null}},at=async t=>{Object.values(f).forEach(e=>I(e)),X(t),await y(),O.emit("authenticated",!1),ot(k.SIGN_OUT,{})},v=new mt(void 0),Pt=async t=>{try{const e=L(f.auth_dropin_website_code);if(!e)return!1;const o=await nt({cache:"no-store"});if((o==null?void 0:o.shareCustomerAccountsScope)!==U.PER_WEBSITE||!o.websiteCode)return!1;if(o.websiteCode!==e)return await at(t),!0}catch{}return!1},G=new ut({init:async t=>{const o={...{authHeaderConfig:{header:"Authorization",tokenPrefix:"Bearer"},customerPermissionRoles:!1,adobeCommerceOptimizer:!1},...t};G.config.setConfig(o);const a=L(f.auth_dropin_user_token),r=a?await Pt(o.authHeaderConfig.header):!1,[i]=await Promise.all([r?Promise.resolve(!1):it(o.authHeaderConfig.header,o.authHeaderConfig.tokenPrefix,o.adobeCommerceOptimizer),o.customerPermissionRoles&&a&&!r?z():Promise.resolve(),o.adobeCommerceOptimizer?j():Promise.resolve()]);v.setConfig(i)},listeners:()=>[O.on("authenticated",t=>{const e=v.getConfig();if(e!==void 0&&t!==e){v.setConfig(t);const{customerPermissionRoles:o,adobeCommerceOptimizer:a}=G.config.getConfig();o&&z(),a&&j()}})]}),b=G.config,Ut=`
  mutation CREATE_CUSTOMER($input: CustomerInput!) {
    createCustomer(input: $input) {
      customer {
        ...CUSTOMER_INFORMATION_FRAGMENT
      }
    }
  }
  ${x}
`,Dt=`
  mutation CREATE_CUSTOMER_V2($input: CustomerCreateInput!) {
    createCustomerV2(input: $input) {
      customer {
        ...CUSTOMER_INFORMATION_FRAGMENT
      }
    }
  }
  ${x}
`,A=t=>{throw t instanceof DOMException&&t.name==="AbortError"||O.emit("auth/error",{source:"auth",type:"network",error:t}),t},$=async()=>{const t=await ct();t&&q("X-ReCaptcha",t)},$t=t=>{if(!t.dob)return t;const{dob:e,...o}=t;return{...o,date_of_birth:e}},ge=async(t,e)=>{await $();const o=await h(e?Dt:Ut,{method:"POST",variables:{input:{...$t(t)}}}).catch(A);return wt(o,e)},vt=`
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
`,W=t=>{const e=t.map(o=>o.message).join(" ");throw Error(e)},Te=async t=>await h(vt,{method:"GET",cache:"force-cache",variables:{formCode:t}}).then(e=>{var o;return(o=e.errors)!=null&&o.length?W(e.errors):St(e)}).catch(A),pt=`
  query GET_CUSTOMER_DATA {
    customer {
      ...CUSTOMER_INFORMATION_FRAGMENT
    }
  }
  ${x}
`,Gt=async t=>{if(t){const{authHeaderConfig:e}=b.getConfig();q(e.header,e.tokenPrefix?`${e.tokenPrefix} ${t}`:t)}return await h(pt,{method:"GET",cache:"force-cache"}).then(e=>Ot(e)).catch(A)},xt=`
  mutation GET_CUSTOMER_TOKEN($email: String!, $password: String!) {
    generateCustomerToken(email: $email, password: $password) {
      token
    }
  }
`,rt=t=>{if(!t||typeof t!="string")return null;try{const e=t.split(".");if(e.length!==3)return console.error("[decodeJwtToken] Invalid JWT format: expected 3 parts"),null;const a=e[1].replace(/-/g,"+").replace(/_/g,"/"),r=a.padEnd(a.length+(4-a.length%4)%4,"="),i=atob(r);return JSON.parse(i)}catch(e){return console.error("[decodeJwtToken] Failed to decode JWT:",e),null}},Lt=t=>{const e=rt(t);return e?typeof e.admin_id=="number"&&e.admin_id>0:!1},qt=(t,e)=>{const o=rt(t);if(o&&typeof o.exp=="number"&&o.exp>0){const a=Math.floor(Date.now()/1e3);return`Max-Age=${Math.max(0,o.exp-a)}`}return e},Ce=async({email:t,password:e,translations:o,onErrorCallback:a,handleSetInLineAlertProps:r,apiErrorMessageOverride:i})=>{var g,C,R,w;await $();const n=await h(xt,{method:"POST",variables:{email:t,password:e}}).catch(A);if(!((C=(g=n==null?void 0:n.data)==null?void 0:g.generateCustomerToken)!=null&&C.token)){const s=o.customerTokenErrorMessage,S=n!=null&&n.errors?n.errors[0].message:s,M=i??S;return a==null||a(S),r==null||r({type:"error",text:M}),{errorMessage:S,displayErrorMessage:M,userName:"",userEmail:""}}const u=(w=(R=n==null?void 0:n.data)==null?void 0:R.generateCustomerToken)==null?void 0:w.token,c=await Gt(u),m=c==null?void 0:c.firstName,_=(c==null?void 0:c.lastName)??"",d=c==null?void 0:c.email;if(!m||!d){const s=o.customerTokenErrorMessage,S=i??s;return a==null||a(s),r==null||r({type:"error",text:S}),{errorMessage:s,displayErrorMessage:S,userName:"",userEmail:""}}const{lifetime:l,websiteCode:T}=await lt(),E=V(l);if(document.cookie=`${f.auth_dropin_firstname}=${encodeURIComponent(m)}; ${E}`,document.cookie=`${f.auth_dropin_lastname}=${encodeURIComponent(_)}; ${E}`,document.cookie=`${f.auth_dropin_user_token}=${encodeURIComponent(u)}; ${E}`,T?document.cookie=`${f.auth_dropin_website_code}=${encodeURIComponent(T)}; ${E}`:I(f.auth_dropin_website_code),Lt(u)){const s=qt(u,l);document.cookie=`${f.auth_dropin_admin_session}=true; ${V(s)}`}else I(f.auth_dropin_admin_session);return await y(u?c==null?void 0:c.groupUid:void 0),O.emit("authenticated",!!u),ot(k==null?void 0:k.SIGN_IN,{...c}),{errorMessage:"",displayErrorMessage:"",userName:m,userEmail:d}},Ht=`
  query GET_STORE_CONFIG {
    storeConfig {
      autocomplete_on_storefront
      minimum_password_length
      required_character_classes_number
      store_code
      store_name
      store_group_code
      locale
      create_account_confirmation
      customer_access_token_lifetime
      website_code
      website_name
      shopping_assistance_enabled
      shopping_assistance_checkbox_title
      shopping_assistance_checkbox_tooltip
      share_customer_accounts_scope
    }
  }
`,nt=async({cache:t="force-cache"}={})=>await h(Ht,{method:"GET",cache:t}).then(e=>{var o;return(o=e.errors)!=null&&o.length?W(e.errors):gt(e)}).catch(A),Bt=`
  mutation REQUEST_PASSWORD_RESET_EMAIL($email: String!) {
    requestPasswordResetEmail(email: $email)
  }
`,Oe=async t=>(await $(),await h(Bt,{method:"POST",variables:{email:t}}).then(e=>Tt(e)).catch(A)),Ft=`
  mutation RESET_PASSWORD(
    $email: String!
    $resetPasswordToken: String!
    $newPassword: String!
  ) {
    resetPassword(
      email: $email
      resetPasswordToken: $resetPasswordToken
      newPassword: $newPassword
    )
  }
`,Wt=t=>{var o,a,r;let e="";return(o=t==null?void 0:t.errors)!=null&&o.length&&(e=(a=t==null?void 0:t.errors[0])==null?void 0:a.message),{message:e,success:!!((r=t==null?void 0:t.data)!=null&&r.resetPassword)}},Ae=async(t,e,o)=>(await $(),await h(Ft,{method:"POST",variables:{email:t,resetPasswordToken:e,newPassword:o}}).then(a=>Wt(a)).catch(A)),Qt=`
  mutation REVOKE_CUSTOMER_TOKEN {
    revokeCustomerToken {
      result
    }
  }
`,Vt=`
  query VALIDATE_TOKEN {
    customer {
      firstname
    }
  }
`,Kt=`
  query VALIDATE_TOKEN_WITH_GROUP {
    customer {
      firstname
      group {
        uid
      }
    }
  }
`,it=async(t="Authorization",e="Bearer",o=!1)=>{const a=L(f.auth_dropin_user_token);return a?(q(t,`${e} ${a}`),h(o?Kt:Vt).then(async i=>{var u,c,m,_;if(!!!((u=i.errors)!=null&&u.find(d=>{var l;return((l=d.extensions)==null?void 0:l.category)==="graphql-authentication"}))){const d=o?(_=(m=(c=i.data)==null?void 0:c.customer)==null?void 0:m.group)==null?void 0:_.uid:void 0;return await y(d),O.emit("authenticated",!0),!0}return I(f.auth_dropin_user_token),I(f.auth_dropin_firstname),I(f.auth_dropin_lastname),I(f.auth_dropin_admin_session),X(t),await y(),O.emit("authenticated",!1),!1})):(await y(),O.emit("authenticated",!1),!1)},Re=async()=>{const{authHeaderConfig:t}=b.getConfig();return await h(Qt,{method:"POST"}).then(async e=>{const o=Ct(e);if(o!=null&&o.success)await at(t.header);else{const a=`
          ERROR revokeCustomerToken: ${o.message}`;console.error(a),it()}return o}).catch(A)},zt=`
  mutation CONFIRM_EMAIL($email: String!, $confirmation_key: String!) {
    confirmEmail(
      input: { email: $email, confirmation_key: $confirmation_key }
    ) {
      customer {
        email
      }
    }
  }
`,Se=async({customerEmail:t,customerConfirmationKey:e})=>await h(zt,{method:"POST",variables:{email:t,confirmation_key:e}}).catch(A),jt=`
  mutation RESEND_CONFIRMATION_EMAIL($email: String!) {
    resendConfirmationEmail(email: $email)
  }
`,we=async t=>await h(jt,{method:"POST",variables:{email:t}}).catch(A),Jt=`
  mutation CREATE_CUSTOMER_ADDRESS($input: CustomerAddressInput!) {
    createCustomerAddress(input: $input) {
      firstname
    }
  }
`,Ie=async t=>await h(Jt,{method:"POST",variables:{input:t}}).then(e=>{var o;return(o=e.errors)!=null&&o.length?W(e.errors):e.data.createCustomerAddress.firstname||""}).catch(A),Xt=`
  query GET_CUSTOMER_ROLE_PERMISSIONS {
    customer {
      purchase_orders_enabled
      quote_enabled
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
                  children {
                    id
                    text
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;let P=null,N=null;const Yt=t=>{const e={},o=a=>{a.forEach(r=>{var i;e[r.id]=!0,(i=r.children)!=null&&i.length&&o(r.children)})};return o(t),e},Zt=["Magento_PurchaseOrder::all","Magento_PurchaseOrder::view_purchase_orders","Magento_PurchaseOrder::view_purchase_orders_for_subordinates","Magento_PurchaseOrder::view_purchase_orders_for_company","Magento_PurchaseOrder::autoapprove_purchase_order","Magento_PurchaseOrderRule::super_approve_purchase_order","Magento_PurchaseOrderRule::view_approval_rules","Magento_PurchaseOrderRule::manage_approval_rules"],te=["Magento_NegotiableQuote::","Magento_NegotiableQuoteTemplate::"],ee=["Magento_NegotiableQuote::all","Magento_NegotiableQuote::manage","Magento_NegotiableQuote::checkout","Magento_NegotiableQuoteTemplate::all","Magento_NegotiableQuoteTemplate::view_template","Magento_NegotiableQuoteTemplate::manage","Magento_NegotiableQuoteTemplate::generate_quote"],K="Magento_Sales::place_order",oe=t=>(t==null?void 0:t.id)==="MA=="&&Array.isArray(t.permissions)&&t.permissions.length===0,ae=t=>{var e;return(e=t==null?void 0:t.permissions)!=null&&e.length?Yt(t.permissions):{}},re=(t,e)=>{if(e===!0)return t;const o={...t};return Zt.forEach(a=>{o[a]=!1}),o},ne=(t,e)=>{if(e!==!1)return t;const o={...t};return new Set([...ee,...Object.keys(t).filter(r=>te.some(i=>r.startsWith(i)))]).forEach(r=>{o[r]=!1}),o},ie=(t,e)=>{const o=oe(t),a=ae(t),r=re(a,e),n={...{all:!0,...o&&{admin:!0}},...r};return!o&&n[K]===void 0&&Object.keys(a).length===0&&(n[K]=!0),n},ce=async()=>{var t,e,o,a,r,i;try{const n=await h(Xt,{method:"GET"}),u=(e=(t=n.data)==null?void 0:t.customer)==null?void 0:e.role,c=ne(ie(u,(a=(o=n.data)==null?void 0:o.customer)==null?void 0:a.purchase_orders_enabled),(i=(r=n.data)==null?void 0:r.customer)==null?void 0:i.quote_enabled);return P=c,N=null,c}catch(n){throw N=null,n}},z=()=>P?(O.emit("auth/permissions",P),Promise.resolve(P)):(N||(N=ce().then(t=>(O.emit("auth/permissions",t),t))),N),be=()=>{P=null,N=null},se=`
  query GET_ADOBE_COMMERCE_OPTIMIZER_DATA {
    commerceOptimizer {
      priceBookId
    }
  }
`,j=async()=>{const t=await h(se,{method:"GET"}),e=It(t);return O.emit("auth/adobe-commerce-optimizer",e),e};export{k as E,ft as F,be as _resetCache,p as c,b as config,Se as confirmEmail,ge as createCustomer,Ie as createCustomerAddress,h as fetchGraphQl,j as getAdobeCommerceOptimizerData,Te as getAttributesForm,Ee as getConfig,Gt as getCustomerData,z as getCustomerRolePermissions,Ce as getCustomerToken,nt as getStoreConfig,G as initialize,ot as p,X as removeFetchGraphQlHeader,Oe as requestPasswordResetEmail,we as resendConfirmationEmail,Ae as resetPassword,Re as revokeCustomerToken,fe as setEndpoint,q as setFetchGraphQlHeader,he as setFetchGraphQlHeaders,St as t,it as verifyToken};
//# sourceMappingURL=api.js.map
