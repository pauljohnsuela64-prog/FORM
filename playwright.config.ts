import { defineConfig } from '@playwright/test'
export default defineConfig({
  // Isolate native snapshot capture from simultaneous Chromium navigations.
  workers: process.env.FORM_CROSS==='1'?2:1,
  testDir:'tests', testMatch:'**/*.spec.ts',
  webServer:{command:'npm exec -- vite preview --host 127.0.0.1 --port 4317 --strictPort',url:'http://127.0.0.1:4317'},
  use:{baseURL:'http://127.0.0.1:4317'},
  projects:process.env.FORM_CROSS==='1'?[
    {name:'firefox',use:{browserName:'firefox',launchOptions:{executablePath:process.env.FIREFOX}}},
    {name:'webkit',use:{browserName:'webkit',launchOptions:{executablePath:process.env.WEBKIT}}}
  ]:[{name:'chromium',use:{channel:process.env.CI ? undefined : 'chrome'}}]
})
