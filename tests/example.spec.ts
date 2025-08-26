// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });


import {test} from "@playwright/test";

import {testLogin} from './commands/login';

test('test', async ({ page }) => {
  await testLogin(page);

// Single selection matching the value or label
await page.getByLabel("Choose a color").selectOption("blue");

// Single selection matching the label
await page.getByLabel("Choose a color").selectOption({ label : "blue" });

// Multiple selected items
await page.getByLabel("Choose multiple colors").selectOption([{label:"blue"}, {label: "green"},  {label: "green"}]);
});