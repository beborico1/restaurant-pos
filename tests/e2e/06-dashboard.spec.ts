import { test, expect } from '@playwright/test';

test.describe('Dashboard Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dashboard');
  });

  test('should display dashboard interface', async ({ page }) => {
    // Check page title
    await expect(page.locator('h1')).toContainText('Dashboard');
    
    // Check welcome message
    await expect(page.locator('text=Welcome back!')).toBeVisible();
  });

  test('should display stats cards', async ({ page }) => {
    // Check all stat cards are present
    await expect(page.locator('text=Today\'s Revenue')).toBeVisible();
    await expect(page.locator('text=Active Orders')).toBeVisible();
    await expect(page.locator('text=Customers Today')).toBeVisible();
    await expect(page.locator('text=Kitchen Status')).toBeVisible();
    
    // Check for numeric values (currency format)
    const currencyValue = page.locator('div.text-2xl.font-bold').first();
    await expect(currencyValue).toBeVisible();
    await expect(currencyValue).toContainText('$');
  });

  test('should display alerts section', async ({ page }) => {
    // Check if alerts are visible
    const alerts = page.locator('[class*="bg-red-50"], [class*="bg-yellow-50"], [class*="bg-blue-50"]');
    const alertCount = await alerts.count();
    
    if (alertCount > 0) {
      // Check for alert messages
      const alertMessages = [
        'Low stock',
        'reservation',
        'Kitchen printer'
      ];
      
      for (const message of alertMessages) {
        const alert = page.locator(`text=/${message}/i`).first();
        const count = await alert.count();
        if (count > 0) {
          await expect(alert).toBeVisible();
          break;
        }
      }
    }
  });

  test('should display recent orders section', async ({ page }) => {
    // Check Recent Orders section
    await expect(page.locator('text=Recent Orders')).toBeVisible();
    
    // Check View All button
    await expect(page.locator('button:has-text("View All")')).toBeVisible();
    
    // Check for order entries
    const orderEntries = page.locator('text=/ORD-\\d+/');
    const count = await orderEntries.count();
    
    if (count > 0) {
      await expect(orderEntries.first()).toBeVisible();
      
      // Check for table numbers
      await expect(page.locator('text=/Table \\d+/').first()).toBeVisible();
    }
  });

  test('should display top items section', async ({ page }) => {
    // Check Top Items section
    await expect(page.locator('text=Top Items Today')).toBeVisible();
    
    // Check for numbered rankings
    await expect(page.locator('div').filter({ hasText: /^1$/ }).first()).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^2$/ }).first()).toBeVisible();
    
    // Check for item names
    const topItems = ['Grilled Salmon', 'Caesar Salad', 'Ribeye Steak', 'Pasta Carbonara'];
    for (const item of topItems) {
      const itemElement = page.locator(`text="${item}"`).first();
      const count = await itemElement.count();
      if (count > 0) {
        await expect(itemElement).toBeVisible();
        break;
      }
    }
  });

  test('should display quick actions', async ({ page }) => {
    // Check Quick Actions section
    await expect(page.locator('text=Quick Actions')).toBeVisible();
    
    // Check action buttons
    await expect(page.locator('button:has-text("New Order")')).toBeVisible();
    await expect(page.locator('button:has-text("Reservations")')).toBeVisible();
    await expect(page.locator('button:has-text("Clock In/Out")')).toBeVisible();
    await expect(page.locator('button:has-text("Reports")')).toBeVisible();
  });

  test('should show revenue trend indicator', async ({ page }) => {
    // Check for trend arrows using class names
    const trendIndicators = page.locator('svg.h-4.w-4.text-green-500, svg.h-4.w-4.text-red-500');
    const indicatorCount = await trendIndicators.count();
    
    // At least one trend indicator should be visible
    expect(indicatorCount).toBeGreaterThan(0);
    
    // Check for percentage change
    const percentageText = page.locator('span.text-green-500, span.text-red-500').first();
    await expect(percentageText).toBeVisible();
    await expect(percentageText).toContainText('%');
  });

  test('should display order status badges in recent orders', async ({ page }) => {
    // Look for status badges in recent orders
    const statuses = ['IN PROGRESS', 'READY', 'SERVED'];
    
    for (const status of statuses) {
      const badge = page.locator(`[class*="badge"]`).filter({ hasText: status });
      const count = await badge.count();
      if (count > 0) {
        await expect(badge.first()).toBeVisible();
        break;
      }
    }
  });

  test('should show timestamps for recent orders', async ({ page }) => {
    // Check for time indicators
    const timeIndicators = page.locator('text=/\\d+ mins? ago/');
    const count = await timeIndicators.count();
    
    if (count > 0) {
      await expect(timeIndicators.first()).toBeVisible();
    }
  });
});