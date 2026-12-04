
import { test, expect } from '@playwright/test';

// Test 1: Successful login
test('standard user can log in successfully', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

// Test 2: Locked-out user cannot log in
test('locked out user cannot log in', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Epic sadface: Sorry, this user has been locked out.')
  ).toBeVisible();

  await expect(page).toHaveURL('/');
});

// Test 3: Unauthenticated user cannot access inventory
test('unauthenticated user cannot access inventory page', async ({ page }) => {
  await page.goto('/inventory.html');

  await expect(page).toHaveURL('/');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});

// Test 4: User can add two products to cart
test('user can add two products to cart', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  await page.locator('.shopping_cart_link').click();

  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
});

// Test 5: User can log out successfully
test('user can log out successfully', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await page.locator('#react-burger-menu-btn').click();

  const logoutButton = page.locator('#logout_sidebar_link');

  await expect(logoutButton).toBeVisible();
  await logoutButton.click();

  await expect(page).toHaveURL('/');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
