const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin} = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const cypressOnFix  = require("cypress-on-fix");
require('dotenv').config();

module.exports = defineConfig({
  projectId: "5ohi8g",
  retries: {
    runMode: 4,
    openMode: 0
  },
  env: {
    apiUrl: 'https://api.qaautomationlabs.com/v1',
    email_api: process.env.TEST_EMAIL_VALIDO,
    senha_api: process.env.TEST_SENHA_VALIDA,
    login_ui: process.env.LOGIN_UI,
    senha_ui: process.env.SENHA_UI,

  },
  e2e: {
    specPattern: ["cypress/e2e/**/**/*.feature", "cypress/e2e/**/**/*.{ts,js}"],
    async setupNodeEvents(on, config) {
      // implement node event listeners here
      on = cypressOnFix(on, config);
      require("cypress-mochawesome-reporter/plugin")(on);
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );
      return config;
    },
    baseUrl: "https://automationteststore.com",
  },
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "custom-title",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
});
