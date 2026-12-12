exports.config = {
  hostname: "hub-cloud.browserstack.com",
  path: "/wd/hub",
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  specs: ["./test/specs/**/*.js"],
  maxInstances: 1,

  capabilities: [
    {
      platformName: "Android",
      "appium:app": "bs://700670efdbd6b52e04cf32b4e80c0630a0d5e85b",
      "appium:deviceName": "Samsung Galaxy S23",
      "appium:platformVersion": "13.0",
      "bstack:options": {
        projectName: "Encore Hackathon",
        buildName: "Encore Hackathon",
        sessionName: "Smoke test",
      },
    },
  ],

  logLevel: "info",
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { ui: "bdd", timeout: 180000 },
};
