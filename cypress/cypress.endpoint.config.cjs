const { defineConfig } = require('cypress');

module.exports = defineConfig({
  video: false,
  retries: 0,
  defaultCommandTimeout: 5000,
  viewportWidth: 1280,
  viewportHeight: 900,
  e2e: {
    baseUrl: 'http://127.0.0.1:3100',
    supportFile: false,
    specPattern: 'src/tests/endpoint/*.cy.js',
  },
});
