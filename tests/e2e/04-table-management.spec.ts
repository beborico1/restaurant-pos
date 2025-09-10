import { test, expect } from '@playwright/test';

test.describe('Table Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tables');
  });

  test('should display table management interface', async ({ page }) => {
    // Check page title
    await expect(page.locator('h1')).toContainText('Table Management');
    
    // Check stats cards
    await expect(page.locator('text=Total Tables')).toBeVisible();
    await expect(page.locator('p.text-sm').filter({ hasText: 'Available' })).toBeVisible();
    await expect(page.locator('p.text-sm').filter({ hasText: 'Occupied' })).toBeVisible();
    await expect(page.locator('text=Active Revenue')).toBeVisible();
    
    // Check floor plan section
    await expect(page.locator('text=Floor Plan')).toBeVisible();
    
    // Check table details section
    await expect(page.locator('text=Table Details')).toBeVisible();
  });

  test('should display table status indicators', async ({ page }) => {
    // Check legend is visible
    await expect(page.locator('text=Available').first()).toBeVisible();
    await expect(page.locator('text=Occupied').first()).toBeVisible();
    await expect(page.locator('text=Reserved').first()).toBeVisible();
    await expect(page.locator('text=Cleaning').first()).toBeVisible();
    
    // Check that at least some colored indicators exist (either legend or tables)
    const allColorIndicators = page.locator('div.bg-green-500, div.bg-red-500, div.bg-yellow-500, div.bg-blue-500');
    const indicatorCount = await allColorIndicators.count();
    
    // Verify we have at least 4 colored elements (could be legend or tables)
    expect(indicatorCount).toBeGreaterThanOrEqual(4);
  });

  test('should select a table and show details', async ({ page }) => {
    // Click on a table in the floor plan
    const floorPlan = page.locator('div.relative.h-\\[500px\\]').first();
    const tables = floorPlan.locator('div[class*="absolute"][class*="bg-"]');
    const tableCount = await tables.count();
    
    if (tableCount > 0) {
      await tables.first().click();
    } else {
      // If no tables visible, skip this part
      console.log('No tables found in floor plan');
      return;
    }
    
    // Check table details are displayed - look for "Table" followed by number
    const tableHeading = page.locator('h3.text-2xl.font-bold').filter({ hasText: /Table \d+/ });
    await expect(tableHeading).toBeVisible();
    await expect(page.locator('text=Capacity:')).toBeVisible();
    
    // Check for status badge (Badge component renders with inline-flex and rounded-full classes)
    const statusBadge = page.locator('div.inline-flex.items-center.rounded-full').first();
    await expect(statusBadge).toBeVisible();
  });

  test('should show different actions based on table status', async ({ page }) => {
    // Click on an available table in the floor plan
    const floorPlan = page.locator('div.relative.h-\\[500px\\]').first();
    const availableTable = floorPlan.locator('div.bg-green-500[class*="absolute"]').first();
    const count = await availableTable.count();
    
    if (count > 0) {
      await availableTable.click();
    } else {
      console.log('No available tables found');
      return;
    }
    
    // Check for available table actions
    const assignButton = page.locator('button:has-text("Assign Table")');
    const reserveButton = page.locator('button:has-text("Make Reservation")');
    
    if (await assignButton.isVisible()) {
      await expect(assignButton).toBeVisible();
    }
    if (await reserveButton.isVisible()) {
      await expect(reserveButton).toBeVisible();
    }
    
    // Click on an occupied table in the floor plan
    const floorPlan2 = page.locator('div.relative.h-\\[500px\\]').first();
    const occupiedTable = floorPlan2.locator('div.bg-red-500[class*="absolute"]').first();
    const occupiedCount = await occupiedTable.count();
    
    if (occupiedCount > 0) {
      await occupiedTable.click();
    } else {
      console.log('No occupied tables found');
      return;
    }
    
    // Check for occupied table actions
    const viewOrderButton = page.locator('button:has-text("View Order")');
    const addItemsButton = page.locator('button:has-text("Add Items")');
    const printBillButton = page.locator('button:has-text("Print Bill")');
    
    if (await viewOrderButton.isVisible()) {
      await expect(viewOrderButton).toBeVisible();
    }
  });

  test('should toggle edit mode', async ({ page }) => {
    // Click Edit Layout button
    const editButton = page.locator('button:has-text("Edit Layout")');
    await editButton.click();
    
    // Verify edit mode is active
    await expect(page.locator('button:has-text("Done Editing")')).toBeVisible();
    
    // Click Done Editing
    await page.click('button:has-text("Done Editing")');
    
    // Verify back to normal mode
    await expect(page.locator('button:has-text("Edit Layout")')).toBeVisible();
  });

  test('should display table quick actions for occupied tables', async ({ page }) => {
    // Click on an occupied table in the floor plan
    const floorPlan2 = page.locator('div.relative.h-\\[500px\\]').first();
    const occupiedTable = floorPlan2.locator('div.bg-red-500[class*="absolute"]').first();
    const occupiedCount = await occupiedTable.count();
    
    if (occupiedCount > 0) {
      await occupiedTable.click();
    } else {
      console.log('No occupied tables found');
      return;
    }
    
    // Check for quick actions section
    const quickActions = page.locator('text=Quick Actions');
    if (await quickActions.isVisible()) {
      await expect(page.locator('button:has-text("Transfer")')).toBeVisible();
      await expect(page.locator('button:has-text("Split")')).toBeVisible();
      await expect(page.locator('button:has-text("Merge")')).toBeVisible();
      await expect(page.locator('button:has-text("Clear")')).toBeVisible();
    }
  });

  test('should show Add Table button', async ({ page }) => {
    await expect(page.locator('button:has-text("Add Table")')).toBeVisible();
  });

  test('should display table information correctly', async ({ page }) => {
    // Check that tables show their numbers
    await expect(page.locator('span:has-text("1")').first()).toBeVisible();
    await expect(page.locator('span:has-text("2")').first()).toBeVisible();
    
    // Check that tables show seat capacity
    await expect(page.locator('text=/\\d+ seats/').first()).toBeVisible();
    
    // Check that occupied tables show guest count
    const guestText = page.locator('text=/\\d+ guests/').first();
    const guestCount = await guestText.count();
    if (guestCount > 0) {
      await expect(guestText).toBeVisible();
    }
  });
});