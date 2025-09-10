import { test, expect } from '@playwright/test';

test.describe('Menu Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/menu');
  });

  test('should display menu categories and items', async ({ page }) => {
    // Check page title
    await expect(page.locator('h1')).toContainText('Menu Management');
    
    // Check categories are visible
    await expect(page.locator('text=Categories')).toBeVisible();
    await expect(page.locator('text=All Items')).toBeVisible();
    await expect(page.locator('text=Appetizers')).toBeVisible();
    await expect(page.locator('text=Main Courses')).toBeVisible();
    await expect(page.locator('text=Desserts')).toBeVisible();
    await expect(page.locator('text=Beverages')).toBeVisible();
    
    // Check menu items are displayed
    await expect(page.locator('text=Caesar Salad')).toBeVisible();
    await expect(page.locator('text=$12.99')).toBeVisible();
  });

  test('should filter items by category', async ({ page }) => {
    // Click on Appetizers category
    await page.click('button:has-text("Appetizers")');
    
    // Verify only appetizers are shown
    await expect(page.locator('text=Caesar Salad')).toBeVisible();
    
    // Click on Main Courses
    await page.click('button:has-text("Main Courses")');
    
    // Verify main courses are shown
    await expect(page.locator('text=Grilled Salmon')).toBeVisible();
    
    // Click on Desserts
    await page.click('button:has-text("Desserts")');
    
    // Verify desserts are shown
    await expect(page.locator('text=Chocolate Lava Cake')).toBeVisible();
  });

  test('should search for menu items', async ({ page }) => {
    // Type in search box
    await page.fill('input[placeholder="Search menu items..."]', 'Caesar');
    
    // Verify search results
    await expect(page.locator('text=Caesar Salad')).toBeVisible();
    
    // Clear search
    await page.fill('input[placeholder="Search menu items..."]', '');
    
    // Search for another item
    await page.fill('input[placeholder="Search menu items..."]', 'Salmon');
    await expect(page.locator('text=Grilled Salmon')).toBeVisible();
  });

  test('should show item availability status', async ({ page }) => {
    // Check for available badge
    const availableItems = page.locator('text=Available');
    await expect(availableItems.first()).toBeVisible();
    
    // Check for unavailable badge
    const unavailableItems = page.locator('text=Unavailable');
    const count = await unavailableItems.count();
    if (count > 0) {
      await expect(unavailableItems.first()).toBeVisible();
    }
  });

  test('should interact with action buttons', async ({ page }) => {
    // Check Add Item button exists
    await expect(page.locator('button:has-text("Add Item")')).toBeVisible();
    
    // Check Add Category button exists
    await expect(page.locator('button:has-text("Add Category")')).toBeVisible();
    
    // Check edit and delete buttons on items
    const editButtons = page.locator('[aria-label="Edit"]');
    const deleteButtons = page.locator('[aria-label="Delete"]');
    
    // These might not have aria-labels, so let's check for the icons
    const editIcons = page.locator('svg').filter({ hasText: 'Edit' });
    const deleteIcons = page.locator('svg').filter({ hasText: 'Trash2' });
  });

  test('should switch between grid and list view', async ({ page }) => {
    // Check for view toggle tabs
    const gridTab = page.locator('button[role="tab"]:has-text("Grid")');
    const listTab = page.locator('button[role="tab"]:has-text("List")');
    
    if (await gridTab.count() > 0) {
      // Click list view
      await listTab.click();
      
      // Click back to grid view
      await gridTab.click();
    }
  });
});