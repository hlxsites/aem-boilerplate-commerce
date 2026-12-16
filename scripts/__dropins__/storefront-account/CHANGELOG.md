# @dropins/storefront-account

## 4.3.0-preview-20261216174329-e5247fa

### Minor Changes

- 06d9773: Load containers through the consolidated `containers.js` bundle
  instead of each container's individual entry point. This replaces one request
  per container with a single request, which reduces request pressure on EDS.
  The per-container entry points remain available for backwards compatibility.
- baddd6d: Add authenticated customer review history and an accessible
  ProductReviews container with presentational list and complete
  ProductReviewDetails components, a data hook, SDK controls/stars, and an
  optional detail slot. Customer history and details work without the
  Ratings/Reviews drop-in. Temporarily use the supported deprecated product
  reference for product context and host-owned product routing. Use the
  StarRating-capable SDK alpha.

  Expose normalized product review merchant enablement through the existing
  getStoreConfig API so hosts can gate account reviews without a separate
  GraphQL query or a Ratings/Reviews dependency.

  Align review list and detail typography, headers, dividers, and cards with the
  other Account views. Add a minified Recent reviews summary with configurable
  page size and host-owned View all reviews routing for the Account landing
  page. Label the review's calculated average and the customer's individual
  criterion ratings inline with their stars, with localized personal-rating
  labels.

  Always request merchant-approved customer reviews with the server-side status
  filter, preserving approved-only pagination for full and minified views.
  Require backend support for the filter rather than falling back to unfiltered
  history.

  Prepare review dates during model transformation with the shared formatter's
  default locale, preserving the raw timestamp and UTC calendar-day validation.
  Keep unavailable-date text in UI translations rather than using translations
  to configure the date locale. Derive default display dates after resolving
  custom timestamp overrides, while preserving explicit display-date overrides,
  including null.

  Expose customer review fields through the shared GraphQL fragment barrel for
  customization, and keep review model exports in the model barrel.

### Patch Changes

- d0c963a: Add pagination and `fetchAll` support to `getCompanyAddressBook` and
  paginate B2B company addresses in the `Addresses` container so companies with
  more than 20 addresses can view and select all addresses across Account,
  Checkout, and Negotiable Quotes.

## 4.2.1

### Patch Changes

- 3e02bc3: Fix the saved-address selection radio buttons not being announced
  with the section they belong to (e.g. "Shipping address" vs "Billing
  address"). Added `role="radiogroup"` and `aria-labelledby` to the container,
  reusing the existing hidden label.
- b046a64: Migrate development and Cypress tooling to pnpm 11.28.1 and upgrade
  Elsie to v3 with updated shared configs and test APIs. Upgrade shared
  storefront workflows to v7 for pnpm-only CI and formatting checks. Configure a
  native pre-commit hook to format and re-stage staged files without additional
  hook dependencies. Use Elsie's shared Storybook APIs and Cypress ESLint preset
  from the latest v3 alpha.

## 4.2.1-beta.0

### Patch Changes

- 3e02bc3: Fix the saved-address selection radio buttons not being announced
  with the section they belong to (e.g. "Shipping address" vs "Billing
  address"). Added `role="radiogroup"` and `aria-labelledby` to the container,
  reusing the existing hidden label.
- b046a64: Migrate development and Cypress tooling to pnpm 11.28.1 and upgrade
  Elsie to v3 with updated shared configs and test APIs. Upgrade shared
  storefront workflows to v7 for pnpm-only CI and formatting checks. Configure a
  native pre-commit hook to format and re-stage staged files without additional
  hook dependencies. Use Elsie's shared Storybook APIs and Cypress ESLint preset
  from the latest v3 alpha.

## 4.2.0

## 4.2.0-beta.1

### Patch Changes

- ec86d13: fix(AddressForm): restore independent default shipping and billing
  checkboxes outside the company address book. The single-default rule
  introduced with the company address book was applied to the shared form hook
  and to the B2C create-mode defaults, so a personal address could no longer be
  both the default shipping and the default billing address, and only one
  checkbox was preselected on create. The company address book keeps its single
  address type selection unchanged.
- ec86d13: fix(AddressForm): place the save checkbox at the end of the form with
  CSS instead of a computed grid row. The previous effect read the form's
  `grid-template-rows` and pinned `.account-address-form--saveAddressBook` to
  `rows - 1`, which only matched the field set it was written against; a store
  with an extra address attribute such as VAT pushed that attribute below the
  checkbox. The checkbox now spans both columns on its own row, so the field
  order follows the address attributes returned by the backend.
- ec86d13: fix(Addresses): stop preselecting an address when the caller has none
  and selection is locked to company addresses. `defaultSelectAddressId: 0`
  means the caller holds no address; without the lock it opens the new-address
  form, but with the lock that branch was skipped entirely and the first card in
  the list was highlighted instead. A negotiable quote with no shipping address
  therefore rendered a selected address it did not hold, and the caller refused
  to write it back, so the choice silently did nothing until the customer
  clicked the card themselves. A locked selection now leaves the list unselected
  and reports the selection as invalid, the same way it already did when the
  list is empty.
- ec86d13: fix(Addresses): restore opening the new-address form when
  `defaultSelectAddressId` is `0`. The company address book work replaced that
  behaviour with preselecting the first address in the list, which claims a
  selection the caller never made — a negotiable quote, for example, stores its
  shipping address as a copy with no id to match, so every page load highlighted
  an address the quote does not hold.

## 4.2.0-beta.0

### Minor Changes

- 81b291b: Add configurable order history search by order number, product name,
  or SKU.
- 21ac4d5: Add `getCompanyAddressBookConfig` for reading the company address
  book configuration without requesting address data, and export the company
  address book permission constants as `COMPANY_ADDRESS_PERMISSIONS`
- 21ac4d5: The Addresses and AddressForm containers now support company address
  books. When B2B is enabled, the customer belongs to a company, and the
  company's address book is enabled, both containers switch from the personal
  customer address flow to company address operations. B2C behavior is
  unchanged, and any failure to resolve company context or company endpoints
  falls back to the personal address flow.

  - Full company address CRUD from the account address book: list, create, edit,
    delete, and set default.
  - Role-based permission gating. The customer's company role ACL is resolved
    into six capabilities (access address book, view, create, edit, delete, set
    default) and enforced throughout the UI: no view access hides the list,
    missing create/edit rights replace the form with a no-permission notice, and
    unavailable card actions and modal confirmations are hidden or disabled.
  - B2B address semantics. A company address is either shipping or billing and
    carries a single "default" flag, rather than B2C's separate default shipping
    and billing flags. The form exposes mutually exclusive B2B checkboxes,
    freezes the address type when editing, and blocks setting one address as
    default for both types.
  - New contextMode prop (addressBook or checkout) separates the two usages. In
    checkout, permissions are not enforced, addresses are filtered to the
    requested type, and selecting "new address" is locked when the company
    disallows custom shipping addresses.
  - Address nicknames are now supported in the form, data transforms, and
    address cards — for B2C addresses as well.
  - New API methods: getCompanyAddressBook, createCompanyAddress,
    updateCompanyAddress, deleteCompanyAddress, setDefaultCompanyAddress,
    getCustomerCompanyContext, and getCustomerRolePermissions.
  - New i18n keys under Account.AddressForm for the B2B checkbox labels and the
    permission/default-address notifications.

  No breaking changes. All new container props are optional, and containers
  behave exactly as before when B2B is not enabled.

### Patch Changes

- c92a274: Accessibility fixes (WCAG 2.2):

  - Add descriptive `aria-label` to Edit and Change password buttons (2.4.6)
  - Add `scroll-margin` to password fields and toggle buttons (2.4.11)
  - Add `scroll-margin` to View address list button (2.4.11)
  - Add `scroll-margin` to address form inputs and pickers (2.4.11)

- e89fc34: Add an accessible clear button to customer order search.
- 42a521f: fix(AddressesWrapper, OrdersListWrapper): announce loading states to
  screen readers via a persistent live region instead of a skeleton loader that
  mounts and unmounts with the content (WCAG 4.1.3)
- 672e128: Accessibility fixes for Customer Orders list:

  - Fix date picker announcing `orderDatePicker` instead of visible label (WCAG
    2.5.3)
  - Fix order action link obscured on keyboard navigation (WCAG 2.4.11)
  - Use semantic `<ul>/<li>` for ordered product details (WCAG 1.3.1)

- 73ee059: Fix broken border-radius selector for "Use a different address"
  button
- 0fbbf64: Adds AGENTS.MD File used for guidance for AI coding agents

## 4.1.0

### Minor Changes

- b3826fd: Begin next development cycle

### Patch Changes

- 9afe8a2: fix(AddressesWrapper): show keyboard focus indicator on the "use a
  different address" radio option (WCAG 2.4.7)
- 7f35291: fix(AddressesWrapper): mark address section title as a heading (WCAG
  2.4.6) and align the "use a different address" radio's accessible name with
  its visible text (WCAG 2.5.3)
- 0e45792: Fix incorrect and missing `autocomplete` attributes on form fields
  (WCAG 1.3.5).

  The first name, last name, and email fields on the customer account and
  addresses forms were missing an `autocomplete` attribute entirely; they now
  use `given-name`, `family-name`, and `email` respectively.

  The current password, new password, and confirm password fields on the change
  password form, and the password confirmation field shown when changing the
  account email, used invalid `autocomplete` values (`currentPassword`,
  `newPassword`, `confirmPassword`, `password`, none of which are valid HTML5
  tokens). They now use the correct `current-password` / `new-password` values.

  This helps browsers and assistive technology correctly identify the purpose of
  each field, making autofill and form-filling easier for everyone, including
  people using screen readers or who have difficulty typing.

- 660a316: Fix visual heading text not marked as heading across orders,
  addresses, payment methods and customer information sections
- 952c2ec: Bump SDK stable versions

## 4.1.0-beta.1

### Patch Changes

- 952c2ec: Bump SDK stable versions

## 4.1.0-beta.0

### Minor Changes

- b3826fd: Begin next development cycle

### Patch Changes

- 9afe8a2: fix(AddressesWrapper): show keyboard focus indicator on the "use a
  different address" radio option (WCAG 2.4.7)
- 7f35291: fix(AddressesWrapper): mark address section title as a heading (WCAG
  2.4.6) and align the "use a different address" radio's accessible name with
  its visible text (WCAG 2.5.3)
- 0e45792: Fix incorrect and missing `autocomplete` attributes on form fields
  (WCAG 1.3.5).

  The first name, last name, and email fields on the customer account and
  addresses forms were missing an `autocomplete` attribute entirely; they now
  use `given-name`, `family-name`, and `email` respectively.

  The current password, new password, and confirm password fields on the change
  password form, and the password confirmation field shown when changing the
  account email, used invalid `autocomplete` values (`currentPassword`,
  `newPassword`, `confirmPassword`, `password`, none of which are valid HTML5
  tokens). They now use the correct `current-password` / `new-password` values.

  This helps browsers and assistive technology correctly identify the purpose of
  each field, making autofill and form-filling easier for everyone, including
  people using screen readers or who have difficulty typing.

- 660a316: Fix visual heading text not marked as heading across orders,
  addresses, payment methods and customer information sections

## 4.0.0

### Major Changes

- dd20d14: Add support for Seller Assisted Buying feature that allows store
  administrators to place orders on behalf of customers. Orders placed by
  administrators are marked with a visible "Order placed by an administrator"
  label on the order details page. The feature also integrates with order
  comments to track admin actions and provide a history of administrative
  assistance throughout the order lifecycle.

### Minor Changes

- 2ced9f4: Removed the `engines.node` constraint from `package.json`. This
  package targets browser environments exclusively and does not depend on a
  specific Node.js runtime version. The package is now built and distributed
  using Node.js 22 LTS.

### Patch Changes

- bc7c440: Fix .elsie.js import path for fragments
- c36188c:
- e5b4aa0: Bump to StorefrontSDK stable version
- 76482fa: Bump @adobe-commerce/elsie to v1.9.0-beta.3

## 4.0.0-beta.4

### Patch Changes

- e5b4aa0: Bump to StorefrontSDK stable version

## 4.0.0-beta.3

### Patch Changes

- bc7c440: Fix .elsie.js import path for fragments

## 4.0.0-beta.2

### Patch Changes

- 76482fa: Bump @adobe-commerce/elsie to v1.9.0-beta.3

## 4.0.0-beta.0

### Major Changes

- dd20d14: Add support for Seller Assisted Buying feature that allows store
  administrators to place orders on behalf of customers. Orders placed by
  administrators are marked with a visible "Order placed by an administrator"
  label on the order details page. The feature also integrates with order
  comments to track admin actions and provide a history of administrative
  assistance throughout the order lifecycle.

### Minor Changes

- 2ced9f4: Removed the `engines.node` constraint from `package.json`. This
  package targets browser environments exclusively and does not depend on a
  specific Node.js runtime version. The package is now built and distributed
  using Node.js 22 LTS.

## 3.3.0

### Minor Changes

- 573f3e7: Add fieldIdPrefix prop support to the Addresses container
- 98d4563: Adds stored payment methods to My Account: customers can see saved
  cards (and similar methods), remove a stored method, and optionally filter by
  payment method code. Data comes from GraphQL (getCustomerPaymentTokens,
  deletePaymentToken) or from the event bus when tokens are already on the
  client. The UI reuses and extends PaymentCard, introduces PaymentMethods /
  PaymentMethodsWrapper, and includes Storybook, html-host, and unit test
  coverage across API, transforms, hooks, fixtures, and containers.
- 3cbdd4f: Adds a confirmation step before removing a stored payment method in
  My Account: choosing Remove opens a PaymentModal with copy and a preview of
  the card; Cancel closes without deleting, and Remove confirms and runs the
  existing delete flow (deletePaymentToken via removeToken). Introduces
  PaymentModal (component, styles, Storybook, and tests), wires
  PaymentMethodsWrapper to pending-removal state, extends payment card modal
  props and English strings, and adds unit tests for the modal and delete
  confirmation behavior.
- 01c919b: Add a new component for a Payment Card

## 3.3.0-beta.0

### Minor Changes

- 573f3e7: Add fieldIdPrefix prop support to the Addresses container
- 98d4563: Adds stored payment methods to My Account: customers can see saved
  cards (and similar methods), remove a stored method, and optionally filter by
  payment method code. Data comes from GraphQL (getCustomerPaymentTokens,
  deletePaymentToken) or from the event bus when tokens are already on the
  client. The UI reuses and extends PaymentCard, introduces PaymentMethods /
  PaymentMethodsWrapper, and includes Storybook, html-host, and unit test
  coverage across API, transforms, hooks, fixtures, and containers.
- 3cbdd4f: Adds a confirmation step before removing a stored payment method in
  My Account: choosing Remove opens a PaymentModal with copy and a preview of
  the card; Cancel closes without deleting, and Remove confirms and runs the
  existing delete flow (deletePaymentToken via removeToken). Introduces
  PaymentModal (component, styles, Storybook, and tests), wires
  PaymentMethodsWrapper to pending-removal state, extends payment card modal
  props and English strings, and adds unit tests for the modal and delete
  confirmation behavior.
- 01c919b: Add a new component for a Payment Card

## 3.2.1

### Patch Changes

- b47c3b4: Fix customer **select/dropdown custom attributes** end-to-end: extend
  `GET_CUSTOMER` with `AttributeSelectedOptions` / `selected_options`, map those
  values in `transformCustomer`, and prefer field `defaultValue` over option
  `isDefault` in `FormInputs` selects.

  Fix **date-only** strings in `formatDateToLocale` so calendar days do not
  shift by timezone (ISO `YYYY-MM-DD` formatted with UTC; optional whitespace
  trimmed).

## 3.2.0

### Minor Changes

- d6e93e0: This PR adds `orderTime` to `OrderModel`. This is required to show
  order date and time in OrdersListCard. By default, only date is displayed.

  To show the date and the time, there is a new slot implemented
  (`OrdersListOrderTime`). To use it, it needs to be added to block in
  Boilerplate, like in the following example:

  ```javascript
  (...)
      OrdersListOrderTime: (ctx) => {
            const container = document.createElement('p');
            const tpl = `${ctx.deliveryDateText} ${ctx.orderDate} ${ctx.orderTime}`;
            container.append(tpl);
            ctx.replaceWith(container);
      },
  (...)
  ```

- 68f5eda: Enable CustomerOrder GraphQL fragment extension

### Patch Changes

- 4d27653: Bump "@adobe-commerce/elsie" from 1.7.0 to 1.8.0-beta.1
- d8a9db4: Bump build-tools version
- b4c01f1: Add Changesets-based release automation with branch-aware workflows
  (alpha/beta/stable), PR changeset validation, and contributor helper scripts.
- 63456fd: Bump adobe-commerce/elsie from 1.8.0-beta.1 to 1.8.0

## 3.2.0-beta.3

### Patch Changes

- 63456fd: Bump adobe-commerce/elsie from 1.8.0-beta.1 to 1.8.0

## 3.2.0-beta.2

### Patch Changes

- 4d27653: Bump "@adobe-commerce/elsie" from 1.7.0 to 1.8.0-beta.1

## 3.2.0-beta.1

### Patch Changes

- d8a9db4: Bump build-tools version

## 3.2.0-beta.0

### Minor Changes

- d6e93e0: This PR adds `orderTime` to `OrderModel`. This is required to show
  order date and time in OrdersListCard. By default, only date is displayed.

  To show the date and the time, there is a new slot implemented
  (`OrdersListOrderTime`). To use it, it needs to be added to block in
  Boilerplate, like in the following example:

  ```javascript
  (...)
      OrdersListOrderTime: (ctx) => {
            const container = document.createElement('p');
            const tpl = `${ctx.deliveryDateText} ${ctx.orderDate} ${ctx.orderTime}`;
            container.append(tpl);
            ctx.replaceWith(container);
      },
  (...)
  ```

- 68f5eda: Enable CustomerOrder GraphQL fragment extension

### Patch Changes

- b4c01f1: Add Changesets-based release automation with branch-aware workflows
  (alpha/beta/stable), PR changeset validation, and contributor helper scripts.
