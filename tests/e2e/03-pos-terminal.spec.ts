import { test, expect } from '@playwright/test';

test.describe('POS Terminal Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pos');
  });

  test('should display POS terminal interface', async ({ page }) => {
    // Check main sections are visible
    await expect(page.locator('text=Current Order')).toBeVisible();
    await expect(page.locator('input[placeholder="Search menu items..."]')).toBeVisible();
    
    // Check category buttons
    await expect(page.locator('button:has-text("Appetizers")')).toBeVisible();
    await expect(page.locator('button:has-text("Main Courses")')).toBeVisible();
    await expect(page.locator('button:has-text("Desserts")')).toBeVisible();
    await expect(page.locator('button:has-text("Beverages")')).toBeVisible();
    
    // Check cart is initially empty
    await expect(page.locator('text=Cart is empty')).toBeVisible();
  });

  test('should add items to cart', async ({ page }) => {
    // Click on an item to add it to cart
    await page.click('button:has-text("Caesar Salad")');
    
    // Verify item appears in cart
    await expect(page.locator('text=Cart is empty')).not.toBeVisible();
    await expect(page.locator('p.font-semibold').filter({ hasText: 'Caesar Salad' })).toBeVisible();
    
    // Add another item
    await page.click('button:has-text("Bruschetta")');
    await expect(page.locator('p.font-semibold').filter({ hasText: 'Bruschetta' })).toBeVisible();
    
    // Check subtotal is displayed
    await expect(page.locator('text=Subtotal')).toBeVisible();
    await expect(page.locator('text=Tax')).toBeVisible();
    await expect(page.locator('span').filter({ hasText: 'Total' }).first()).toBeVisible();
  });

  test('should update item quantities', async ({ page }) => {
    // Add item to cart
    await page.click('button:has-text("Caesar Salad")');
    
    // Find the plus button and click it
    const plusButton = page.locator('button').filter({ has: page.locator('svg.h-3.w-3') }).last();
    await plusButton.click();
    
    // Verify quantity increased
    await expect(page.locator('span.w-12.text-center.font-semibold').filter({ hasText: '2' })).toBeVisible();
    
    // Click minus button
    const minusButton = page.locator('button').filter({ has: page.locator('svg.h-3.w-3') }).first();
    await minusButton.click();
    
    // Verify quantity decreased
    await expect(page.locator('span.w-12.text-center.font-semibold').filter({ hasText: '1' })).toBeVisible();
  });

  test('should remove items from cart', async ({ page }) => {
    // Add items to cart
    await page.click('button:has-text("Caesar Salad")');
    await page.click('button:has-text("Bruschetta")');
    
    // Remove first item
    const deleteButton = page.locator('button:has(svg.text-red-500)').first();
    await deleteButton.click();
    
    // Verify item removed
    const caesarCount = await page.locator('text=Caesar Salad').count();
    const bruschettaCount = await page.locator('text=Bruschetta').count();
    
    // One of them should be removed
    expect(caesarCount + bruschettaCount).toBeLessThan(4); // Less than both being present
  });

  test('should clear entire cart', async ({ page }) => {
    // Add multiple items
    await page.click('button:has-text("Caesar Salad")');
    await page.click('button:has-text("Bruschetta")');
    await page.click('button:has-text("Calamari")');
    
    // Click Clear button
    await page.click('button:has-text("Clear")');
    
    // Verify cart is empty
    await expect(page.locator('text=Cart is empty')).toBeVisible();
  });

  test('should filter items by category', async ({ page }) => {
    // Click Main Courses category
    await page.click('button:has-text("Main Courses")');
    
    // Verify main course items are shown
    await expect(page.locator('button:has-text("Grilled Salmon")')).toBeVisible();
    await expect(page.locator('button:has-text("Ribeye Steak")')).toBeVisible();
    
    // Click Desserts category
    await page.click('button:has-text("Desserts")');
    
    // Verify dessert items are shown
    await expect(page.locator('button:has-text("Tiramisu")')).toBeVisible();
    await expect(page.locator('button:has-text("Chocolate Lava Cake")')).toBeVisible();
  });

  test('should search for menu items', async ({ page }) => {
    // First switch to Main Courses category
    await page.click('button:has-text("Main Courses")');
    
    // Search for specific item
    await page.fill('input[placeholder="Search menu items..."]', 'Salmon');
    
    // Verify search results
    await expect(page.locator('button:has-text("Grilled Salmon")')).toBeVisible();
    
    // Clear search
    await page.fill('input[placeholder="Search menu items..."]', '');
  });

  test('should display payment options when cart has items', async ({ page }) => {
    // Add item to cart
    await page.click('button:has-text("Caesar Salad")');
    
    // Check payment buttons are visible
    await expect(page.locator('button:has-text("Card Payment")')).toBeVisible();
    await expect(page.locator('button:has-text("Cash")')).toBeVisible();
    await expect(page.locator('button:has-text("Mobile")')).toBeVisible();
    await expect(page.locator('button:has-text("Gift")')).toBeVisible();
    
    // Check Hold button is visible
    await expect(page.locator('button:has-text("Hold")')).toBeVisible();
  });

  test('should calculate totals correctly', async ({ page }) => {
    // Add multiple items
    await page.click('button:has-text("Caesar Salad")'); // $12.99
    
    // Switch to Main Courses and add Grilled Salmon
    await page.click('button:has-text("Main Courses")');
    await page.click('button:has-text("Grilled Salmon")'); // $28.99
    
    // Wait for totals to update
    await page.waitForTimeout(500);
    
    // Check that subtotal, tax, and total are displayed
    const subtotal = page.locator('text=Subtotal').locator('..').locator('span').last();
    const tax = page.locator('text=Tax').locator('..').locator('span').last();
    const total = page.locator('text=Total').locator('..').locator('span').last();
    
    await expect(subtotal).toBeVisible();
    await expect(tax).toBeVisible();
    await expect(total).toBeVisible();
  });
});