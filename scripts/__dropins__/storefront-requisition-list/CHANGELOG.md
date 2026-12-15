# @dropins/storefront-requisition-list

## 2.1.0-alpha-20261202114453-c0546a1

### Minor Changes

- 8e0eee4: Load containers through the consolidated `containers.js` bundle
  instead of each container's individual entry point. This replaces one request
  per container with a single request, which reduces request pressure on EDS.
  The per-container entry points remain available for backwards compatibility.
- d345769: Add reusable page and full-list product-data loading with bounded
  enrichment, progress, cancellation and structured warnings. Reuse it for
  paginated list loading and refreshes, and preserve absent configurable prices
  instead of manufacturing zero prices.
- 86e108a: Add full-list print preparation, isolated print layout, bounded image
  readiness and cancellation cleanup. Render selected configurable, bundle and
  customizable options beneath the SKU in the shared screen table and print
  layout.

  Align printed prices, discounts and subtotals with the existing list-view
  pricing rules through a shared renderer. Authoritative configured-line pricing
  remains pending USF-4546; the interim implementation retains existing screen
  limitations.

  Offer explicit delayed recovery for print operations whose completion events
  never arrive, without automatically removing content from an open print
  dialog.

- 0baa70c: Add full-list CSV export to the owner-view requisition list header,
  with abortable pagination, preserved parent SKUs and duplicate lines,
  localized loading/error feedback, and UTF-8 downloads compatible with Order by
  SKU.

### Patch Changes

- c0546a1: Use bundle selection currency for prices and subtotals in both the
  list view and print layout. Bundles without an exact supplemental catalog
  price no longer default to USD when their selection amounts are denominated in
  another currency. This does not infer a configured price from a catalog price
  range.

## 2.0.1

### Patch Changes

- 5094b6d: Migrate development tooling to Elsie v3 and pnpm, and upgrade shared
  workflows to v7.

## 2.0.1-beta.0

### Patch Changes

- 5094b6d: Migrate development tooling to Elsie v3 and pnpm, and upgrade shared
  workflows to v7.

## 2.0.0

### Major Changes

- 974d998: feat: add public requisition list sharing

  Requisition lists can now be marked public, generating a shareable link that
  does not require sign-in, gated by store config.

  - Adds `requisition_list_public_sharing_enabled`,
    `requisition_list_public_share_link_validity_days`,
    `requisition_list_public_share_max_recipients` and
    `requisition_list_public_share_storefront_path` to `getStoreConfig`, with a
    backward-compatible fallback for backends that don't yet expose these
    fields. Legacy `"0"`/`"1"` string scalars are normalized to plain
    booleans/numbers.
  - `createRequisitionList` and `updateRequisitionList` accept an `isPublic`
    argument to create or update a list's public sharing status.
  - Adds a "Make Public" / "Make Private" toggle to the requisition list
    detail-view header, shown only when
    `requisition_list_public_sharing_enabled` is enabled.
  - Adds a read-only "Public" status tag to the requisition list grid rows and
    the detail-view header when a list is public.
  - Adds a "Make this requisition list public" checkbox to `RequisitionListForm`
    when creating or renaming a list, under the same config flag.
  - Toggle controls expose `aria-pressed` for accessibility.

### Minor Changes

- 974d998: feat: share public requisition lists via email and let recipients add
  items to cart

  - Public lists can be shared with arbitrary email addresses or a reusable
    public link, independently of company-only sharing.
  - Adds `getPublicRequisitionList`, `getPublicRequisitionListToken`,
    `sharePublicRequisitionList`, and `addPublicRequisitionListItemsToCart`
    APIs.
  - `SharedRequisitionList` accepts `isPublic`, `getCartId`, and `onCartUpdated`
    for guest/customer public previews with item selection, pagination, and
    add-to-cart actions. Public recipients cannot import the list.
  - `ShareRequisitionListContent` switches to a free-text email field and the
    owner's public token when sharing a public list.
  - The public email field validates each address and enforces the configured
    max-recipients limit as soon as it's exceeded, rather than waiting for all
    addresses to be well-formed first.
  - Submitting a share (public or private) now shows an inline spinner in place
    of the email field/Submit button instead of a full-modal overlay, keeping
    the already-generated share link visible and consistent between both flows.

- 974d998: feat: link product name/image to the PDP on the public share preview

  - `GET_PUBLIC_REQUISITION_LIST_QUERY` now fetches `url_key` for each item's
    product.
  - `SharedRequisitionList` accepts a new optional `routeProduct` prop
    (`(urlKey: string, sku: string) => string`) used to build the PDP link. The
    `sku` passed is the resolved variant sku (same one shown in the SKU column),
    not the parent sku, so configurable items link to the correct variant.
    Product name/image render as a link when both `routeProduct` and the item's
    `urlKey` are available, and fall back to plain text/image otherwise.

## 2.0.0-beta.0

### Major Changes

- 960083f: feat: add public requisition list sharing

  Requisition lists can now be marked public, generating a shareable link that
  does not require sign-in, gated by store config.

  - Adds `requisition_list_public_sharing_enabled`,
    `requisition_list_public_share_link_validity_days`,
    `requisition_list_public_share_max_recipients` and
    `requisition_list_public_share_storefront_path` to `getStoreConfig`, with a
    backward-compatible fallback for backends that don't yet expose these
    fields. Legacy `"0"`/`"1"` string scalars are normalized to plain
    booleans/numbers.
  - `createRequisitionList` and `updateRequisitionList` accept an `isPublic`
    argument to create or update a list's public sharing status.
  - Adds a "Make Public" / "Make Private" toggle to the requisition list
    detail-view header, shown only when
    `requisition_list_public_sharing_enabled` is enabled.
  - Adds a read-only "Public" status tag to the requisition list grid rows and
    the detail-view header when a list is public.
  - Adds a "Make this requisition list public" checkbox to `RequisitionListForm`
    when creating or renaming a list, under the same config flag.
  - Toggle controls expose `aria-pressed` for accessibility.

### Minor Changes

- 0654436: feat: share public requisition lists via email and let recipients add
  items to cart

  - Public lists can be shared with arbitrary email addresses or a reusable
    public link, independently of company-only sharing.
  - Adds `getPublicRequisitionList`, `getPublicRequisitionListToken`,
    `sharePublicRequisitionList`, and `addPublicRequisitionListItemsToCart`
    APIs.
  - `SharedRequisitionList` accepts `isPublic`, `getCartId`, and `onCartUpdated`
    for guest/customer public previews with item selection, pagination, and
    add-to-cart actions. Public recipients cannot import the list.
  - `ShareRequisitionListContent` switches to a free-text email field and the
    owner's public token when sharing a public list.
  - The public email field validates each address and enforces the configured
    max-recipients limit as soon as it's exceeded, rather than waiting for all
    addresses to be well-formed first.
  - Submitting a share (public or private) now shows an inline spinner in place
    of the email field/Submit button instead of a full-modal overlay, keeping
    the already-generated share link visible and consistent between both flows.

- 7c93cc8: feat: link product name/image to the PDP on the public share preview

  - `GET_PUBLIC_REQUISITION_LIST_QUERY` now fetches `url_key` for each item's
    product.
  - `SharedRequisitionList` accepts a new optional `routeProduct` prop
    (`(urlKey: string, sku: string) => string`) used to build the PDP link. The
    `sku` passed is the resolved variant sku (same one shown in the SKU column),
    not the parent sku, so configurable items link to the correct variant.
    Product name/image render as a link when both `routeProduct` and the item's
    `urlKey` are available, and fall back to plain text/image otherwise.

## 1.5.1

### Patch Changes

- d681e53: Bumped SDK Elsie beta version. Bumped preact library version.

## 1.5.1-beta.0

### Patch Changes

- d681e53: Bumped SDK Elsie beta version. Bumped preact library version.

## 1.5.0

### Minor Changes

- f3b5b17: fix: display variant-specific SKU, options, price and thumbnail for
  configurable requisition list items

  `ProductListTable` previously showed only the parent product's name/SKU and
  never rendered the selected configurable options (e.g. color, size), and the
  configured product's thumbnail was shown unconditionally, ignoring the
  storefront's "Configurable Product Image" setting used by the cart.

  - Renders the selected configurable options next to the SKU.
  - Adds a `useParentConfigurableThumbnail` prop to `ProductListTable`, driven
    by the new `configurable_thumbnail_source` store config field, so the
    thumbnail is consistent with the cart's admin-configured behavior.
  - Adds a built-in `enrichConfigurableProducts` default (exported from
    `@dropins/storefront-requisition-list`) that resolves the selected variant's
    SKU, price and thumbnail via Catalog Service's `refineProduct`, matching
    selected options by label, so integrators no longer need to implement this
    resolution themselves. Passing a custom `enrichConfigurableProducts` still
    overrides the default.

### Patch Changes

- 4a9f96b: Bump SDK stable versions
- 33ac652: fix: show original and final price in requisition list

  `ProductListTable` previously rendered only the final (discounted) price for
  an item's unit price and subtotal. It now also renders the original price with
  a strikethrough when a discount applies, for simple, configured, and bundle
  products, matching wishlist's price display.

## 1.5.0-beta.1

### Patch Changes

- 4a9f96b: Bump SDK stable versions

## 1.5.0-beta.0

### Minor Changes

- f3b5b17: fix: display variant-specific SKU, options, price and thumbnail for
  configurable requisition list items

  `ProductListTable` previously showed only the parent product's name/SKU and
  never rendered the selected configurable options (e.g. color, size), and the
  configured product's thumbnail was shown unconditionally, ignoring the
  storefront's "Configurable Product Image" setting used by the cart.

  - Renders the selected configurable options next to the SKU.
  - Adds a `useParentConfigurableThumbnail` prop to `ProductListTable`, driven
    by the new `configurable_thumbnail_source` store config field, so the
    thumbnail is consistent with the cart's admin-configured behavior.
  - Adds a built-in `enrichConfigurableProducts` default (exported from
    `@dropins/storefront-requisition-list`) that resolves the selected variant's
    SKU, price and thumbnail via Catalog Service's `refineProduct`, matching
    selected options by label, so integrators no longer need to implement this
    resolution themselves. Passing a custom `enrichConfigurableProducts` still
    overrides the default.

### Patch Changes

- 33ac652: fix: show original and final price in requisition list

  `ProductListTable` previously rendered only the final (discounted) price for
  an item's unit price and subtotal. It now also renders the original price with
  a strikethrough when a discount applies, for simple, configured, and bundle
  products, matching wishlist's price display.

## 1.4.0

### Minor Changes

- f047a2d: feat: add requisition list sharing feature (USF-3911)

  Introduces the ability for authenticated company users to share requisition
  lists with colleagues, either via a generated link or by email. Recipients can
  preview and import the shared list into their own account.

  - Add `shareRequisitionListByToken` and `shareRequisitionListByEmail` APIs to
    generate share links and notify colleagues
  - Add `getSharedRequisitionList` API to preview a shared list by token
    (read-only, sender info included)
  - Add `importSharedRequisitionList` API to copy a shared list into the current
    customer's account
  - Add `ShareRequisitionListContent` component and container with copy-link and
    email recipient selection UI
  - Add `SharedRequisitionList` component and container to preview and import a
    shared requisition list by token and redirect to the list detail page on
    success
  - Extend `useRequisitionListAlert` with `import` action for success/error
    feedback after import
  - Extend `getStoreConfig` with sharing-related store config fields
  - Emit `auth/permissions` in sandbox on login/logout to correctly enable the
    share button for company users
  - Added `SharedRequisitionList` button in sandbox

- 66b8852: Removed the `engines.node` constraint from `package.json`. This
  package targets browser environments exclusively and does not depend on a
  specific Node.js runtime version. The package is now built and distributed
  using Node.js 22 LTS.

### Patch Changes

- c809d65: fix: correct isCompanyUser detection for B2C customers (USF-3911)

  The `auth/permissions` listener now checks specifically for `admin: true` or a
  `Magento_Company::*` key to identify company membership, instead of treating
  any truthy key beyond `all` as proof. This prevents non-company permissions
  from being mistaken for company membership.

  Also aligns the `routeSharedRequisitionList` prop parameter name to
  `relativeUrl` across `RequisitionListHeader` and `RequisitionListView` to
  match `ShareRequisitionListContent`.

- 34b701c: Bump commerce packages to latest stable
- 1877178: Bump @adobe-commerce/elsie to v1.9.0-beta.3

## 1.4.0-beta.2

### Patch Changes

- 1877178: Bump @adobe-commerce/elsie to v1.9.0-beta.3

## 1.4.0-beta.1

### Patch Changes

- c809d65: fix: correct isCompanyUser detection for B2C customers (USF-3911)

  The `auth/permissions` listener now checks specifically for `admin: true` or a
  `Magento_Company::*` key to identify company membership, instead of treating
  any truthy key beyond `all` as proof. This prevents non-company permissions
  from being mistaken for company membership.

  Also aligns the `routeSharedRequisitionList` prop parameter name to
  `relativeUrl` across `RequisitionListHeader` and `RequisitionListView` to
  match `ShareRequisitionListContent`.

## 1.4.0-beta.0

### Minor Changes

- f047a2d: feat: add requisition list sharing feature (USF-3911)

  Introduces the ability for authenticated company users to share requisition
  lists with colleagues, either via a generated link or by email. Recipients can
  preview and import the shared list into their own account.

  - Add `shareRequisitionListByToken` and `shareRequisitionListByEmail` APIs to
    generate share links and notify colleagues
  - Add `getSharedRequisitionList` API to preview a shared list by token
    (read-only, sender info included)
  - Add `importSharedRequisitionList` API to copy a shared list into the current
    customer's account
  - Add `ShareRequisitionListContent` component and container with copy-link and
    email recipient selection UI
  - Add `SharedRequisitionList` component and container to preview and import a
    shared requisition list by token and redirect to the list detail page on
    success
  - Extend `useRequisitionListAlert` with `import` action for success/error
    feedback after import
  - Extend `getStoreConfig` with sharing-related store config fields
  - Emit `auth/permissions` in sandbox on login/logout to correctly enable the
    share button for company users
  - Added `SharedRequisitionList` button in sandbox

- 66b8852: Removed the `engines.node` constraint from `package.json`. This
  package targets browser environments exclusively and does not depend on a
  specific Node.js runtime version. The package is now built and distributed
  using Node.js 22 LTS.

## 1.3.0

### Minor Changes

- 4205285: feat: add Move to List and Copy to List features for requisition list
  items

  - Add `moveItemsBetweenRequisitionLists` API to move items from one
    requisition list to another, removing them from the source and adding to the
    destination
  - Add `copyItemsBetweenRequisitionLists` API to copy items between requisition
    lists, keeping items in the source list
  - Add `RequisitionListPicker` reusable component for selecting a requisition
    list from a scrollable list of cards
  - Add "Move to List" and "Copy to List" bulk action buttons in the requisition
    list view, with modal-based list selection
  - Refactor `RequisitionListSelector` to use `RequisitionListPicker` for
    consistent list selection UX
  - Include destination list name in success alert messages for both move and
    copy operations

- 9fdf4f4: Add an an active class and prop to the **RequisitionListSelector** so
  the button on the PDP page can reflect when the current product is already in
  the requisition list. Both an `active` prop as well as
  `requisition-list-selector--active` class was added. In addition, the
  `activeIcon` was also included should that the developer would like to change
  the button icon once an active state is truthy.
- 98cd3b9: fix: merge user-provided langDefinitions in Provider

  The Provider now imports `config` and uses `deepmerge` to merge user-provided
  `langDefinitions` with the drop-in's bundled defaults before passing them to
  `UIProvider`. This enables label/placeholder overrides via the initializer
  API.

## 1.3.0-beta.0

### Minor Changes

- 4205285: feat: add Move to List and Copy to List features for requisition list
  items

  - Add `moveItemsBetweenRequisitionLists` API to move items from one
    requisition list to another, removing them from the source and adding to the
    destination
  - Add `copyItemsBetweenRequisitionLists` API to copy items between requisition
    lists, keeping items in the source list
  - Add `RequisitionListPicker` reusable component for selecting a requisition
    list from a scrollable list of cards
  - Add "Move to List" and "Copy to List" bulk action buttons in the requisition
    list view, with modal-based list selection
  - Refactor `RequisitionListSelector` to use `RequisitionListPicker` for
    consistent list selection UX
  - Include destination list name in success alert messages for both move and
    copy operations

- 9fdf4f4: Add an an active class and prop to the **RequisitionListSelector** so
  the button on the PDP page can reflect when the current product is already in
  the requisition list. Both an `active` prop as well as
  `requisition-list-selector--active` class was added. In addition, the
  `activeIcon` was also included should that the developer would like to change
  the button icon once an active state is truthy.
- 98cd3b9: fix: merge user-provided langDefinitions in Provider

  The Provider now imports `config` and uses `deepmerge` to merge user-provided
  `langDefinitions` with the drop-in's bundled defaults before passing them to
  `UIProvider`. This enables label/placeholder overrides via the initializer
  API.

## 1.2.0

### Minor Changes

- a23ab81: Replaced API catalog functions with props that must be injected from
  the integration layer

### Patch Changes

- 9dfd6da: Bump adobe-commerce/elsie from 1.8.0-beta.1 to 1.8.0
- 13f4ea9: Add Changesets-based release automation with branch-aware workflows
  (alpha/beta/stable), PR changeset validation, and contributor helper scripts.
- 2f02836: Bump "@adobe-commerce/elsie" from 1.7.0 to 1.8.0-beta.1
- b8e1dbe: Fix RequisitionListSelector Storybook stories:
  WhenRequisitionListIsDisabled now correctly shows disabled behavior via
  loaders and state; WithoutExistingRequisitionLists shows empty lists via
  loader; Docs overview uses iframe isolation (docs.story.inline: false) so all
  stories appear and work correctly together.
- c26676c: fix: merge user-provided langDefinitions in Provider

  The Provider now imports `config` and uses `deepmerge` to merge user-provided
  `langDefinitions` with the drop-in's bundled defaults before passing them to
  `UIProvider`. This enables label/placeholder overrides via the initializer
  API.

## 1.2.0-beta.4

### Patch Changes

- 9dfd6da: Bump adobe-commerce/elsie from 1.8.0-beta.1 to 1.8.0

## 1.2.0-beta.3

### Patch Changes

- 2f02836: Bump "@adobe-commerce/elsie" from 1.7.0 to 1.8.0-beta.1

## 1.2.0-beta.2

### Patch Changes

- c26676c: fix: merge user-provided langDefinitions in Provider

  The Provider now imports `config` and uses `deepmerge` to merge user-provided
  `langDefinitions` with the drop-in's bundled defaults before passing them to
  `UIProvider`. This enables label/placeholder overrides via the initializer
  API.

## 1.2.0-beta.1

### Minor Changes

- a23ab81: Replaced API catalog functions with props that must be injected from
  the integration layer

## 1.1.1-beta.0

### Patch Changes

- 13f4ea9: Add Changesets-based release automation with branch-aware workflows
  (alpha/beta/stable), PR changeset validation, and contributor helper scripts.
- b8e1dbe: Fix RequisitionListSelector Storybook stories:
  WhenRequisitionListIsDisabled now correctly shows disabled behavior via
  loaders and state; WithoutExistingRequisitionLists shows empty lists via
  loader; Docs overview uses iframe isolation (docs.story.inline: false) so all
  stories appear and work correctly together.
