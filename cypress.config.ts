import { defineConfig } from "cypress";

export default defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    charts: true,
    reportPageTitle: "Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    code: false
  },
  e2e: {
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    supportFile: 'cypress/support/index.ts',
    baseUrl: 'https://restful-booker.herokuapp.com/',
    expose: {
      logResponse: true,
      checkAllBookingIds: false
    }
  }
});
