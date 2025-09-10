import { test, expect } from '@playwright/test';

test.describe('Navigation Flow', () => {
  test('should navigate through all main pages', async ({ page }) => {
    // Start from home page
    await page.goto('/');
    
    // Verify home page loaded
    await expect(page).toHaveTitle(/Restaurant POS System/);
    await expect(page.locator('h1')).toContainText('Restaurant POS System');
    
    // Navigate to Dashboard
    await page.click('text=Go to Dashboard');
    await page.waitForURL('**/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
    
    // Navigate to POS Terminal
    await page.goto('/');
    await page.click('text=Open POS Terminal');
    await page.waitForURL('**/pos');
    await expect(page.locator('h2')).toContainText('Current Order');
    
    // Navigate to Orders
    await page.goto('/');
    await page.locator('text=Orders').first().click();
    await page.waitForURL('**/orders');
    await expect(page.locator('h1')).toContainText('Orders');
    
    // Navigate to Tables
    await page.goto('/');
    await page.locator('text=Tables').first().click();
    await page.waitForURL('**/tables');
    await expect(page.locator('h1')).toContainText('Table Management');
    
    // Navigate to Menu
    await page.goto('/');
    await page.locator('text=Menu').first().click();
    await page.waitForURL('**/menu');
    await expect(page.locator('h1')).toContainText('Menu Management');
  });

  test('should display all navigation cards on home page', async ({ page }) => {
    await page.goto('/');
    
    // Check all cards are present
    const cards = [
      'POS Terminal',
      'Orders',
      'Tables',
      'Menu',
      'Analytics',
      'Staff'
    ];
    
    for (const cardTitle of cards) {
      await expect(page.locator('h3').filter({ hasText: cardTitle })).toBeVisible();
    }
  });
});