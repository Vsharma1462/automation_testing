e2e: {
  specPattern: "cypress/e2e/**/*.feature",
  async setupNodeEvents(on, config) {
    await addCucumberPreprocessorPlugin(on, config);
    on("file:preprocessor", createBundler({
      plugins: [createEsbuildPlugin(config)]
    }));
    require('cypress-mochawesome-reporter/plugin')(on);
    return config;
  }
}
