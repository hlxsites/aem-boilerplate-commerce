import { initializers } from '@dropins/tools/initializer.js';
import { getHeaders } from '@dropins/tools/lib/aem/configs.js';
import * as paymentServicesApi from '@dropins/storefront-payment-services/api.js';
import { initializeDropin, getUserTokenCookie } from './index.js';
import { fetchPlaceholders } from '../commerce.js';
import { getCoreEndpoint } from '../endpoints.js';

await initializeDropin(async () => {
  const headers = getHeaders('payment-services');
  const labels = await fetchPlaceholders('placeholders/payment-services.json');
  const langDefinitions = {
    default: {
      ...labels,
    },
  };

  return initializers.mountImmediately(paymentServicesApi.initialize, {
    apiUrl: getCoreEndpoint(),
    getCustomerToken: getUserTokenCookie,
    storeViewCode: headers.Store,
    langDefinitions,
  });
})();
