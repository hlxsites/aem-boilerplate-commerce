// Drop-in Tools
import { events } from '@dropins/tools/event-bus.js';
import { getCookie } from '@dropins/tools/lib.js';

import { tryRenderAemAssetsImage } from '@dropins/tools/lib/aem/assets.js';
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import {
  fetchPlaceholders,
  getProductLink,
  rootLink,
  CUSTOMER_ACCOUNT_PATH,
  CUSTOMER_LOGIN_PATH,
} from '../../scripts/commerce.js';

import { hasCoreEndpoint } from '../../scripts/endpoints.js';

// media query match that indicates mobile/tablet width
const isDesktop = window.matchMedia('(min-width: 900px)');

const labels = await fetchPlaceholders();

const overlay = document.createElement('div');
overlay.classList.add('overlay');
document.querySelector('header').insertAdjacentElement('afterbegin', overlay);

function closeOnEscape(e) {
  if (e.code === 'Escape') {
    const nav = document.getElementById('nav');
    const navSections = nav.querySelector('.nav-sections');
    if (!navSections) return;
    const navSectionExpanded = navSections.querySelector('[aria-expanded="true"]');
    if (navSectionExpanded && isDesktop.matches) {
      toggleAllNavSections(navSections);
      overlay.classList.remove('show');
      navSectionExpanded.focus();
    } else if (!isDesktop.matches) {
      toggleMenu(nav, navSections);
      overlay.classList.remove('show');
      nav.querySelector('button').focus();
      const navWrapper = document.querySelector('.nav-wrapper');
      navWrapper.classList.remove('active');
    }
  }
}

function closeOnFocusLost(e) {
  const nav = e.currentTarget;
  if (!nav.contains(e.relatedTarget)) {
    const navSections = nav.querySelector('.nav-sections');
    if (!navSections) return;
    const navSectionExpanded = navSections.querySelector('[aria-expanded="true"]');
    if (navSectionExpanded && isDesktop.matches) {
      toggleAllNavSections(navSections, false);
      overlay.classList.remove('show');
    } else if (!isDesktop.matches) {
      toggleMenu(nav, navSections, true);
    }
  }
}

function openOnKeydown(e) {
  const focused = document.activeElement;
  const isNavDrop = focused.className === 'nav-drop';
  if (isNavDrop && (e.code === 'Enter' || e.code === 'Space')) {
    const dropExpanded = focused.getAttribute('aria-expanded') === 'true';
    toggleAllNavSections(focused.closest('.nav-sections'));
    focused.setAttribute('aria-expanded', dropExpanded ? 'false' : 'true');
  }
}

function focusNavSection() {
  document.activeElement.addEventListener('keydown', openOnKeydown);
}

/**
 * Toggles all nav sections
 * @param {Element} sections The container element
 * @param {Boolean} expanded Whether the element should be expanded or collapsed
 */
function toggleAllNavSections(sections, expanded = false) {
  if (!sections) return;
  sections
    .querySelectorAll('.nav-sections .default-content-wrapper > ul > li')
    .forEach((section) => {
      section.setAttribute('aria-expanded', expanded);
    });
}

/**
 * Toggles the entire nav
 * @param {Element} nav The container element
 * @param {Element} navSections The nav sections within the container element
 * @param {*} forceExpanded Optional param to force nav expand behavior when not null
 */
function toggleMenu(nav, navSections, forceExpanded = null) {
  const expanded = forceExpanded !== null ? !forceExpanded : nav.getAttribute('aria-expanded') === 'true';
  const button = nav.querySelector('.nav-hamburger button');
  document.body.style.overflowY = expanded || isDesktop.matches ? '' : 'hidden';
  nav.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  toggleAllNavSections(navSections, expanded || isDesktop.matches ? 'false' : 'true');
  button.setAttribute(
    'aria-label',
    expanded ? (labels.Global?.OpenNavigation ?? 'Open navigation') : (labels.Global?.CloseNavigation ?? 'Close navigation'),
  );
  // enable nav dropdown keyboard accessibility
  if (navSections) {
    const navDrops = navSections.querySelectorAll('.nav-drop');
    if (isDesktop.matches) {
      navDrops.forEach((drop) => {
        if (!drop.hasAttribute('tabindex')) {
          drop.setAttribute('tabindex', 0);
          drop.addEventListener('focus', focusNavSection);
        }
      });
    } else {
      navDrops.forEach((drop) => {
        drop.classList.remove('active');
        drop.removeAttribute('tabindex');
        drop.removeEventListener('focus', focusNavSection);
      });
    }
  }

  // enable menu collapse on escape keypress
  if (!expanded || isDesktop.matches) {
    // collapse menu on escape press
    window.addEventListener('keydown', closeOnEscape);
    // collapse menu on focus lost
    nav.addEventListener('focusout', closeOnFocusLost);
  } else {
    window.removeEventListener('keydown', closeOnEscape);
    nav.removeEventListener('focusout', closeOnFocusLost);
  }
}

const subMenuHeader = document.createElement('div');
subMenuHeader.classList.add('submenu-header');
subMenuHeader.innerHTML = `<h5 class="back-link">${labels.Global?.AllCategories ?? 'All Categories'}</h5><hr />`;

/**
 * Sets up the submenu
 * @param {navSection} navSection The nav section element
 */
function setupSubmenu(navSection) {
  if (navSection.querySelector('ul')) {
    let label;
    if (navSection.childNodes.length) {
      [label] = navSection.childNodes;
    }

    const submenu = navSection.querySelector('ul');
    const wrapper = document.createElement('div');
    const header = subMenuHeader.cloneNode(true);
    const title = document.createElement('h6');
    title.classList.add('submenu-title');
    title.textContent = label.textContent;

    wrapper.classList.add('submenu-wrapper');
    wrapper.appendChild(header);
    wrapper.appendChild(title);
    wrapper.appendChild(submenu.cloneNode(true));

    navSection.appendChild(wrapper);
    navSection.removeChild(submenu);
  }
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const coreEnabled = hasCoreEndpoint();
  if (coreEnabled) {
    const { default: renderSellerAssistedBuyingBanner } = await import('./renderSellerAssistedBuyingBanner.js');
    const sellerAssistedBuyingBanner = await renderSellerAssistedBuyingBanner();
    if (sellerAssistedBuyingBanner && !document.querySelector('.seller-assisted-buying-banner')) {
      document.body.insertAdjacentElement('afterbegin', sellerAssistedBuyingBanner);
    }
  }

  function onCoreEvent(name, listener, options) {
    if (coreEnabled) events.on(name, listener, options);
  }

  // load nav as fragment
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  // decorate nav DOM
  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);

  const classes = ['brand', 'sections', 'tools'];
  classes.forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  const navBrand = nav.querySelector('.nav-brand');
  const brandLink = navBrand.querySelector('.button');
  if (brandLink) {
    brandLink.className = '';
    brandLink.closest('.button-container').className = '';
  }

  const navSections = nav.querySelector('.nav-sections');
  if (navSections) {
    navSections
      .querySelectorAll(':scope .default-content-wrapper > ul > li')
      .forEach((navSection) => {
        if (navSection.querySelector('ul')) {
          navSection.classList.add('nav-drop');
          navSection.setAttribute('role', 'button');
          navSection.setAttribute('aria-haspopup', 'true');
          navSection.setAttribute('aria-expanded', 'false');
        }
        setupSubmenu(navSection);
        navSection.addEventListener('click', (event) => {
          if (event.target.tagName === 'A') return;
          if (!isDesktop.matches) {
            navSection.classList.toggle('active');
          }
        });
        navSection.addEventListener('mouseenter', () => {
          toggleAllNavSections(navSections);
          if (isDesktop.matches) {
            if (!navSection.classList.contains('nav-drop')) {
              overlay.classList.remove('show');
              return;
            }
            navSection.setAttribute('aria-expanded', 'true');
            overlay.classList.add('show');
          }
        });
      });
  }

  const navTools = nav.querySelector('.nav-tools');

  /** Wishlist */
  const wishlist = coreEnabled ? document.createRange().createContextualFragment(`
     <div class="wishlist-wrapper nav-tools-wrapper">
       <button type="button" class="nav-wishlist-button" aria-label="${labels.Global?.Wishlist ?? 'Wishlist'}"></button>
       <div class="wishlist-panel nav-tools-panel"></div>
     </div>
   `) : null;

  if (wishlist) navTools.append(wishlist);

  const wishlistButton = navTools.querySelector('.nav-wishlist-button');

  const wishlistMeta = getMetadata('wishlist');
  const wishlistPath = wishlistMeta ? new URL(wishlistMeta, window.location).pathname : '/wishlist';

  wishlistButton?.addEventListener('click', () => {
    window.location.href = rootLink(wishlistPath);
  });

  /** Mini Cart */
  const excludeMiniCartFromPaths = ['/checkout'];

  const minicart = coreEnabled ? document.createRange().createContextualFragment(`
     <div class="minicart-wrapper nav-tools-wrapper">
       <button type="button" class="nav-cart-button" aria-label="${labels.Global?.Cart ?? 'Cart'}" aria-haspopup="dialog" aria-expanded="false" aria-controls="minicart-panel"></button>
       <div class="minicart-panel nav-tools-panel" id="minicart-panel"></div>
       <div class="nav-cart-status" role="status" aria-live="polite"></div>
     </div>
   `) : null;

  if (minicart) navTools.append(minicart);

  const minicartPanel = navTools.querySelector('.minicart-panel');

  const cartButton = navTools.querySelector('.nav-cart-button');

  // Kept mounted at all times so the item count change is reliably
  // announced instead of being missed, since the visual badge is a
  // `data-count` attribute rendered via CSS and isn't announced on its own.
  const cartStatus = navTools.querySelector('.nav-cart-status');

  if (coreEnabled && excludeMiniCartFromPaths.includes(window.location.pathname)) {
    cartButton.style.display = 'none';
  }

  /**
   * Handles loading states for navigation panels with state management
   *
   * @param {HTMLElement} panel - The panel element to manage loading state for
   * @param {HTMLElement} button - The button that triggers the panel
   * @param {Function} loader - Async function to execute during loading
   */
  async function withLoadingState(panel, button, loader) {
    if (panel.dataset.loaded === 'true' || panel.dataset.loading === 'true') return;

    button.setAttribute('aria-busy', 'true');
    panel.dataset.loading = 'true';

    try {
      await loader();
      panel.dataset.loaded = 'true';
    } finally {
      panel.dataset.loading = 'false';
      button.removeAttribute('aria-busy');

      // Execute pending toggle if exists
      if (panel.dataset.pendingToggle === 'true') {
        // eslint-disable-next-line no-nested-ternary
        const pendingState = panel.dataset.pendingState === 'true' ? true : (panel.dataset.pendingState === 'false' ? false : undefined);

        // Clear pending flags
        panel.removeAttribute('data-pending-toggle');
        panel.removeAttribute('data-pending-state');

        // Execute the pending toggle
        const show = pendingState ?? !panel.classList.contains('nav-tools-panel--show');
        panel.classList.toggle('nav-tools-panel--show', show);
      }
    }
  }

  function togglePanel(panel, state) {
    // If loading is in progress, queue the toggle action
    if (panel.dataset.loading === 'true') {
      // Store the pending toggle action
      panel.dataset.pendingToggle = 'true';
      panel.dataset.pendingState = state !== undefined ? state.toString() : '';
      return;
    }

    const show = state ?? !panel.classList.contains('nav-tools-panel--show');
    panel.classList.toggle('nav-tools-panel--show', show);
  }

  // Lazy loading for mini cart fragment
  async function loadMiniCartFragment() {
    await withLoadingState(minicartPanel, cartButton, async () => {
      const miniCartMeta = getMetadata('mini-cart');
      const miniCartPath = miniCartMeta ? new URL(miniCartMeta, window.location).pathname : '/mini-cart';
      const miniCartFragment = await loadFragment(miniCartPath);
      minicartPanel.append(miniCartFragment.firstElementChild);
    });
  }

  async function toggleMiniCart(state) {
    if (state) {
      await loadMiniCartFragment();
      const { publishShoppingCartViewEvent } = await import('@dropins/storefront-cart/api.js');
      publishShoppingCartViewEvent();
    }

    togglePanel(minicartPanel, state);
    cartButton.setAttribute(
      'aria-expanded',
      minicartPanel.classList.contains('nav-tools-panel--show') ? 'true' : 'false',
    );
  }

  cartButton?.addEventListener('click', () => toggleMiniCart(!minicartPanel.classList.contains('nav-tools-panel--show')));

  // Cart Item Counter
  let previousCartQuantity;

  onCoreEvent('cart/data', (data) => {
    const totalQuantity = data?.totalQuantity ?? 0;

    if (totalQuantity) {
      cartButton.setAttribute('data-count', totalQuantity);
    } else {
      cartButton.removeAttribute('data-count');
    }

    cartButton.setAttribute(
      'aria-label',
      totalQuantity === 1
        ? (labels.Global?.CartWithItem?.replace('{count}', totalQuantity)
          ?? `Cart with ${totalQuantity} item`)
        : (labels.Global?.CartWithItems?.replace('{count}', totalQuantity)
          ?? `Cart with ${totalQuantity} items`),
    );

    // Skip the announcement for the initial value on page load so screen
    // reader users aren't told about the cart contents before they've
    // interacted with it; only announce actual changes.
    if (previousCartQuantity !== undefined && previousCartQuantity !== totalQuantity) {
      if (totalQuantity) {
        cartStatus.textContent = totalQuantity === 1
          ? (labels.Global?.CartUpdatedWithItem?.replace('{count}', totalQuantity)
            ?? `Cart updated, ${totalQuantity} item in cart`)
          : (labels.Global?.CartUpdatedWithItems?.replace('{count}', totalQuantity)
            ?? `Cart updated, ${totalQuantity} items in cart`);
      } else {
        cartStatus.textContent = labels.Global?.CartUpdatedEmpty ?? 'Cart updated, cart is empty';
      }
    }

    previousCartQuantity = totalQuantity;
  }, { eager: true });

  /** Search */
  const searchFragment = document.createRange().createContextualFragment(`
  <div class="search-wrapper nav-tools-wrapper">
    <button type="button" class="nav-search-button" aria-haspopup="dialog" aria-expanded="false" aria-controls="search-panel">${labels.Global?.Search ?? 'Search'}</button>
    <div class="nav-search-input nav-search-panel nav-tools-panel" id="search-panel">
      <form id="search-bar-form"></form>
      <div class="search-bar-result" style="display: none;"></div>
    </div>
  </div>
  `);

  navTools.append(searchFragment);

  const searchPanel = navTools.querySelector('.nav-search-panel');
  const searchButton = navTools.querySelector('.nav-search-button');
  const searchForm = searchPanel.querySelector('#search-bar-form');
  const searchResult = searchPanel.querySelector('.search-bar-result');

  async function toggleSearch(state) {
    const pageSize = 4;

    if (state) {
      await withLoadingState(searchPanel, searchButton, async () => {
        await import('../../scripts/initializers/search.js');

        // Load search components in parallel
        const [
          { search },
          { render },
          { SearchResults },
          { provider: UI, Input, Button },
        ] = await Promise.all([
          import('@dropins/storefront-product-discovery/api.js'),
          import('@dropins/storefront-product-discovery/render.js'),
          import('@dropins/storefront-product-discovery/containers/SearchResults.js'),
          import('@dropins/tools/components.js'),
          import('@dropins/tools/lib.js'),
        ]);

        render.render(SearchResults, {
          skeletonCount: pageSize,
          scope: 'popover',
          routeProduct: ({ urlKey, sku }) => getProductLink(urlKey, sku),
          onSearchResult: (results) => {
            searchResult.style.display = results.length > 0 ? 'block' : 'none';
          },
          slots: {
            ProductImage: (ctx) => {
              const { product, defaultImageProps } = ctx;
              const anchorWrapper = document.createElement('a');
              anchorWrapper.href = getProductLink(product.urlKey, product.sku);

              tryRenderAemAssetsImage(ctx, {
                alias: product.sku,
                imageProps: defaultImageProps,
                wrapper: anchorWrapper,
                params: {
                  width: defaultImageProps.width,
                  height: defaultImageProps.height,
                },
              });
            },
            Footer: async (ctx) => {
              // View all results button
              const viewAllResultsWrapper = document.createElement('div');

              const viewAllResultsButton = await UI.render(Button, {
                children: labels.Global?.SearchViewAll,
                variant: 'secondary',
                href: rootLink('/search'),
              })(viewAllResultsWrapper);

              ctx.appendChild(viewAllResultsWrapper);

              ctx.onChange((next) => {
                viewAllResultsButton?.setProps((prev) => ({
                  ...prev,
                  href: `${rootLink('/search')}?q=${encodeURIComponent(next.variables?.phrase || '')}`,
                }));
              });
            },
          },
        })(searchResult);

        searchForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const query = e.target.search.value;
          if (query.length) {
            window.location.href = `${rootLink('/search')}?q=${encodeURIComponent(query)}`;
          }
        });

        UI.render(Input, {
          name: 'search',
          placeholder: labels.Global?.Search,
          onValue: (phrase) => {
            if (!phrase) {
              search(null, { scope: 'popover' });
              return;
            }

            if (phrase.length < 3) {
              return;
            }

            search({
              phrase,
              pageSize,
              filter: [
                { attribute: 'visibility', in: ['Search', 'Catalog, Search'] },
              ],
            }, { scope: 'popover' });
          },
        })(searchForm);
      });
    }

    togglePanel(searchPanel, state);
    searchButton.setAttribute(
      'aria-expanded',
      searchPanel.classList.contains('nav-tools-panel--show') ? 'true' : 'false',
    );
    if (state) searchForm?.querySelector('input')?.focus();
  }

  searchButton.addEventListener('click', () => toggleSearch(!searchPanel.classList.contains('nav-tools-panel--show')));

  navTools.querySelector('.nav-search-button').addEventListener('click', () => {
    if (isDesktop.matches) {
      toggleAllNavSections(navSections);
      overlay.classList.remove('show');
    }
  });

  /** Auth Dropdown */
  const authFrag = coreEnabled ? document.createRange().createContextualFragment(`
    <div class="dropdown-wrapper nav-tools-wrapper">
      <button type="button" class="nav-dropdown-button"
        aria-haspopup="dialog" aria-expanded="false" aria-controls="login-modal">
      </button>
      <div class="nav-auth-menu-panel nav-tools-panel">
        <div id="auth-dropin-container"></div>
        <ul class="authenticated-user-menu" style="display: none;">
          <li><a href="${rootLink(CUSTOMER_ACCOUNT_PATH)}">My Account</a></li>
          <li><button type="button">Logout</button></li>
        </ul>
      </div>
    </div>`) : null;

  if (authFrag) navTools.append(authFrag);

  const authPanel = navTools.querySelector('.nav-auth-menu-panel');
  const authButton = navTools.querySelector('.nav-dropdown-button');
  const authDropinContainer = navTools.querySelector('#auth-dropin-container');
  const authMenuList = navTools.querySelector('.authenticated-user-menu');
  const authLogoutButton = navTools.querySelector('.authenticated-user-menu > li > button');

  // Reflect auth state and react to future changes (login/logout without a page reload).
  onCoreEvent('authenticated', (isAuthenticated) => {
    if (isAuthenticated) {
      authMenuList.style.display = 'block';
      authDropinContainer.style.display = 'none';
      authButton.textContent = `Hi, ${getCookie('auth_dropin_firstname')}`;
    } else {
      authMenuList.style.display = 'none';
      authDropinContainer.style.display = 'block';
      authButton.innerHTML = `
        <svg width="25" height="25" viewBox="0 0 24 24" aria-label="My Account">
          <g fill="none" stroke="#000000" stroke-width="1.5">
            <circle cx="12" cy="6" r="4"></circle>
            <path d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5Z"></path>
          </g>
        </svg>`;
    }
  }, { eager: true });

  // Prevent panel clicks from bubbling to the document close-handler.
  authPanel?.addEventListener('click', (e) => e.stopPropagation());

  // Lazy-load the SignIn dropin once, only when needed (unauthenticated users opening the panel).
  async function loadAuthPanel() {
    await withLoadingState(authPanel, authButton, async () => {
      if (!events.lastPayload('authenticated')) {
        const { initSignIn } = await import('./renderAuth.js');
        await initSignIn(authDropinContainer);
      }
    });
  }

  let authPanelRequestId = 0;

  async function toggleAuthPanel(state) {
    authPanelRequestId += 1;
    const requestId = authPanelRequestId;
    if (state) await loadAuthPanel();
    // A newer request (e.g. a click-outside close) landed while we were awaiting the
    // lazy auth module load — don't clobber it by re-asserting our now-stale state.
    if (requestId !== authPanelRequestId) return;
    togglePanel(authPanel, state);
    authButton.setAttribute('aria-expanded', authPanel.classList.contains('nav-tools-panel--show') ? 'true' : 'false');
    if (state) authPanel.focus();
  }

  authButton?.addEventListener('click', () => toggleAuthPanel(!authPanel.classList.contains('nav-tools-panel--show')));

  authLogoutButton?.addEventListener('click', async () => {
    const { revokeCustomerToken } = await import('@dropins/storefront-auth/api.js');
    await revokeCustomerToken();
    const logoutRedirects = {
      '/checkout': rootLink('/cart'),
      '/customer': rootLink(CUSTOMER_LOGIN_PATH),
      '/order-details': rootLink('/'),
    };
    const redirected = Object.entries(logoutRedirects).some(([path, dest]) => {
      if (window.location.pathname.includes(path)) {
        window.location.href = dest;
        return true;
      }
      return false;
    });
    if (!redirected) window.location.reload();
  });

  // Mobile nav — convert the Account link to open the auth modal lazily.
  if (coreEnabled && navSections) {
    const accountLi = Array.from(
      navSections.querySelectorAll('.default-content-wrapper > ul > li'),
    ).find((li) => li.textContent.includes('Account'));
    if (accountLi) {
      const subItems = accountLi.querySelectorAll('ul > li');
      const authLink = subItems[subItems.length - 1];
      if (authLink) {
        authLink.classList.add('authCombineNavElement');
        authLink.innerHTML = `<button type="button">${authLink.textContent}</button>`;
        authLink.addEventListener('click', async (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (events.lastPayload('authenticated')) {
            window.location.href = rootLink(CUSTOMER_ACCOUNT_PATH);
            return;
          }
          const { openAuthModal } = await import('./renderAuth.js');
          openAuthModal(accountLi);
          if (!isDesktop.matches) toggleMenu(nav, navSections, false);
        });
      }
    }
  }

  // Close panels when clicking outside
  document.addEventListener('click', (e) => {
    // Check if undo is enabled for mini cart
    const miniCartElement = document.querySelector(
      '[data-block-name="commerce-mini-cart"]',
    );
    const undoEnabled = miniCartElement
      && (miniCartElement.textContent?.includes('undo-remove-item')
        || miniCartElement.innerHTML?.includes('undo-remove-item'));

    // For mini cart: if undo is enabled, be more restrictive about when to close
    const shouldCloseMiniCart = coreEnabled && (undoEnabled
      ? !minicartPanel.contains(e.target)
      && !cartButton.contains(e.target)
      && !e.target.closest('header')
      : !minicartPanel.contains(e.target) && !cartButton.contains(e.target));

    if (shouldCloseMiniCart) {
      toggleMiniCart(false);
    }

    if (!searchPanel.contains(e.target) && !searchButton.contains(e.target)) {
      toggleSearch(false);
    }

    if (coreEnabled && !authPanel.contains(e.target) && !authButton.contains(e.target)) {
      toggleAuthPanel(false);
    }
  });

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(nav);
  block.append(navWrapper);

  navWrapper.addEventListener('mouseout', (e) => {
    if (isDesktop.matches && !nav.contains(e.relatedTarget)) {
      toggleAllNavSections(navSections);
      overlay.classList.remove('show');
    }
  });

  window.addEventListener('resize', () => {
    navWrapper.classList.remove('active');
    overlay.classList.remove('show');
    toggleMenu(nav, navSections, false);
  });

  // hamburger for mobile
  const hamburger = document.createElement('div');
  hamburger.classList.add('nav-hamburger');
  hamburger.innerHTML = `<button type="button" aria-controls="nav" aria-label="${labels.Global?.OpenNavigation ?? 'Open navigation'}">
      <span class="nav-hamburger-icon"></span>
    </button>`;
  hamburger.addEventListener('click', () => {
    navWrapper.classList.toggle('active');
    overlay.classList.toggle('show');
    toggleMenu(nav, navSections);
  });
  nav.prepend(hamburger);
  nav.setAttribute('aria-expanded', 'false');
  // prevent mobile nav behavior on window resize
  toggleMenu(nav, navSections, isDesktop.matches);
  isDesktop.addEventListener('change', () => toggleMenu(nav, navSections, isDesktop.matches));
}
