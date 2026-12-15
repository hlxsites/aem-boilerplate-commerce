# Header Block

## Overview

The Header block provides the main navigation and commerce functionality for the site. It includes responsive navigation with dropdown menus, authentication (sign in/sign out), wishlist access, mini cart with lazy loading, and product search with live results. The block handles both desktop and mobile layouts with hamburger menu support and manages various interactive panels.

## Integration

### Block Configuration

No block configuration is read via `readBlockConfig()`. The header uses metadata tags for fragment paths.

### URL Parameters

No URL parameters are directly read by the header block.

### Local Storage

No localStorage keys are used directly by this block. Authentication and cart state are managed through the event bus (`authenticated` event) and cookies (firstname cookie for display name).

### Events

#### Event Listeners

- `events.on('cart/data', callback)` - Updates cart item counter and preloads mini cart fragment when cart data changes (eager loading enabled)
- `events.on('authenticated', callback, { eager: true })` - Updates auth button state (icon vs "Hi, Name") immediately if auth state is already known, or when it resolves. Handled directly in `header.js`

#### Event Emitters

No events are directly emitted by this block. However, it triggers events indirectly through imported modules:
- Mini cart triggers `publishShoppingCartViewEvent()` when opened
- Search triggers product discovery events through the search dropin

### Metadata

The block reads the following metadata tags:

- `nav` - Path to navigation fragment (default: `/nav`)
- `wishlist` - Path to wishlist page (default: `/wishlist`)
- `mini-cart` - Path to mini cart fragment (default: `/mini-cart`)

## Behavior Patterns

### Page Context Detection

- **Desktop Mode**: Navigation with hover-triggered dropdowns (full-width mega menu), overlay background for open sections
- **Mobile Mode**: Hamburger menu opening a 320px drawer with drill-down submenus and a back link, overlay behind the drawer
- **Checkout Pages**: Mini cart button is hidden on `/checkout` path

### Navigation Structure

The header creates three main sections from the nav fragment:
1. **Brand Section**: Logo and brand link
2. **Navigation Sections**: Main menu with dropdown support and submenu structure
3. **Tools Section**: Wishlist, mini cart, search, and authentication controls

#### Dropdown Markup

The dropdown decoration follows the upstream [AEM Boilerplate](https://github.com/adobe/aem-boilerplate) header, extended for Commerce:

- Each top-level item with a nested list gets the `nav-drop` class, and its label is wrapped in a native `<button type="button" aria-expanded>` (upstream).
- The nested list is wrapped in a `.submenu-wrapper` placed right after the button (Commerce). It contains a `.submenu-header` with a `.back-link` button (mobile only), an `h6.submenu-title`, and the list.
- The open state lives only on the button: `button[aria-expanded='true'] + .submenu-wrapper` drives visibility in CSS for both desktop and mobile.
- On desktop, `#nav` has no `aria-expanded` attribute (upstream); on mobile it reflects whether the drawer is open.

### User Interaction Flows

#### Navigation
1. **Desktop**: Hovering an item opens its dropdown and shows the overlay. Hovering a non-dropdown item, leaving the nav, or opening search closes it. A pointer click on an open dropdown keeps it open
2. **Mobile**: Tapping the hamburger opens the drawer with all submenus collapsed. Tapping anywhere on a category row, including its arrow, opens that category's drill-down panel. Only one panel can open at a time. The back link (or tapping a non-interactive area of the panel) returns to the category list
3. **Keyboard Navigation**: Dropdown buttons are reachable with Tab. Enter/Space toggle the dropdown and its overlay on desktop. Escape closes the open dropdown (desktop) or the drawer (mobile)
4. **Focus Management**: Escape returns focus to the dropdown button (desktop) or the hamburger (mobile). Opening a mobile panel focuses the back link and takes the covered category rows out of the tab order. The back link returns focus to its category button. Moving focus outside the nav closes any open dropdown

#### Wishlist
1. Users click wishlist button to navigate to wishlist page
2. Button is always visible in the tools section

#### Mini Cart
1. **Lazy Loading**: Mini cart fragment loads on first interaction or when cart contains items
2. **Cart Counter**: Displays total quantity badge when items are in cart
3. **Panel Toggle**: Click cart button to open/close mini cart panel
4. **Auto-preload**: If cart data exists, mini cart fragment preloads automatically
5. **Analytics**: Publishes shopping cart view event when opened

#### Search
1. **Lazy Loading**: Search functionality loads on first click
2. **Live Search**: Shows results after typing 3 characters with 4 results displayed
3. **Product Links**: Each result links to product detail page
4. **View All**: Footer button links to full search results page
5. **Form Submit**: Enter key navigates to search results page
6. **Panel Close**: Click outside or Escape key closes search panel

#### Authentication
1. **Sign In Flow**:
   - Auth button DOM and initial state are set up in `header.js` at decoration time — no extra request
   - `renderAuth.js` is fetched lazily only on first panel open (unauthenticated users) or mobile Account link click
   - Desktop: SignIn dropin renders inside the panel on first open
   - Mobile: full AuthCombine modal (sign in / sign up / reset password) opens on Account link click
   - On successful login, page automatically reloads to ensure all components reflect the authenticated state
2. **Sign Out Flow**:
   - Authenticated users see account menu with logout button
   - Logout revokes token asynchronously, then either redirects to a specific page or reloads the current page
   - Special redirects on logout: checkout → cart, customer pages → login, order details → home
   - All other pages simply reload to reflect the logged-out state
3. **User Display**: Button reflects auth state via `events.on('authenticated', ..., { eager: true })` — shows "Hi, {firstname}" when authenticated, SVG icon otherwise. Authenticated users opening the panel incur no additional network request

#### Seller Assisted Buying Banner
1. **Display Conditions**: Banner appears when user is authenticated and `auth_dropin_admin_session` cookie is present
2. **Session Information**: Displays customer name (bold) and website name from store config
3. **Store Config Caching**: Fetches store config from sessionStorage if available, otherwise calls API and caches result
4. **Close Session**: Button revokes customer token and redirects to home page
5. **Event Handling**: Automatically removes banner when authentication state changes or admin session cookie is cleared
6. **Error Handling**: Gracefully handles JSON parse errors and API failures with console warnings

### State Management

#### Panel Loading States
- Panels use `data-loaded`, `data-loading`, and `data-pending-toggle` attributes
- Loading indicator shows via `aria-busy` attribute on buttons
- Pending toggles queue up during loading and execute after completion

#### Responsive Behavior
- Media query breakpoint at 900px switches between desktop and mobile modes
- Window resize closes the mobile drawer, collapses all dropdowns, and hides the overlay
- Overlay visibility managed based on navigation state and viewport size

### Error Handling

- **Fragment Loading**: If nav fragment fails to load, block handles gracefully
- **Metadata Fallbacks**: Uses default paths when metadata is not specified
- **Panel Loading Errors**: Caught in withLoadingState wrapper, sets loading state to false
- **Image Rendering**: Delegates to AEM Assets image rendering with fallback support
- **Search Errors**: Handled by product discovery dropin container
- **Network Failures**: Authentication and cart operations handle network errors through dropins

## Files

- `header.js` - Main block logic, navigation setup, and tool integrations including auth button and panel skeleton
- `header.css` - Styles for navigation, panels, and responsive layouts
- `renderAuth.js` - Lazy auth module: exports `initSignIn` (desktop SignIn dropin) and `openAuthModal` (mobile AuthCombine modal). Only fetched on first user interaction with the auth button
- `renderSellerAssistedBuyingBanner.js` - Banner component for seller assisted buying sessions with session management

