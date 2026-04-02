import { test, expect } from '@playwright/test';

test.describe('User Workflows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Complete Form Submission Workflow', () => {
    test('should handle complete form submission with all sections', async ({ page }) => {
      // Fill Product Definition section
      await page.fill('input[name="productName"]', 'E-Commerce Platform');
      await page.fill('textarea[name="appSummary"]', 'A modern e-commerce platform with inventory management and payment processing');
      await page.fill('textarea[name="problemStatement"]', 'Small businesses need an affordable, easy-to-use online store solution');
      await page.fill('textarea[name="targetUsers"]', 'Small to medium-sized business owners, entrepreneurs');
      await page.fill('textarea[name="businessGoals"]', 'Increase online sales, reduce operational costs, improve customer experience');
      await page.fill('textarea[name="successCriteria"]', '100+ active stores, 95% uptime, positive user feedback');

      // Fill Frontend Requirements section
      await page.selectOption('select[name="frontendFramework"]', 'Next.js + TypeScript');
      await page.fill('input[name="stylingPreference"]', 'TailwindCSS with custom components');
      await page.fill('input[name="componentLibrary"]', 'shadcn/ui');
      await page.fill('textarea[name="responsiveExpectations"]', 'Mobile-first design, tablet support, desktop optimization');
      await page.fill('textarea[name="accessibilityExpectations"]', 'WCAG 2.1 AA compliance, keyboard navigation, screen reader support');
      await page.fill('input[name="i18nExpectations"]', 'English only initially, planned multi-language support');
      await page.fill('input[name="uxStyle"]', 'Clean, modern, professional with focus on usability');

      // Fill Backend Requirements section
      await page.selectOption('select[name="backendStack"]', 'Node.js + Express');
      await page.selectOption('select[name="apiStyle"]', 'REST');
      await page.fill('input[name="authenticationStrategy"]', 'Email/password with JWT tokens');
      await page.fill('input[name="authorizationStrategy"]', 'Role-based access control (RBAC)');
      await page.fill('input[name="backgroundJobs"]', 'Bull queue for email notifications and order processing');
      await page.fill('input[name="fileUploadNeeds"]', 'Product images to S3, document uploads to local storage');
      await page.fill('input[name="notificationNeeds"]', 'Email notifications, in-app alerts, SMS for critical updates');

      // Fill Architecture & Database section
      await page.selectOption('select[name="architecturePattern"]', 'Modular Monolith');
      await page.selectOption('select[name="multiTenancyRequirement"]', 'None — single-tenant');
      await page.fill('input[name="bffPreference"]', 'Backend-for-frontend pattern with API gateway');
      await page.fill('input[name="workerServiceSeparation"]', 'Separate worker process for background jobs');
      await page.fill('input[name="sharedContracts"]', 'OpenAPI specification, shared TypeScript types');
      await page.fill('input[name="loggingObservability"]', 'Winston logging, OpenTelemetry, Sentry for errors');
      await page.selectOption('select[name="databaseEngine"]', 'PostgreSQL');
      await page.fill('input[name="ormPreference"]', 'Prisma with migrations');
      await page.fill('input[name="migrationStrategy"]', 'Prisma migrate with version control');
      await page.fill('input[name="seedDataRequirement"]', 'Sample products, categories, and demo stores');
      await page.fill('textarea[name="domainModelNotes"]', 'Users, Products, Orders, Payments, Inventory, Categories');

      // Fill Deployment & DevOps section
      await page.selectOption('select[name="dockerRequirement"]', 'Advanced — Docker Compose + multi-stage');
      await page.fill('input[name="cicdExpectation"]', 'GitHub Actions with automated testing and deployment');
      await page.fill('input[name="hostingTarget"]', 'AWS ECS with RDS and S3');
      await page.fill('input[name="environmentStrategy"]', 'Development, staging, and production environments');
      await page.fill('input[name="secretsConfigStrategy"]', 'AWS Secrets Manager with environment variables');

      // Fill Testing & Quality section
      await page.selectOption('select[name="unitTests"]', 'Comprehensive — full coverage');
      await page.selectOption('select[name="integrationTests"]', 'Comprehensive — all endpoints');
      await page.selectOption('select[name="e2eTests"]', 'Basic — happy paths');
      await page.selectOption('select[name="lintTypecheckFormat"]', 'Strict — ESLint strict + Prettier + pre-commit');
      await page.fill('textarea[name="performanceSecurityExpectations"]', 'Page load < 2s, API response < 500ms, security headers, input validation');

      // Fill Output Configuration section
      await page.selectOption('select[name="outputMode"]', 'Multiple Ordered Prompts');
      await page.fill('input[name="promptCount"]', '5');
      
      // Adjust creativity slider
      const sliderInput = page.locator('input[name="creativityWeight"]');
      await sliderInput.fill('0.3');
      
      await page.selectOption('select[name="outputVerbosity"]', 'Detailed');
      await page.selectOption('select[name="strictnessLevel"]', 'Standard — balance requirements with practicality');

      // Fill Constraints section
      await page.fill('textarea[name="thingsToAvoid"]', 'Avoid jQuery, avoid legacy browser support, avoid complex animations');
      await page.fill('textarea[name="nonGoals"]', 'Mobile app development, advanced analytics dashboard, multi-vendor marketplace');
      await page.fill('textarea[name="mandatoryTechnologies"]', 'Next.js, PostgreSQL, AWS, TypeScript');
      await page.fill('textarea[name="prohibitedTechnologies"]', 'MongoDB, Angular, PHP, WordPress');

      // Submit the form
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();

      // Verify loading state
      await expect(submitButton).toContainText('Generating...');
      await expect(submitButton).toBeDisabled();

      // Wait for generation to complete
      await page.waitForTimeout(3000);

      // Verify results are displayed
      const resultSection = page.locator('.result-column');
      await expect(resultSection).toBeVisible();
      
      // Check if prompts are generated
      const promptContent = page.locator('.prompt-content');
      if (await promptContent.count() > 0) {
        await expect(promptContent.first()).toBeVisible();
      }
    });
  });

  test.describe('Preset Template Workflow', () => {
    test('should load and use preset templates correctly', async ({ page }) => {
      // Find and click a preset button
      const presetButtons = page.locator('.preset-button').filter({ hasText: 'SaaS' });
      
      if (await presetButtons.count() > 0) {
        await presetButtons.first().click();
        
        // Verify preset is selected
        await expect(presetButtons.first()).toHaveClass(/active/);
        
        // Verify form fields are populated with preset values
        await expect(page.locator('input[name="productName"]')).not.toHaveValue('');
        await expect(page.locator('textarea[name="appSummary"]')).not.toHaveValue('');
        
        // Should be able to submit with preset data
        const submitButton = page.locator('button[type="submit"]');
        await submitButton.click();
        
        await expect(submitButton).toContainText('Generating...');
      }
    });

    test('should switch between presets correctly', async ({ page }) => {
      const presetButtons = page.locator('.preset-button');
      
      if (await presetButtons.count() > 2) {
        // Select first preset
        await presetButtons.nth(1).click();
        await expect(presetButtons.nth(1)).toHaveClass(/active/);
        
        // Get initial values
        const initialProductName = await page.locator('input[name="productName"]').inputValue();
        
        // Select different preset
        await presetButtons.nth(2).click();
        await expect(presetButtons.nth(2)).toHaveClass(/active/);
        await expect(presetButtons.nth(1)).not.toHaveClass(/active/);
        
        // Values should change
        const newProductName = await page.locator('input[name="productName"]').inputValue();
        expect(newProductName).not.toBe(initialProductName);
      }
    });

    test('should reset to custom correctly', async ({ page }) => {
      const presetButtons = page.locator('.preset-button');
      
      if (await presetButtons.count() > 1) {
        // Select a preset
        await presetButtons.nth(1).click();
        await expect(presetButtons.nth(1)).toHaveClass(/active/);
        
        // Fill some custom data
        await page.fill('input[name="productName"]', 'Custom App');
        
        // Click reset button (custom)
        await presetButtons.first().click();
        
        // Verify form is reset
        await expect(page.locator('input[name="productName"]')).toHaveValue('');
        await expect(presetButtons.first()).toHaveClass(/active/);
        await expect(presetButtons.nth(1)).not.toHaveClass(/active/);
      }
    });
  });

  test.describe('Error Handling Workflow', () => {
    test('should handle API errors gracefully', async ({ page }) => {
      // Fill minimal required fields
      await page.fill('input[name="productName"]', 'Test App');
      await page.fill('textarea[name="appSummary"]', 'Test summary');
      await page.fill('textarea[name="problemStatement"]', 'Test problem');
      await page.fill('textarea[name="targetUsers"]', 'Test users');
      await page.fill('textarea[name="businessGoals"]', 'Test goals');
      await page.fill('textarea[name="successCriteria"]', 'Test success');
      
      await page.selectOption('select[name="frontendFramework"]', 'React + Vite + TypeScript');
      await page.fill('input[name="stylingPreference"]', 'CSS');
      await page.fill('textarea[name="responsiveExpectations"]', 'Mobile');
      await page.fill('textarea[name="accessibilityExpectations"]', 'WCAG');
      await page.fill('input[name="uxStyle"]', 'Modern');
      
      await page.selectOption('select[name="backendStack"]', 'Node.js + Express');
      await page.selectOption('select[name="apiStyle"]', 'REST');
      await page.fill('input[name="authenticationStrategy"]', 'Email');
      await page.fill('input[name="authorizationStrategy"]', 'Roles');
      
      await page.selectOption('select[name="architecturePattern"]', 'Monolith');
      await page.selectOption('select[name="multiTenancyRequirement"]', 'None — single-tenant');
      await page.fill('input[name="loggingObservability"]', 'Logs');
      await page.selectOption('select[name="databaseEngine"]', 'PostgreSQL');
      await page.fill('input[name="ormPreference"]', 'Prisma');
      await page.fill('input[name="migrationStrategy"]', 'Migrations');
      
      await page.selectOption('select[name="dockerRequirement"]', 'Basic — Dockerfile for prod');
      await page.fill('input[name="cicdExpectation"]', 'GitHub');
      await page.fill('input[name="hostingTarget"]', 'Vercel');
      await page.fill('input[name="environmentStrategy"]', 'Dev/staging/prod');
      await page.fill('input[name="secretsConfigStrategy"]', 'Env files');
      
      await page.selectOption('select[name="unitTests"]', 'Basic — critical paths only');
      await page.selectOption('select[name="integrationTests"]', 'Basic — key API flows');
      await page.selectOption('select[name="e2eTests"]', 'Basic — happy paths');
      await page.selectOption('select[name="lintTypecheckFormat"]', 'Basic — ESLint + TypeScript');
      await page.fill('textarea[name="performanceSecurityExpectations"]', 'Standard');
      
      await page.selectOption('select[name="outputMode"]', 'Single Comprehensive Prompt');
      await page.selectOption('select[name="outputVerbosity"]', 'Standard');
      await page.selectOption('select[name="strictnessLevel"]', 'Standard — balance requirements with practicality');
      
      // Mock API failure
      await page.route('/api/generate', route => {
        route.fulfill({ status: 500, body: '{"error":"Internal server error"}' });
      });
      
      // Submit form
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      // Wait for error handling
      await page.waitForTimeout(2000);
      
      // Should show fallback result or error message
      const resultSection = page.locator('.result-column');
      await expect(resultSection).toBeVisible();
      
      // Check for error message or fallback content
      const statusText = page.locator('.status-text');
      if (await statusText.count() > 0) {
        await expect(statusText).toContainText('AI generation failed');
      }
    });
  });

  test.describe('Progressive Enhancement Workflow', () => {
    test('should work with minimal valid input', async ({ page }) => {
      // Fill only the absolute minimum required fields
      await page.fill('input[name="productName"]', 'Minimal App');
      await page.fill('textarea[name="appSummary"]', 'A minimal app');
      await page.fill('textarea[name="problemStatement"]', 'Minimal problem');
      await page.fill('textarea[name="targetUsers"]', 'Minimal users');
      await page.fill('textarea[name="businessGoals"]', 'Minimal goals');
      await page.fill('textarea[name="successCriteria"]', 'Minimal success');
      
      await page.selectOption('select[name="frontendFramework"]', 'React + Vite + TypeScript');
      await page.fill('input[name="stylingPreference"]', 'CSS');
      await page.fill('textarea[name="responsiveExpectations"]', 'Mobile');
      await page.fill('textarea[name="accessibilityExpectations"]', 'WCAG');
      await page.fill('input[name="uxStyle"]', 'Simple');
      
      await page.selectOption('select[name="backendStack"]', 'Node.js + Express');
      await page.selectOption('select[name="apiStyle"]', 'REST');
      await page.fill('input[name="authenticationStrategy"]', 'Email');
      await page.fill('input[name="authorizationStrategy"]', 'Basic');
      
      await page.selectOption('select[name="architecturePattern"]', 'Monolith');
      await page.selectOption('select[name="multiTenancyRequirement"]', 'None — single-tenant');
      await page.fill('input[name="loggingObservability"]', 'Basic');
      await page.selectOption('select[name="databaseEngine"]', 'PostgreSQL');
      await page.fill('input[name="ormPreference"]', 'None');
      await page.fill('input[name="migrationStrategy"]', 'Manual');
      
      await page.selectOption('select[name="dockerRequirement"]', 'None — no Docker');
      await page.fill('input[name="cicdExpectation"]', 'None');
      await page.fill('input[name="hostingTarget"]', 'Local');
      await page.fill('input[name="environmentStrategy"]', 'Single');
      await page.fill('input[name="secretsConfigStrategy"]', '.env');
      
      await page.selectOption('select[name="unitTests"]', 'None');
      await page.selectOption('select[name="integrationTests"]', 'None');
      await page.selectOption('select[name="e2eTests"]', 'None');
      await page.selectOption('select[name="lintTypecheckFormat"]', 'None');
      await page.fill('textarea[name="performanceSecurityExpectations"]', 'Basic');
      
      await page.selectOption('select[name="outputMode"]', 'Single Comprehensive Prompt');
      await page.selectOption('select[name="outputVerbosity"]', 'Concise');
      await page.selectOption('select[name="strictnessLevel"]', 'Flexible — adapt requirements as needed');
      
      // Submit form
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      // Should work with minimal input
      await expect(submitButton).toContainText('Generating...');
      
      await page.waitForTimeout(2000);
      
      const resultSection = page.locator('.result-column');
      await expect(resultSection).toBeVisible();
    });
  });

  test.describe('Data Persistence Workflow', () => {
    test('should preserve form data across browser refresh', async ({ page }) => {
      // Fill all required form data to allow submission
      await page.fill('input[name="productName"]', 'Persistent App');
      await page.fill('textarea[name="appSummary"]', 'This should persist');
      await page.fill('textarea[name="problemStatement"]', 'Test problem statement');
      await page.fill('textarea[name="targetUsers"]', 'Test users');
      await page.fill('textarea[name="businessGoals"]', 'Test business goals');
      await page.fill('textarea[name="successCriteria"]', 'Test success criteria');
      await page.selectOption('select[name="frontendFramework"]', 'React + Vite + TypeScript');
      
      // Refresh the page
      await page.reload();
      
      // Data should be restored
      await expect(page.locator('input[name="productName"]')).toHaveValue('Persistent App');
      await expect(page.locator('textarea[name="appSummary"]')).toHaveValue('This should persist');
      await expect(page.locator('select[name="frontendFramework"]')).toHaveValue('React + Vite + TypeScript');
      
      // Should be able to submit after refresh
      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();
      
      await expect(submitButton).toContainText('Generating...');
    });
  });
});
