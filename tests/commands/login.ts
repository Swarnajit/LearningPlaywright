const {expect} = require('@playwright/test')

export async function testLogin(page)
{
	await page.goto('https://parabank.parasoft.com/');
	await page.getByRole('link', { name: 'Sign in' }).click();
	await page.getByLabel('Username or email address').click();
	await page.getByLabel('Username or email address').fill('swarnajit.adhikary@yahoo.in');
	// await page.getByLabel('Username or email address').clear();
	// await page.getByLabel('Username or email address').pressSequentially("abcd",{delay:500});
	await page.getByLabel('Password').click();
	await page.getByLabel('Password').fill('Jhilam@1992');
	await page.getByRole('button', { name: 'Sign in', exact: true }).click();
	await expect(page.getByLabel('Open user navigation menu')).toBeVisible();
	await page.getByLabel('Open user navigation menu').click();
	await page.getByLabel('Sign out').click();


}
