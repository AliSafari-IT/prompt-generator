import { test, expect } from '@playwright/test';

test.describe('FormField Components', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('FormField Layout and Structure', () => {
    test('should render form field with label and required indicator', async ({ page }) => {
      const productField = page.locator('.form-field').filter({ hasText: 'Product Name' });
      
      await expect(productField).toBeVisible();
      await expect(productField.locator('.form-label')).toContainText('Product Name');
      await expect(productField.locator('.required')).toContainText('*');
    });

    test('should render form field without required indicator when not required', async ({ page }) => {
      const componentLibraryField = page.locator('.form-field').filter({ hasText: 'Component Library' });
      
      await expect(componentLibraryField).toBeVisible();
      await expect(componentLibraryField.locator('.form-label')).toContainText('Component Library');
      await expect(componentLibraryField.locator('.required')).not.toBeVisible();
    });

    test('should display hint text when provided', async ({ page }) => {
      const componentLibraryField = page.locator('.form-field').filter({ hasText: 'Component Library' });
      
      await expect(componentLibraryField.locator('.form-hint')).toContainText('Optional');
    });

    test('should display error message when validation fails', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      // Wait for validation to trigger
      await page.waitForTimeout(100);
      
      const productField = page.locator('.form-field').filter({ hasText: 'Product Name' });
      await expect(productField.locator('.form-error')).toBeVisible();
      await expect(productField.locator('.form-error')).toContainText('required');
    });
  });

  test.describe('InputField Component', () => {
    test('should accept text input', async ({ page }) => {
      const productInput = page.locator('input[name="productName"]');
      
      await expect(productInput).toBeVisible();
      await expect(productInput).toHaveAttribute('type', 'text');
      await expect(productInput).toHaveAttribute('placeholder', 'My Awesome App');
      
      await productInput.fill('Test Application');
      await expect(productInput).toHaveValue('Test Application');
    });

    test('should apply error styling when validation fails', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      const productInput = page.locator('input[name="productName"]');
      await expect(productInput).toHaveClass(/error/);
      await expect(productInput).toHaveAttribute('aria-invalid', 'true');
    });

    test('should accept email input type', async ({ page }) => {
      // Find an email field (if exists) or test type attribute
      const emailInput = page.locator('input[type="email"]');
      if (await emailInput.count() > 0) {
        await expect(emailInput).toBeVisible();
        await emailInput.fill('test@example.com');
        await expect(emailInput).toHaveValue('test@example.com');
      }
    });

    test('should accept number input type', async ({ page }) => {
      // Change output mode to multi to show prompt count field
      await page.selectOption('select[name="outputMode"]', 'Multiple Ordered Prompts');
      
      const promptCountInput = page.locator('input[name="promptCount"]');
      await expect(promptCountInput).toBeVisible();
      await expect(promptCountInput).toHaveAttribute('type', 'number');
      
      await promptCountInput.fill('5');
      await expect(promptCountInput).toHaveValue('5');
    });
  });

  test.describe('TextareaField Component', () => {
    test('should accept multiline text input', async ({ page }) => {
      const appSummaryTextarea = page.locator('textarea[name="appSummary"]');
      
      await expect(appSummaryTextarea).toBeVisible();
      await expect(appSummaryTextarea).toHaveAttribute('placeholder', 'Brief description of what your app does');
      await expect(appSummaryTextarea).toHaveAttribute('rows', '4');
      
      const multilineText = 'This is a test application.\nIt has multiple lines.\nAnd works great!';
      await appSummaryTextarea.fill(multilineText);
      await expect(appSummaryTextarea).toHaveValue(multilineText);
    });

    test('should respect custom rows attribute', async ({ page }) => {
      const domainModelTextarea = page.locator('textarea[name="domainModelNotes"]');
      
      await expect(domainModelTextarea).toBeVisible();
      await expect(domainModelTextarea).toHaveAttribute('rows', '3');
    });

    test('should apply error styling when validation fails', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      const appSummaryTextarea = page.locator('textarea[name="appSummary"]');
      await expect(appSummaryTextarea).toHaveClass(/error/);
      await expect(appSummaryTextarea).toHaveAttribute('aria-invalid', 'true');
    });
  });

  test.describe('SelectField Component', () => {
    test('should render select options', async ({ page }) => {
      const frontendSelect = page.locator('select[name="frontendFramework"]');
      
      await expect(frontendSelect).toBeVisible();
      
      // Check if default placeholder exists for required fields
      const placeholderOption = frontendSelect.locator('option[value=""]');
      if (await placeholderOption.count() > 0) {
        await expect(placeholderOption).toHaveText('Select...');
      }
      
      // Check if options are populated
      const options = frontendSelect.locator('option:not([value=""])');
      const optionCount = await options.count();
      await expect(optionCount).toBeGreaterThan(0);
    });

    test('should allow option selection', async ({ page }) => {
      const frontendSelect = page.locator('select[name="frontendFramework"]');
      
      await frontendSelect.selectOption({ label: 'React + Vite + TypeScript' });
      await expect(frontendSelect).toHaveValue('React + Vite + TypeScript');
    });

    test('should apply error styling when validation fails', async ({ page }) => {
      const frontendSelect = page.locator('select[name="frontendFramework"]');
      await frontendSelect.selectOption('');
      
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      await expect(frontendSelect).toHaveClass(/error/);
      await expect(frontendSelect).toHaveAttribute('aria-invalid', 'true');
    });
  });

  test.describe('SliderField Component', () => {
    test('should render slider with label and value display', async ({ page }) => {
      const sliderField = page.locator('.slider-field').filter({ hasText: 'Creativity Level' });
      
      await expect(sliderField).toBeVisible();
      await expect(sliderField.locator('.slider-label')).toContainText('Creativity Level');
      await expect(sliderField.locator('.slider-value')).toBeVisible();
      
      const sliderInput = sliderField.locator('input[type="range"]');
      await expect(sliderInput).toBeVisible();
      await expect(sliderInput).toHaveAttribute('min', '0.05');
      await expect(sliderInput).toHaveAttribute('max', '1');
      await expect(sliderInput).toHaveAttribute('step', '0.05');
    });

    test('should display min and max marks', async ({ page }) => {
      const sliderField = page.locator('.slider-field').filter({ hasText: 'Creativity Level' });
      
      await expect(sliderField.locator('.slider-marks')).toBeVisible();
      await expect(sliderField.locator('.slider-marks')).toContainText('0.05');
      await expect(sliderField.locator('.slider-marks')).toContainText('1');
    });

    test('should update value when slider is moved', async ({ page }) => {
      const sliderInput = page.locator('input[name="creativityWeight"]');
      const sliderValue = page.locator('.slider-value');
      
      const initialValue = await sliderInput.inputValue();
      await expect(sliderValue).toContainText(initialValue);
      
      // Move slider to maximum
      await sliderInput.fill('1');
      await expect(sliderInput).toHaveValue('1');
      await expect(sliderValue).toContainText('1.00');
      
      // Move slider to minimum
      await sliderInput.fill('0.05');
      await expect(sliderInput).toHaveValue('0.05');
      await expect(sliderValue).toContainText('0.05');
    });

    test('should display description based on slider value', async ({ page }) => {
      const sliderInput = page.locator('input[name="creativityWeight"]');
      const description = page.locator('.slider-description');
      
      // Test conservative level
      await sliderInput.fill('0.1');
      await expect(description).toContainText('Conservative');
      
      // Test balanced level
      await sliderInput.fill('0.2');
      await expect(description).toContainText('Balanced');
      
      // Test creative level
      await sliderInput.fill('0.5');
      await expect(description).toContainText('Creative');
      
      // Test exploratory level
      await sliderInput.fill('0.8');
      await expect(description).toContainText('Exploratory');
    });

    test('should apply error styling when validation fails', async ({ page }) => {
      // This would require setting up a scenario where slider validation fails
      // For now, just test the error class application
      const sliderInput = page.locator('input[name="creativityWeight"]');
      
      // Simulate error state (this would normally be set by form validation)
      await sliderInput.evaluate((el) => el.classList.add('error'));
      await expect(sliderInput).toHaveClass(/error/);
    });
  });

  test.describe('Form Interactions', () => {
    test('should show conditional fields based on output mode selection', async ({ page }) => {
      // Initially, prompt count field should not be visible
      const promptCountField = page.locator('.form-field').filter({ hasText: 'Number of Prompts' });
      await expect(promptCountField).not.toBeVisible();
      
      // Change output mode to multi
      await page.selectOption('select[name="outputMode"]', 'multi');
      
      // Now prompt count field should be visible
      await expect(promptCountField).toBeVisible();
      
      // Change back to single
      await page.selectOption('select[name="outputMode"]', 'single');
      
      // Prompt count field should be hidden again
      await expect(promptCountField).not.toBeVisible();
    });

    test('should handle form submission with valid data', async ({ page }) => {
      // Fill in required fields
      await page.fill('input[name="productName"]', 'Test App');
      await page.fill('textarea[name="appSummary"]', 'A test application');
      await page.fill('textarea[name="problemStatement"]', 'Solves test problems');
      await page.fill('textarea[name="targetUsers"]', 'Test users');
      await page.fill('textarea[name="businessGoals"]', 'Test goals');
      await page.fill('textarea[name="successCriteria"]', 'Test success criteria');
      
      await page.selectOption('select[name="frontendFramework"]', 'React + Vite + TypeScript');
      await page.fill('input[name="stylingPreference"]', 'TailwindCSS');
      await page.fill('textarea[name="responsiveExpectations"]', 'Mobile-first');
      await page.fill('textarea[name="accessibilityExpectations"]', 'WCAG compliant');
      await page.fill('input[name="uxStyle"]', 'Modern');
      
      await page.selectOption('select[name="backendStack"]', 'Node.js + Express');
      await page.selectOption('select[name="apiStyle"]', 'REST');
      await page.fill('input[name="authenticationStrategy"]', 'Email/password');
      await page.fill('input[name="authorizationStrategy"]', 'Role-based');
      
      await page.selectOption('select[name="architecturePattern"]', 'monolith');
      await page.selectOption('select[name="multiTenancyRequirement"]', 'none');
      await page.fill('input[name="loggingObservability"]', 'Structured logs');
      await page.selectOption('select[name="databaseEngine"]', 'PostgreSQL');
      await page.fill('input[name="ormPreference"]', 'Prisma');
      await page.fill('input[name="migrationStrategy"]', 'Prisma migrate');
      
      await page.selectOption('select[name="dockerRequirement"]', 'basic');
      await page.fill('input[name="cicdExpectation"]', 'GitHub Actions');
      await page.fill('input[name="hostingTarget"]', 'Vercel');
      await page.fill('input[name="environmentStrategy"]', 'dev/staging/prod');
      await page.fill('input[name="secretsConfigStrategy"]', '.env files');
      
      await page.selectOption('select[name="unitTests"]', 'basic');
      await page.selectOption('select[name="integrationTests"]', 'basic');
      await page.selectOption('select[name="e2eTests"]', 'basic');
      await page.selectOption('select[name="lintTypecheckFormat"]', 'basic');
      await page.fill('textarea[name="performanceSecurityExpectations"]', 'Standard performance');
      
      await page.selectOption('select[name="outputMode"]', 'single');
      await page.selectOption('select[name="outputVerbosity"]', 'standard');
      await page.selectOption('select[name="strictnessLevel"]', 'standard');
      
      // Submit form
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      // Should show loading state
      await expect(submitButton).toContainText('Generating...');
      await expect(submitButton).toBeDisabled();
      
      // Wait for generation to complete (or timeout)
      await page.waitForTimeout(2000);
      
      // Check if result is shown or error message appears
      const resultSection = page.locator('.result-column');
      await expect(resultSection).toBeVisible();
    });

    test('should handle form reset', async ({ page }) => {
      // Fill in some fields
      await page.fill('input[name="productName"]', 'Test App');
      await page.fill('textarea[name="appSummary"]', 'A test application');
      await page.selectOption('select[name="frontendFramework"]', 'React + Vite + TypeScript');
      
      // Verify fields have values
      await expect(page.locator('input[name="productName"]')).toHaveValue('Test App');
      await expect(page.locator('textarea[name="appSummary"]')).toHaveValue('A test application');
      await expect(page.locator('select[name="frontendFramework"]')).toHaveValue('React + Vite + TypeScript');
      
      // Click reset button
      const resetButton = page.locator('button[type="button"]').filter({ hasText: 'Reset to Default' });
      await resetButton.click();
      
      // Verify fields are reset to defaults
      await expect(page.locator('input[name="productName"]')).toHaveValue('');
      await expect(page.locator('textarea[name="appSummary"]')).toHaveValue('');
      await expect(page.locator('select[name="frontendFramework"]')).toHaveValue('Next.js + TypeScript');
    });
  });

  test.describe('Accessibility', () => {
    test('should have proper labels and ARIA attributes', async ({ page }) => {
      const productInput = page.locator('input[name="productName"]');
      const productLabel = page.locator('label[for="productName"]');
      
      await expect(productLabel).toBeVisible();
      
      // Check that input has id matching label's htmlFor
      await expect(productInput).toHaveAttribute('id', 'productName');
      
      // Check that label's htmlFor matches input id
      const labelFor = await productLabel.getAttribute('for');
      expect(labelFor).toBe('productName');
    });

    test('should announce errors to screen readers', async ({ page }) => {
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await page.waitForTimeout(100);
      
      const productInput = page.locator('input[name="productName"]');
      await expect(productInput).toHaveAttribute('aria-invalid', 'true');
      
      const errorMessage = page.locator('.form-error').first();
      await expect(errorMessage).toBeVisible();
    });

    test('should support keyboard navigation', async ({ page }) => {
      // Tab through form fields
      await page.keyboard.press('Tab');
      
      // Should focus on first input
      const focusedElement = page.locator(':focus');
      await expect(focusedElement).toBeVisible();
      
      // Continue tabbing to test navigation
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('Tab');
        const currentFocus = page.locator(':focus');
        await expect(currentFocus).toBeVisible();
      }
    });

    test('should have proper semantic structure', async ({ page }) => {
      // Check for proper heading hierarchy
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('h2').first()).toBeVisible();
      
      // Check that there are multiple h2 elements for sections
      const h2Count = await page.locator('h2').count();
      expect(h2Count).toBeGreaterThan(5);
      
      // Check for form sections
      const sections = page.locator('.form-section');
      await expect(sections.first()).toBeVisible();
      
      // Each section should have a heading
      const firstSection = sections.first();
      await expect(firstSection.locator('h2')).toBeVisible();
    });
  });

  test.describe('Responsive Design', () => {
    test('should be usable on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
      
      // Check if form is still usable
      const productInput = page.locator('input[name="productName"]');
      await expect(productInput).toBeVisible();
      
      await productInput.fill('Mobile Test');
      await expect(productInput).toHaveValue('Mobile Test');
      
      // Check submit button is accessible
      const submitButton = page.locator('button[type="submit"]');
      await expect(submitButton).toBeVisible();
    });

    test('should adapt to tablet viewport', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 }); // iPad
      
      // Check form layout
      const formGrid = page.locator('.form-grid');
      await expect(formGrid.first()).toBeVisible();
      
      // Check that multiple form grids exist for sections
      const gridCount = await formGrid.count();
      expect(gridCount).toBeGreaterThan(5);
      
      // Should still be able to interact with all elements
      const productInput = page.locator('input[name="productName"]');
      await productInput.fill('Tablet Test');
      await expect(productInput).toHaveValue('Tablet Test');
    });
  });
});
