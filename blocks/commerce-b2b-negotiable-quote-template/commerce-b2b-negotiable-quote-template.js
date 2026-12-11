/** ******************************************************************
 * ADOBE CONFIDENTIAL
 * __________________
 *
 *  Copyright 2025 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 ****************************************************************** */
import { debounce, getFormValues } from '@dropins/tools/lib.js';
import { companyEnabled, getCompany } from '@dropins/storefront-company-management/api.js';
import { render as negotiableQuoteRenderer } from '@dropins/storefront-quote-management/render.js';
import { events } from '@dropins/tools/event-bus.js';
import { getConfigValue } from '@dropins/tools/lib/aem/configs.js';
import { h } from '@dropins/tools/preact.js';
import {
  InLineAlert,
  Icon,
  ProgressSpinner,
  provider as UI,
} from '@dropins/tools/components.js';

// Containers
import {
  QuoteTemplatesListTable,
  ManageNegotiableQuoteTemplate,
} from '@dropins/storefront-quote-management/containers.js';

// API
import { QUOTE_PERMISSIONS, addQuoteTemplateShippingAddress } from '@dropins/storefront-quote-management/api.js';

// Initialize
import '../../scripts/initializers/company.js';
import '../../scripts/initializers/quote-management.js';
import { createShippingAddressChangeHandler } from '../../scripts/negotiable-quote-address.js';

// Commerce
import {
  CUSTOMER_LOGIN_PATH,
  CUSTOMER_NEGOTIABLE_QUOTE_PATH,
  checkIsAuthenticated,
  rootLink,
  ACCEPTED_FILE_TYPES,
} from '../../scripts/commerce.js';

const ADDRESS_INPUT_DEBOUNCE_TIME = 500;

/**
 * Check if the user has the necessary permissions to access the block
 * @returns {Promise<{hasPermission: boolean, message: string}>}
 */
const checkPermissions = async () => {
  // Check authentication
  if (!checkIsAuthenticated()) {
    window.location.href = rootLink(CUSTOMER_LOGIN_PATH);
    return { hasPermission: false, message: '' };
  }

  // Check if company functionality is enabled
  const isEnabled = await companyEnabled();
  if (!isEnabled) {
    return {
      hasPermission: false,
      message: 'B2B company functionality is not enabled for your account. Please contact your administrator for access.',
    };
  }

  // Check if customer has a company
  try {
    await getCompany();
  } catch (error) {
    // Customer doesn't have a company or error occurred
    return {
      hasPermission: false,
      message: 'You need to be associated with a company to access quote template management. Please contact your administrator.',
    };
  }

  // Auth sets this permission to false when "Allow Quote" is disabled for the company
  const permissions = events.lastPayload('auth/permissions');
  if (permissions?.[QUOTE_PERMISSIONS.TEMPLATE_ALL] === false) {
    return {
      hasPermission: false,
      message: 'Quote templates are not enabled for your company. Please contact your administrator for access.',
    };
  }

  return { hasPermission: true, message: '' };
};

/**
 * Decorate the block
 * @param {HTMLElement} block - The block to decorate
 */
export default async function decorate(block) {
  const isB2BEnabled = getConfigValue('commerce-b2b-enabled');

  // Check if user has permissions to access the block
  const permissionCheck = await checkPermissions();

  // Show warning banner if user doesn't have permissions
  if (!permissionCheck.hasPermission) {
    UI.render(InLineAlert, {
      type: 'warning',
      variant: 'primary',
      heading: 'Access Restricted',
      description: permissionCheck.message,
      icon: h(Icon, { source: 'Warning' }),
    })(block);
    return;
  }

  // Create a container for the address error
  const addressErrorContainer = document.createElement('div');
  addressErrorContainer.classList.add('negotiable-quote-template__address-error-container');
  addressErrorContainer.setAttribute('hidden', true);

  // Get the quote id from the url
  const quoteTemplateId = new URLSearchParams(window.location.search).get('quoteTemplateId');

  // On generate quote success: navigate to new quote after delay to show success banner
  const generateQuoteListener = events.on('quote-management/quote-template-generated', ({ quoteId }) => {
    if (quoteId) {
      // Delay redirect by 2 seconds
      setTimeout(() => {
        // Navigate to the negotiable quote page with the new quote ID
        window.location.href = rootLink(`${CUSTOMER_NEGOTIABLE_QUOTE_PATH}?quoteid=${quoteId}`);
      }, 2000);
    }
  });

  // Clean up listeners if block is removed
  const observer = new MutationObserver(() => {
    if (!document.body.contains(block)) {
      generateQuoteListener?.off();
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  if (quoteTemplateId) {
    block.classList.add('negotiable-quote-template__details');
    block.setAttribute('data-quote-view', 'details');

    // Render the quote template details view
    await negotiableQuoteRenderer.render(ManageNegotiableQuoteTemplate, {
      acceptedFileTypes: ACCEPTED_FILE_TYPES,
      slots: {
        ShippingInformation: (ctx) => {
          // Append the address error container to the shipping information container
          ctx.appendChild(addressErrorContainer);

          const shippingInformation = document.createElement('div');
          shippingInformation.classList.add('negotiable-quote-template__select-shipping-information');
          ctx.appendChild(shippingInformation);

          const progressSpinner = document.createElement('div');
          progressSpinner.classList.add('negotiable-quote-template__progress-spinner-container');
          progressSpinner.setAttribute('hidden', true);
          ctx.appendChild(progressSpinner);

          UI.render(ProgressSpinner, {
            className: 'negotiable-quote-template__progress-spinner',
            size: 'large',
          })(progressSpinner);

          const showAddressError = (error) => {
            addressErrorContainer.removeAttribute('hidden');
            UI.render(InLineAlert, {
              type: 'error',
              description: `${error}`,
            })(addressErrorContainer);
          };

          // Checkout never creates an address for a typed one: the values stream
          // into the operation as the customer types, and the address lives only
          // on that operation. The template does the same, and the quote beside it.
          const writeTypedAddress = debounce((data) => {
            addQuoteTemplateShippingAddress({
              templateId: quoteTemplateId,
              shippingAddress: {
                address: {
                  firstname: data?.firstName,
                  lastname: data?.lastName,
                  middlename: data?.middleName,
                  company: data?.company,
                  street: data?.street,
                  city: data?.city,
                  region: data?.region?.regionCode,
                  regionId: data?.region?.regionId,
                  postcode: data?.postcode,
                  countryCode: data?.countryCode,
                  telephone: data?.telephone,
                  fax: data?.fax,
                  prefix: data?.prefix,
                  suffix: data?.suffix,
                  vatId: data?.vatId,
                  // The schema defaults this to true, so leaving it out saves
                  // the address to the customer's book. A custom address on a
                  // template is meant to live on the template and nowhere else.
                  saveInAddressBook: false,
                },
              },
            }).catch(showAddressError);
          }, ADDRESS_INPUT_DEBOUNCE_TIME);

          ctx.onChange(createShippingAddressChangeHandler({
            isB2BEnabled,
            shippingInformation,
            progressSpinner,
            showAddressError,
            writeTypedAddress,
            className: 'negotiable-quote-template__shipping-information-addresses',
            extraAddressesProps: {
              showShippingCheckBox: false,
              showBillingCheckBox: false,
            },
            getData: (next) => next.templateData,
            buildAddressRef: (companyAddressId, customerAddressUid) => (
              companyAddressId ? { companyAddressId } : { customerAddressUid }
            ),
            writeSelectedAddress: (addressRef) => addQuoteTemplateShippingAddress({
              templateId: quoteTemplateId,
              shippingAddress: addressRef,
            }),
            onSubmit: (event, formValid) => {
              if (!formValid) return;

              const formValues = getFormValues(event.target);

              const [regionCode, _regionId] = formValues.region?.split(',') || [];

              // iterate through the object entries and combine the values of keys that have
              // a prefix of 'street' into an array
              const streetInputValues = Object.entries(formValues)
                .filter(([key]) => key.startsWith('street'))
                .map(([_, value]) => value);

              const addressInput = {
                firstname: formValues.firstName,
                lastname: formValues.lastName,
                company: formValues.company,
                street: streetInputValues,
                city: formValues.city,
                region: regionCode,
                postcode: formValues.postcode,
                countryCode: formValues.countryCode,
                telephone: formValues.telephone,
              };

              // These values are not part of the standard address input
              const additionalAddressInput = {
                vat_id: formValues.vatId,
              };

              progressSpinner.removeAttribute('hidden');
              shippingInformation.setAttribute('hidden', true);

              addQuoteTemplateShippingAddress({
                templateId: quoteTemplateId,
                shippingAddress: {
                  address: {
                    ...addressInput,
                    additionalInput: additionalAddressInput,
                  },
                  customerNotes: formValues.customerNotes,
                },
              })
                .catch((error) => {
                  addressErrorContainer.removeAttribute('hidden');
                  UI.render(InLineAlert, {
                    type: 'error',
                    description: `${error}`,
                  })(addressErrorContainer);
                })
                .finally(() => {
                  progressSpinner.setAttribute('hidden', true);
                  shippingInformation.removeAttribute('hidden');
                });
            },
          }));
        },
      },
    })(block);
  } else {
    // Render the quote templates list view
    block.classList.add('negotiable-quote-template__list');
    block.setAttribute('data-quote-view', 'list');

    await negotiableQuoteRenderer.render(QuoteTemplatesListTable, {
      // Append quote template id to the url to navigate to render the details view
      onViewQuoteTemplate: (id) => {
        window.location.href = `${window.location.pathname}?quoteTemplateId=${id}`;
      },
      pageSize: 10,
      showItemRange: true,
      showPageSizePicker: true,
      showPagination: true,
    })(block);
  }

  // Render error when quote data fails to load
  events.on('quote-management/quote-data/error', ({ error }) => {
    UI.render(InLineAlert, {
      type: 'error',
      description: `${error}`,
    })(block);
  });
}
