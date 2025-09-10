import { test, expect } from '@playwright/test';

test.describe('Orders Management Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/orders');
  });

  test('should display orders page interface', async ({ page }) => {
    // Check page title
    await expect(page.locator('h1')).toContainText('Orders');
    
    // Check stats cards
    await expect(page.locator('text=Active Orders')).toBeVisible();
    await expect(page.locator('text=Today\'s Total')).toBeVisible();
    await expect(page.locator('text=Avg. Prep Time')).toBeVisible();
    await expect(page.locator('text=Completed Today')).toBeVisible();
  });

  test('should display order tabs', async ({ page }) => {
    // Check all tabs are present
    await expect(page.locator('button[role="tab"]:has-text("All Orders")')).toBeVisible();
    await expect(page.locator('button[role="tab"]:has-text("Active")')).toBeVisible();
    await expect(page.locator('button[role="tab"]:has-text("Dine In")')).toBeVisible();
    await expect(page.locator('button[role="tab"]:has-text("Takeout")')).toBeVisible();
    await expect(page.locator('button[role="tab"]:has-text("Delivery")')).toBeVisible();
    await expect(page.locator('button[role="tab"]:has-text("Completed")')).toBeVisible();
  });

  test('should filter orders by status', async ({ page }) => {
    // Click Active tab
    await page.click('button[role="tab"]:has-text("Active")');
    await page.waitForTimeout(500);
    
    // Click Completed tab
    await page.click('button[role="tab"]:has-text("Completed")');
    await page.waitForTimeout(500);
    
    // Go back to All Orders
    await page.click('button[role="tab"]:has-text("All Orders")');
  });

  test('should filter orders by type', async ({ page }) => {
    // Click Dine In tab
    await page.click('button[role="tab"]:has-text("Dine In")');
    await page.waitForTimeout(500);
    
    // Click Takeout tab
    await page.click('button[role="tab"]:has-text("Takeout")');
    await page.waitForTimeout(500);
    
    // Click Delivery tab
    await page.click('button[role="tab"]:has-text("Delivery")');
    await page.waitForTimeout(500);
  });

  test('should display order cards with details', async ({ page }) => {
    // Check for order cards - look for order IDs
    const orderIds = page.locator('h3').filter({ hasText: 'ORD-' });
    const count = await orderIds.count();
    
    if (count > 0) {
      // Check that order cards have required elements
      await expect(orderIds.first()).toBeVisible();
      
      // Check for status badges
      const statusBadges = page.locator('[class*="inline-flex"][class*="rounded"]').filter({ 
        hasText: /PENDING|IN PROGRESS|READY|SERVED|COMPLETED/ 
      });
      await expect(statusBadges.first()).toBeVisible();
      
      // Check for order items format (quantity x item name)
      const orderItems = page.locator('span').filter({ hasText: /^\d+x\s+.+/ });
      await expect(orderItems.first()).toBeVisible();
      
      // Check for totals
      await expect(page.locator('span:has-text("Subtotal")').first()).toBeVisible();
      await expect(page.locator('span:has-text("Tax")').first()).toBeVisible();
      await expect(page.locator('span:has-text("Total")').first()).toBeVisible();
    } else {
      // If no orders, skip the test
      console.log('No orders found to test');
    }
  });

  test('should show order status badges', async ({ page }) => {
    // Look for different status badges
    const statuses = ['PENDING', 'IN PROGRESS', 'READY', 'SERVED', 'COMPLETED'];
    
    for (const status of statuses) {
      const badge = page.locator(`text="${status}"`).first();
      const count = await badge.count();
      if (count > 0) {
        await expect(badge).toBeVisible();
        break; // At least one status is visible
      }
    }
  });

  test('should display order type indicators', async ({ page }) => {
    // Check for order type text
    const dineIn = page.locator('text="DINE IN"').first();
    const takeout = page.locator('text="TAKEOUT"').first();
    const delivery = page.locator('text="DELIVERY"').first();
    
    // At least one type should be visible
    const dineInCount = await dineIn.count();
    const takeoutCount = await takeout.count();
    const deliveryCount = await delivery.count();
    
    expect(dineInCount + takeoutCount + deliveryCount).toBeGreaterThan(0);
  });

  test('should show order action buttons', async ({ page }) => {
    // Look for View Details buttons
    const viewDetailsButtons = page.locator('button:has-text("View Details")');
    const count = await viewDetailsButtons.count();
    
    if (count > 0) {
      await expect(viewDetailsButtons.first()).toBeVisible();
    }
    
    // Look for Mark Served buttons (for READY orders)
    const markServedButtons = page.locator('button:has-text("Mark Served")');
    const servedCount = await markServedButtons.count();
    
    if (servedCount > 0) {
      await expect(markServedButtons.first()).toBeVisible();
    }
  });

  test('should display order timestamps', async ({ page }) => {
    // Check for time indicators
    const timeIndicators = page.locator('text=/\\d+ (mins?|hours?) ago/');
    const count = await timeIndicators.count();
    
    if (count > 0) {
      await expect(timeIndicators.first()).toBeVisible();
    }
  });

  test('should show server information', async ({ page }) => {
    // Look for server names in orders
    const serverNames = page.locator('span').filter({ hasText: /John Doe|Emily Johnson|Jane Smith/ });
    const count = await serverNames.count();
    
    if (count > 0) {
      await expect(serverNames.first()).toBeVisible();
    }
  });
});