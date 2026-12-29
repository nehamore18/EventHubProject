// @ts-check
import { defineConfig, devices } from '@playwright/test';

const config=({
  testDir: './tests',
  retries:1,
  timeout :30*1000,
  expect:{
    timeout:5000
  },
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */

  projects: [
    {
      name:'chrome',
       use: {
          baseURL: 'https://eventhub.rahulshettyacademy.com',
          trace: 'retain-on-failure',
          browserName :'chromium',
          screenshot :'on',
          headless:false,
          video:'on-first-retry',
        },


   },
{
      name:'firefox',
       use: {
          baseURL: 'https://eventhub.rahulshettyacademy.com',
          trace: 'retain-on-failure',
          browserName :'firefox',
          screenshot :'on',
          headless:false,
          video:'on-first-retry',
        },

        
   },
   {
      name:'Safari',
       use: {
          baseURL: 'https://eventhub.rahulshettyacademy.com',
          trace: 'retain-on-failure',
          browserName :'webkit',
          screenshot :'on',
          headless:false,
          video:'on-first-retry',
        },

        
   },
   {
      name:'firefox',
       use: {
          baseURL: 'https://eventhub.rahulshettyacademy.com',
          trace: 'retain-on-failure',
          browserName :'firefox',
          screenshot :'on',
          headless:false,
          video:'on-first-retry',
        },

        
   },
   {
      name:'Mobile',
       use: {
          baseURL: 'https://eventhub.rahulshettyacademy.com',
          trace: 'retain-on-failure',
          browserName :'webkit',
          screenshot :'on',
          headless:false,
          video:'on-first-retry',
          ...devices['iPhone 12 Pro Max landscape']
        },

        
   },
  ]
});
module.exports=config;

