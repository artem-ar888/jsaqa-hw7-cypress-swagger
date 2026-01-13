const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '4ar9ni',
  retries: 2,
  e2e: {
    baseUrl: "https://petstore.swagger.io/v2",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});