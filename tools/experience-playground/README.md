# Experience Playground preview helper

1. Open [Experience Playground in DA](https://da.live/app/adobe-commerce/storefront-tools/tools/experience-playground/experience-playground?ref=experience-playground) in Chrome.
2. Keep **Storefront site** set to `https://experience-playground--aem-boilerplate-commerce--hlxsites.aem.page`.
3. Choose a scenario and click **Prepare preview**. For PLP, leave the path blank to automatically find a catalog category with a published Product List Page, or enter a path manually. No local proxy is needed.

[`index.html`](./index.html) is the iframe entry point. [`preview.js`](./preview.js)
loads the storefront in a credentialless iframe and waits for the shared bridge
to prepare the isolated session before starting the storefront modules. The UI,
bridge, and scenarios live in [Storefront Tools](https://github.com/adobe-commerce/storefront-tools/tree/experience-playground/tools/experience-playground).

This helper replaces the one on Thunderbolts ACO. It lives on
`experience-playground`, which was created from `integration`; it is not installed
on `integration` itself. Use the helper only on EDS preview branches backed by a
test Commerce environment.
