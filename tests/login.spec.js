const { test,expect } = require('@playwright/test')
const path = require('path');
test('login success test',async ({page})=>{
    const filePath = path.join(__dirname, '..', 'login.html');
    await page.goto('file://' + filePath);

    await page.fill('#username', 'admin');
    await page.fill('#password', 'password');
    await page.click('button');
    await expect(page.locator('#message')).toBeVisible();
});