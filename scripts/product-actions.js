import { hasCoreEndpoint } from './endpoints.js';

/** Load the built-in purchase actions only for a configured core backend. */
export default async function loadProductActions() {
  if (!hasCoreEndpoint()) throw new Error('Adobe Commerce core integration is not configured');
  const [cart, { render: wishlistRender }, { WishlistToggle }] = await Promise.all([
    import('@dropins/storefront-cart/api.js'),
    import('@dropins/storefront-wishlist/render.js'),
    import('@dropins/storefront-wishlist/containers/WishlistToggle.js'),
    import('./initializers/cart.js'),
    import('./initializers/wishlist.js'),
  ]);
  return { cart, wishlistRender, WishlistToggle };
}
