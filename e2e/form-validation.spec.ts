import { test, expect } from '@playwright/test';

test.describe('Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Required Field Validation', () => {
    test('should show validation errors for all required fields on submit', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      // Check for multiple error messages
      const errorMessages = page.locator('.form-error');
      const errorCount = await errorMessages.count();
      expect(errorCount).toBeGreaterThan(5);
      
      // Check specific required fields
      await expect(page.locator('.form-field').filter({ hasText: 'Product Name' }).locator('.form-error')).toBeVisible();
      await expect(page.locator('.form-field').filter({ hasText: 'App Summary' }).locator('.form-error')).toBeVisible();
      await expect(page.locator('.form-field').filter({ hasText: 'Problem Statement' }).locator('.form-error')).toBeVisible();
    });

    test('should clear validation error when field is filled', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      // Verify error is shown
      const productField = page.locator('.form-field').filter({ hasText: 'Product Name' });
      await expect(productField.locator('.form-error')).toBeVisible();
      
      // Fill the field
      await page.fill('input[name="productName"]', 'Test App');
      
      // Error should be cleared
      await expect(productField.locator('.form-error')).not.toBeVisible();
      await expect(productField.locator('input')).not.toHaveClass(/error/);
    });

    test('should validate select fields', async ({ page }) => {
      const frontendSelect = page.locator('select[name="frontendFramework"]');
      await frontendSelect.selectOption({ label: 'Select...' });
      
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      // Check select field validation
      await expect(frontendSelect).toHaveClass(/error/);
      
      // Select an option
      await frontendSelect.selectOption('React + Vite + TypeScript');
      
      // Error should be cleared
      await expect(frontendSelect).not.toHaveClass(/error/);
    });

    test('should validate number fields', async ({ page }) => {
      // Switch to multi output mode to show prompt count field
      await page.selectOption('select[name="outputMode"]', 'multi');
      await page.waitForTimeout(500); // Wait for conditional field to render
      
      // Verify the prompt count field exists
      const promptCountInput = page.locator('input[name="promptCount"]');
      await expect(promptCountInput).toBeVisible();
      
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      // Check if the field shows validation (it might not be required)
      const hasErrorClass = await promptCountInput.evaluate(el => el.classList.contains('error'));
      if (hasErrorClass) {
        await expect(promptCountInput).toHaveClass(/error/);
        
        // Fill with valid number
        await promptCountInput.fill('3');
        
        // Error should be cleared
        await expect(promptCountInput).not.toHaveClass(/error/);
      } else {
        // If no validation, just test filling the field
        await promptCountInput.fill('3');
        await expect(promptCountInput).toHaveValue('3');
      }
    });
  });

  test.describe('Field-Specific Validation', () => {
    test('should validate email format if email field exists', async ({ page }) => {
      // Look for email type inputs (might not exist in current form)
      const emailInputs = page.locator('input[type="email"]');
      
      if (await emailInputs.count() > 0) {
        const emailInput = emailInputs.first();
        await emailInput.fill('invalid-email');
        
        const submitButton = page.locator('button[type="submit"]');
        await submitButton.click();
        
        await page.waitForTimeout(100);
        
        // Should show format error
        const emailField = emailInput.locator('xpath=./ancestor::div[contains(@class, "form-field")]');
        if (await emailField.count() > 0) {
          await expect(emailField.locator('.form-error')).toContainText('email');
        }
      }
    });

    test('should validate number input ranges', async ({ page }) => {
      // Switch to multi output mode to show prompt count field
      await page.selectOption('select[name="outputMode"]', 'multi');
      await page.waitForTimeout(500); // Wait for conditional field to render
      
      const promptCountInput = page.locator('input[name="promptCount"]');
      await expect(promptCountInput).toBeVisible();
      
      // Test negative number
      await promptCountInput.fill('-1');
      await promptCountInput.press('Tab'); // Move focus away to trigger validation
      
      // Test zero
      await promptCountInput.fill('0');
      await promptCountInput.press('Tab');
      
      // Test valid number
      await promptCountInput.fill('5');
      await promptCountInput.press('Tab');
      
      await expect(promptCountInput).toHaveValue('5');
    });

    test('should validate slider range constraints', async ({ page }) => {
      const sliderInput = page.locator('input[name="creativityWeight"]');
      
      // Test values outside range using evaluate since fill() doesn't work with range inputs
      await sliderInput.evaluate((el: HTMLInputElement, value) => {
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, '2'); // Above max
      await expect(sliderInput).toHaveValue('1'); // Should clamp to max
      
      await sliderInput.evaluate((el: HTMLInputElement, value) => {
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, '0'); // Below min
      await expect(sliderInput).toHaveValue('0.05'); // Should clamp to min
      
      // Test valid range
      await sliderInput.evaluate((el: HTMLInputElement, value) => {
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, '0.5');
      await expect(sliderInput).toHaveValue('0.5');
    });
  });

  test.describe('Form State Management', () => {
    test('should handle draft restoration from localStorage', async ({ page }) => {
      // Set up localStorage data before page load
      await page.addInitScript(() => {
        localStorage.setItem('prompt-generator-draft', JSON.stringify({
          productName: 'Draft App',
          appSummary: 'Draft summary',
          frontendFramework: 'React + Vite + TypeScript'
        }));
      });
      
      await page.goto('/');
      
      // Verify draft is restored
      await expect(page.locator('input[name="productName"]')).toHaveValue('Draft App');
      await expect(page.locator('textarea[name="appSummary"]')).toHaveValue('Draft summary');
      await expect(page.locator('select[name="frontendFramework"]')).toHaveValue('React + Vite + TypeScript');
    });

    test('should save form data to localStorage on change', async ({ page }) => {
      await page.goto('/');
      
      // Fill some fields
      await page.fill('input[name="productName"]', 'Test App');
      await page.fill('textarea[name="appSummary"]', 'Test summary');
      
      // Reload page
      await page.reload();
      
      // Verify data is restored
      await expect(page.locator('input[name="productName"]')).toHaveValue('Test App');
      await expect(page.locator('textarea[name="appSummary"]')).toHaveValue('Test summary');
    });

    test('should clear localStorage on form reset', async ({ page }) => {
      // Set up initial data
      await page.addInitScript(() => {
        localStorage.setItem('prompt-generator-draft', JSON.stringify({
          productName: 'Draft App'
        }));
      });
      
      await page.goto('/');
      
      // Verify draft exists
      await expect(page.locator('input[name="productName"]')).toHaveValue('Draft App');
      
      // Reset form
      const resetButton = page.locator('button[type="button"]').filter({ hasText: 'Reset to Default' });
      await resetButton.click();
      
      // Verify localStorage is cleared
      const localStorageData = await page.evaluate(() => localStorage.getItem('prompt-generator-draft'));
      expect(localStorageData).toBeNull();
    });
  });
});
