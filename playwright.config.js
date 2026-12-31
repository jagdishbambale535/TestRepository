// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';

const Config = ({
  testDir: './tests',
  timeout : 5*1000,
  expect : {
    timeout : 10_000,
  },
  reporter : 'html',
  retries : 0,
  workers:4,
  use: {
    browserName : 'chromium',
    headless : true,
    screenshot : 'only-on-failure',
    trace : 'retain-on-failure',
  },

  // projects :[
  //   {
  //     name: 'webkit',
  //     use:{
  //       ...devices['iPhone 17 Pro'],
  //     }
  //   }
  // ]
});
module.exports = Config


