import { getConfigValue } from '@dropins/tools/lib/aem/configs.js';
import { loadCSS } from './aem.js';

async function warn() {
  const { default: createModal } = await import(`${window.hlx.codeBasePath}/blocks/modal/modal.js`);
  const content = document.createElement('div');
  content.innerHTML = `
    <div class="commerce-config-warning-heading">
      <h2 id="commerce-config-warning-title">Developer configuration warning</h2>
    </div>
    <p id="commerce-config-warning-description">Adobe Commerce Optimizer is enabled for this site,
    but <code>commerce-core-endpoint</code> is empty. ACO-only endpoints do not support core
    capabilities such as cart, checkout, or customer accounts.</p>
    <p id="commerce-config-warning-action"><a href="https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#configuration-sections" title="Storefront Configuration" target="_blank" rel="noopener noreferrer">Configure</a>
    a working <code>commerce-core-endpoint</code> to use these features.</p>
  `;
  const [modal] = await Promise.all([
    createModal([content]),
    loadCSS(`${window.hlx.codeBasePath}/styles/commerce-config-warning.css`),
  ]);
  modal.block.classList.add('commerce-config-warning');
  content.querySelector('.commerce-config-warning-heading')
    .append(modal.block.querySelector('.close-button'));
  const dialog = modal.block.querySelector('dialog');
  dialog.setAttribute('role', 'alertdialog');
  dialog.setAttribute('aria-labelledby', 'commerce-config-warning-title');
  dialog.setAttribute('aria-describedby', 'commerce-config-warning-description commerce-config-warning-action');
  modal.showModal();
}

const optimizer = getConfigValue('adobe-commerce-optimizer');
const coreEndpoint = getConfigValue('commerce-core-endpoint');
if ((optimizer === true || optimizer === 'true') && coreEndpoint === '') {
  if (document.prerendering) {
    document.addEventListener('prerenderingchange', warn, { once: true });
  } else {
    warn();
  }
}
