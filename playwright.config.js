import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./e2e',use:{baseURL:'http://127.0.0.1:4173/lift-market/',headless:true,viewport:{width:1440,height:900}},webServer:{command:'npm run preview -- --host 127.0.0.1 --port 4173 --base /lift-market/',url:'http://127.0.0.1:4173/lift-market/',reuseExistingServer:false},timeout:30000});
