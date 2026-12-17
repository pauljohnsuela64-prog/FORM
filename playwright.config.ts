import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'tests', testMatch:'**/*.spec.ts',
  webServer:{command:'npm exec -- vite preview --host 127.0.0.1 --port 4317 --strictPort',url:'http://127.0.0.1:4317'},
  use:{baseURL:'http://127.0.0.1:4317', channel:process.env.CI ? undefined : 'chrome'}
})
