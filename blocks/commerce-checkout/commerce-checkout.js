/* eslint-disable import/no-unresolved */
/* eslint-disable no-unused-vars */

// Dropin Tools
import { events } from '@dropins/tools/event-bus.js';
import { initReCaptcha } from '@dropins/tools/recaptcha.js';

// Order Dropin Modules
import * as orderApi from '@dropins/storefront-order/api.js';

// Account Dropin Modules
import { getCompanyAddressBook } from '@dropins/storefront-account/api.js';

// Checkout Dropin Libraries
import {
  createScopedSelector,
  isVirtualCart,
  setMetaTags,
  validateForms,
} from '@dropins/storefront-checkout/lib/utils.js';

// Payment Services Dropin
import * as paymentsApi from '@dropins/storefront-payment-services/api.js';

// Block Utilities
import { getConfigValue } from '@dropins/tools/lib/aem/configs.js';
import {
  displayOverlaySpinner,
  removeOverlaySpinner,
} from './utils.js';

// Fragment functions
import { createCheckoutFragment, selectors } from './fragments.js';

// Container functions
import {
  renderAddressForm,
  renderBillingAddressFormSkeleton,
  renderBillToShippingAddress,
  renderCartSummaryList,
  renderCheckoutHeader,
  renderCustomerBillingAddresses,
  renderCustomerShippingAddresses,
  renderGiftOptions,
  renderLoginForm,
  renderMergedCartBanner,
  renderOrderSummary,
  renderOutOfStock,
  renderPaymentMethods,
  renderPlaceOrder,
  renderServerError,
  renderShippingAddressFormSkeleton,
  renderShippingMethods,
  renderTermsAndConditions,
  resyncBillingAddress,
} from './containers.js';

// Constants
import {
  BILLING_ADDRESS_DATA_KEY,
  BILLING_FORM_NAME,
  LOGIN_FORM_NAME,
  PURCHASE_ORDER_FORM_NAME,
  SHIPPING_ADDRESS_DATA_KEY,
  SHIPPING_FORM_NAME,
  TERMS_AND_CONDITIONS_FORM_NAME,
} from './constants.js';
import { rootLink, CUSTOMER_PO_DETAILS_PATH, ORDER_DETAILS_PATH } from '../../scripts/commerce.js';

// Initializers
import { isCompanyAddressBookEnabled } from '../../scripts/initializers/account.js';
import '../../scripts/initializers/checkout.js';
import '../../scripts/initializers/order.js';
import '../../scripts/initializers/payment-services.js';

// Checkout success page
import {
  buildOrderDetailsUrl,
  renderCheckoutSuccess,
  preloadCheckoutSuccess,
} from '../commerce-checkout-success/commerce-checkout-success.js';

preloadCheckoutSuccess();

function redirectToCartIfEmpty(cartData) {
  const isOrderPlaced = events.lastPayload('order/placed') !== undefined;

  if (!isOrderPlaced && (cartData === null || cartData?.items?.length === 0)) {
    window.location.href = rootLink('/cart');
  }
}

export default async function decorate(block) {
  const isB2BEnabled = getConfigValue('commerce-b2b-enabled');
  // Memoized per page load and already resolved by the checkout initializer, so
  // this awaits nothing in practice.
  const isAddressBookEnabled = isB2BEnabled && (await isCompanyAddressBookEnabled());
  const permissions = events.lastPayload('auth/permissions');

  let b2bPoApi = null;
  let b2bIsPoEnabled = false;
  let b2bRenderPoSuccess = null;

  if (isB2BEnabled && permissions) {
    const [
      { renderPOSuccess },
      { PO_PERMISSIONS, ...b2bPurchaseOrderModule },
    ] = await Promise.all([
      import('../commerce-b2b-po-checkout-success/commerce-b2b-po-checkout-success.js'),
      import('@dropins/storefront-purchase-order/api.js'),
    ]);

    b2bPoApi = b2bPurchaseOrderModule;
    b2bIsPoEnabled = permissions[PO_PERMISSIONS.PO_ALL] !== false;
    b2bRenderPoSuccess = renderPOSuccess;
  }

  setMetaTags('Checkout');
  document.title = 'Checkout';

  const cartData = events.lastPayload('cart/initialized');
  redirectToCartIfEmpty(cartData);

  // Container and component references
  let shippingForm;
  let billingForm;
  let shippingAddresses;
  let billingAddresses;

  const shippingFormRef = { current: null };
  const billingFormRef = { current: null };
  const loaderRef = { current: null };

  events.on('order/placed', () => {
    setMetaTags('Order Confirmation');
    document.title = 'Order Confirmation';
  });

  // Create the checkout layout using fragments
  const checkoutFragment = createCheckoutFragment();

  // Create scoped selector for the checkout fragment
  const getElement = createScopedSelector(checkoutFragment);

  // Get all checkout elements using centralized selectors
  const $content = getElement(selectors.checkout.content);
  const $loader = getElement(selectors.checkout.loader);
  const $loaderStatus = getElement(selectors.checkout.loaderStatus);
  const $mergedCartBanner = getElement(selectors.checkout.mergedCartBanner);
  const $heading = getElement(selectors.checkout.heading);
  const $serverError = getElement(selectors.checkout.serverError);
  const $outOfStock = getElement(selectors.checkout.outOfStock);
  const $login = getElement(selectors.checkout.login);
  const $shippingForm = getElement(selectors.checkout.shippingForm);
  const $billToShipping = getElement(selectors.checkout.billToShipping);
  const $delivery = getElement(selectors.checkout.delivery);
  const $paymentMethods = getElement(selectors.checkout.paymentMethods);
  const $billingForm = getElement(selectors.checkout.billingForm);
  const $orderSummary = getElement(selectors.checkout.orderSummary);
  const $cartSummary = getElement(selectors.checkout.cartSummary);
  const $placeOrder = getElement(selectors.checkout.placeOrder);
  const $giftOptions = getElement(selectors.checkout.giftOptions);
  const $termsAndConditions = getElement(selectors.checkout.termsAndConditions);

  block.appendChild(checkoutFragment);

  const handleValidation = () => {
    const isValid = validateForms([
      { name: LOGIN_FORM_NAME },
      { name: SHIPPING_FORM_NAME, ref: shippingFormRef },
      { name: BILLING_FORM_NAME, ref: billingFormRef },
      { name: PURCHASE_ORDER_FORM_NAME },
      { name: TERMS_AND_CONDITIONS_FORM_NAME },
    ]);
    return isValid;
  };

  const trySubmitPaymentServicesCreditCard = async () => {
    try {
      await paymentsApi.submitCreditCard();
      return true;
    } catch (error) {
      switch (error.code) {
        case 'payment-services/credit-card-form-not-rendered':
          console.error('Credit card form not rendered.');
          return false;
        case 'payment-services/credit-card-form-invalid':
          // Credit card form invalid; abort order placement
          return false;
        default:
          throw error;
      }
    }
  };

  const handlePlaceOrder = async ({ cartId, code }) => {
    await displayOverlaySpinner(loaderRef, $loader, $loaderStatus);
    try {
      // Payment Services credit card or saved (vaulted) card
      if (
        code === paymentsApi.PaymentMethodCode.CREDIT_CARD
        || code === paymentsApi.PaymentMethodCode.VAULT
      ) {
        const success = await trySubmitPaymentServicesCreditCard();
        if (!success) {
          return;
        }
      }

      const shouldPlacePurchaseOrder = isB2BEnabled && b2bIsPoEnabled && b2bPoApi;

      if (shouldPlacePurchaseOrder) {
        await b2bPoApi.placePurchaseOrder(cartId);
      } else {
        await orderApi.placeOrder(cartId);
      }
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      removeOverlaySpinner(loaderRef, $loader, $loaderStatus);
    }
  };

  // First, render the place order component
  const placeOrderContainer = await renderPlaceOrder($placeOrder, {
    handleValidation,
    handlePlaceOrder,
    b2bIsPoEnabled,
  });

  // Place Order stays disabled until the company address book has been read.
  // The drop-in cannot judge B2B addresses on its own, and the answer arrives
  // asynchronously — enabling first would briefly offer a button that submits an
  // order the backend rejects.
  if (isB2BEnabled) {
    placeOrderContainer.setProps((prevProps) => ({ ...prevProps, disabled: true }));

    (async () => {
      try {
        let addressBookEnabled = false;
        let customShippingAllowed = false;
        let hasShippingAddress = false;
        let hasBillingAddress = false;
        let totalPages = 1;
        let pageSize;

        for (let currentPage = 1; currentPage <= totalPages; currentPage += 1) {
          // eslint-disable-next-line no-await-in-loop
          const companyAddressBook = await getCompanyAddressBook({
            currentPage,
            ...(pageSize ? { pageSize } : {}),
          });
          addressBookEnabled = Boolean(companyAddressBook?.addressBookEnabled);
          if (!addressBookEnabled) break;

          customShippingAllowed = Boolean(
            companyAddressBook?.addressBookCustomShippingAddressEnabled,
          );
          const items = companyAddressBook?.addresses?.items ?? [];
          hasShippingAddress = hasShippingAddress
            || items.some((item) => item.addressType === 'SHIPPING');
          hasBillingAddress = hasBillingAddress
            || items.some((item) => item.addressType === 'BILLING');

          if (hasBillingAddress && (hasShippingAddress || customShippingAllowed)) {
            break;
          }

          if (currentPage === 1) {
            totalPages = companyAddressBook?.addresses?.pageInfo?.totalPages ?? 1;
            pageSize = companyAddressBook?.addresses?.pageInfo?.pageSize;
          }
        }

        // A missing shipping address only blocks checkout when the company also
        // forbids one-time addresses: allow them and the customer types one in.
        // Billing has no such escape hatch. A company without an address book is
        // not gated at all.
        const shippingMissing = !hasShippingAddress && !customShippingAllowed;
        const shouldDisablePlaceOrder = addressBookEnabled
          && (shippingMissing || !hasBillingAddress);

        placeOrderContainer.setProps((prevProps) => ({
          ...prevProps,
          disabled: shouldDisablePlaceOrder,
        }));
      } catch (error) {
        // Fail open: the gate only applies to companies that run an address book.
        // eslint-disable-next-line no-console
        console.error('Checkout: could not read the company address book — leaving Place Order enabled', error);
        placeOrderContainer.setProps((prevProps) => ({ ...prevProps, disabled: false }));
      }
    })();
  }

  // Render the remaining containers
  const [
    _mergedCartBanner,
    _header,
    _serverError,
    _outOfStock,
    _loginForm,
    shippingFormSkeleton,
    _billToShipping,
    _shippingMethods,
    _paymentMethods,
    billingFormSkeleton,
    _orderSummary,
    _cartSummary,
    _termsAndConditions,
    _giftOptions,
  ] = await Promise.all([
    renderMergedCartBanner($mergedCartBanner),

    renderCheckoutHeader($heading, 'Checkout'),

    renderServerError($serverError, $content),

    renderOutOfStock($outOfStock),

    renderLoginForm($login),

    renderShippingAddressFormSkeleton($shippingForm),

    // Hidden only for a company running the address book, which picks billing
    // from its own address list. B2C customers and companies without the address
    // book keep the checkbox.
    renderBillToShippingAddress($billToShipping, !isAddressBookEnabled),

    renderShippingMethods($delivery),

    renderPaymentMethods($paymentMethods),

    renderBillingAddressFormSkeleton($billingForm),

    renderOrderSummary($orderSummary),

    renderCartSummaryList($cartSummary),

    renderTermsAndConditions($termsAndConditions),

    renderGiftOptions($giftOptions),
  ]);

  async function initializeCheckout(data) {
    await initReCaptcha(0);
    if (data.isGuest) await displayGuestAddressForms(data);
    else {
      removeOverlaySpinner(loaderRef, $loader, $loaderStatus);
      await displayCustomerAddressForms(data);
    }
  }

  async function displayGuestAddressForms(data) {
    if (isVirtualCart(data)) {
      shippingForm?.remove();
      shippingForm = null;
      $shippingForm.innerHTML = '';
    } else if (!shippingForm) {
      shippingFormSkeleton.remove();

      shippingForm = await renderAddressForm($shippingForm, shippingFormRef, data, 'shipping');
    }

    if (!billingForm) {
      billingFormSkeleton.remove();

      billingForm = await renderAddressForm($billingForm, billingFormRef, data, 'billing');
    }
  }

  async function displayCustomerAddressForms(data) {
    if (isVirtualCart(data)) {
      shippingAddresses?.remove();
      shippingAddresses = null;
      $shippingForm.innerHTML = '';
    } else if (!shippingAddresses) {
      shippingForm?.remove();
      shippingForm = null;
      shippingFormRef.current = null;

      shippingAddresses = await renderCustomerShippingAddresses(
        $shippingForm,
        shippingFormRef,
        data,
      );
    }

    if (!billingAddresses) {
      billingForm?.remove();
      billingForm = null;
      billingFormRef.current = null;

      billingAddresses = await renderCustomerBillingAddresses(
        $billingForm,
        billingFormRef,
        data,
      );
    }
  }

  async function handleCheckoutUpdated(data) {
    if (!data) return;
    await initializeCheckout(data);
  }

  function handleAuthenticated(authenticated) {
    if (!authenticated) return;

    // When a customer creates an account on the checkout success page and then
    // signs in, they will be redirected to the order details page with the order
    // number as orderRef, allowing the order details to be displayed
    const orderData = events.lastPayload('order/placed');
    if (orderData) {
      const url = buildOrderDetailsUrl(orderData);
      window.history.pushState({}, '', url);
    }

    window.location.reload();
  }

  let wasStoredPaymentMethodSelected = false;

  function handleCheckoutValues(payload) {
    const { isBillToShipping, selectedPaymentMethod } = payload;
    const isStoredPaymentMethodSelected = !!selectedPaymentMethod?.additionalData?.publicHash;

    $billToShipping.style.display = isStoredPaymentMethodSelected ? 'none' : 'block';
    $billingForm.style.display = (isBillToShipping || isStoredPaymentMethodSelected) ? 'none' : 'block';
    $paymentMethods.classList.toggle('checkout__payment-methods--stored-selected', isStoredPaymentMethodSelected);

    if (wasStoredPaymentMethodSelected && !isStoredPaymentMethodSelected) {
      resyncBillingAddress(isBillToShipping);
    }

    wasStoredPaymentMethodSelected = isStoredPaymentMethodSelected;
  }

  async function handleOrderPlaced(orderData) {
    // Clear address form data
    sessionStorage.removeItem(SHIPPING_ADDRESS_DATA_KEY);
    sessionStorage.removeItem(BILLING_ADDRESS_DATA_KEY);

    const url = buildOrderDetailsUrl(orderData);

    window.history.pushState({}, '', url);

    await renderCheckoutSuccess(block, { orderData });
  }

  async function handlePurchaseOrderPlaced(poData) {
    // Clear address form data
    sessionStorage.removeItem(SHIPPING_ADDRESS_DATA_KEY);
    sessionStorage.removeItem(BILLING_ADDRESS_DATA_KEY);

    const url = rootLink(`${CUSTOMER_PO_DETAILS_PATH}?poRef=${poData?.uid}`);

    window.history.pushState({}, '', url);

    if (b2bRenderPoSuccess) {
      await b2bRenderPoSuccess(block, poData);
    }
  }

  events.on('authenticated', handleAuthenticated);
  events.on('checkout/initialized', handleCheckoutUpdated, { eager: true });
  events.on('checkout/updated', handleCheckoutUpdated);
  events.on('checkout/values', handleCheckoutValues);
  events.on('order/placed', handleOrderPlaced);
  events.on('cart/initialized', redirectToCartIfEmpty, { eager: true });
  events.on('cart/data', redirectToCartIfEmpty);
  events.on('purchase-order/placed', handlePurchaseOrderPlaced);
}
