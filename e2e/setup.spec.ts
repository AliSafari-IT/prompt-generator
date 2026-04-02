import { test, expect } from '@playwright/test';

test.describe('Application Setup', () => {
  test('should load the main page successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check page title
    await expect(page).toHaveTitle(/Prompt Generator/);
    
    // Check main heading
    await expect(page.locator('h1')).toContainText('Build implementation-ready prompts');
    
    // Check form is present
    await expect(page.locator('form.prompt-form')).toBeVisible();
    
    // Check submit button
    await expect(page.locator('button[type="submit"]')).toContainText('Generate Prompt');
  });

  test('should have all required form sections', async ({ page }) => {
    await page.goto('/');
    
    // Check main sections exist
    await expect(page.locator('h2').filter({ hasText: 'Quick Start Templates' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Product Definition' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Frontend Requirements' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Backend Requirements' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Architecture & Database' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Deployment & DevOps' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Testing & Quality' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Output Configuration' })).toBeVisible();
    await expect(page.locator('h2').filter({ hasText: 'Constraints & Scope' })).toBeVisible();
  });

  test('should handle basic form interaction', async ({ page }) => {
    await page.goto('/');
    
    // Fill required fields to allow submission
    await page.fill('input[name="productName"]', 'Test Application');
    await page.fill('textarea[name="appSummary"]', 'A test application for demonstration');
    await page.fill('textarea[name="problemStatement"]', 'Test problem statement');
    await page.fill('textarea[name="targetUsers"]', 'Test users');
    await page.fill('textarea[name="businessGoals"]', 'Test business goals');
    await page.fill('textarea[name="successCriteria"]', 'Test success criteria');
    
    // Verify values were set
    await expect(page.locator('input[name="productName"]')).toHaveValue('Test Application');
    
    // Submit form (should show loading state)
    await page.click('button[type="submit"]');
    
    // Should show loading state briefly
    await expect(page.locator('button[type="submit"]')).toContainText('Generating...');
  });
});
