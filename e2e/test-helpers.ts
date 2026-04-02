import { Page, Locator } from '@playwright/test';

// Test utilities for form field interactions
export class FormFieldHelper {
  constructor(private page: Page) {}

  async fillFormField(fieldName: string, value: string) {
    const field = this.page.locator(`input[name="${fieldName}"], textarea[name="${fieldName}"], select[name="${fieldName}"]`);
    await field.fill(value);
    return field;
  }

  async selectOption(fieldName: string, option: string | { label?: string; value?: string }) {
    const select = this.page.locator(`select[name="${fieldName}"]`);
    await select.selectOption(option);
    return select;
  }

  async fillRequiredFields(minimal = false) {
    const fields = minimal ? this.getMinimalRequiredFields() : this.getAllRequiredFields();
    
    for (const [fieldName, value] of Object.entries(fields)) {
      const field = this.page.locator(`input[name="${fieldName}"], textarea[name="${fieldName}"], select[name="${fieldName}"]`);
      
      if (await field.getAttribute('type') === 'select-one') {
        await field.selectOption(value);
      } else {
        await field.fill(value);
      }
    }
  }

  async waitForValidationErrors() {
    await this.page.waitForTimeout(100);
    return this.page.locator('.form-error');
  }

  async getValidationError(fieldName: string) {
    const field = this.page.locator('.form-field').filter({ hasText: fieldName });
    return field.locator('.form-error');
  }

  async submitForm() {
    const submitButton = this.page.locator('button[type="submit"]');
    await submitButton.click();
    return submitButton;
  }

  async resetForm() {
    const resetButton = this.page.locator('button[type="button"]').filter({ hasText: 'Reset to Default' });
    await resetButton.click();
    return resetButton;
  }

  private getMinimalRequiredFields() {
    return {
      productName: 'Test App',
      appSummary: 'A test application',
      problemStatement: 'Solves test problems',
      targetUsers: 'Test users',
      businessGoals: 'Test goals',
      successCriteria: 'Test success',
      frontendFramework: 'React',
      stylingPreference: 'CSS',
      responsiveExpectations: 'Mobile-first',
      accessibilityExpectations: 'WCAG compliant',
      uxStyle: 'Simple',
      backendStack: 'Node.js',
      apiStyle: 'REST',
      authenticationStrategy: 'Email/password',
      authorizationStrategy: 'Role-based',
      architecturePattern: 'monolith',
      multiTenancyRequirement: 'none',
      loggingObservability: 'Basic logging',
      databaseEngine: 'PostgreSQL',
      ormPreference: 'Prisma',
      migrationStrategy: 'Manual',
      dockerRequirement: 'none',
      cicdExpectation: 'None',
      hostingTarget: 'Local',
      environmentStrategy: 'Single',
      secretsConfigStrategy: '.env files',
      unitTests: 'basic',
      integrationTests: 'basic',
      e2eTests: 'basic',
      lintTypecheckFormat: 'basic',
      performanceSecurityExpectations: 'Standard performance',
      outputMode: 'single',
      outputVerbosity: 'standard',
      strictnessLevel: 'standard'
    };
  }

  private getAllRequiredFields() {
    return {
      ...this.getMinimalRequiredFields(),
      componentLibrary: 'shadcn/ui',
      i18nExpectations: 'English only',
      backgroundJobs: 'None',
      fileUploadNeeds: 'None',
      notificationNeeds: 'Email only',
      bffPreference: 'Direct API',
      workerServiceSeparation: 'Shared monolith',
      sharedContracts: 'OpenAPI',
      seedDataRequirement: 'None',
      domainModelNotes: 'Basic entities',
      thingsToAvoid: 'Legacy technologies',
      nonGoals: 'Mobile app',
      mandatoryTechnologies: 'TypeScript',
      prohibitedTechnologies: 'None'
    };
  }
}

// Test utilities for slider interactions
export class SliderHelper {
  constructor(private page: Page) {}

  async setSliderValue(fieldName: string, value: string) {
    const slider = this.page.locator(`input[name="${fieldName}"]`);
    await slider.fill(value);
    return slider;
  }

  async getSliderValue(fieldName: string) {
    const slider = this.page.locator(`input[name="${fieldName}"]`);
    return await slider.inputValue();
  }

  async getSliderDisplayValue(fieldName: string) {
    const sliderField = this.page.locator('.slider-field').filter({ has: this.page.locator(`input[name="${fieldName}"]`) });
    return sliderField.locator('.slider-value');
  }

  async getSliderDescription(fieldName: string) {
    const sliderField = this.page.locator('.slider-field').filter({ has: this.page.locator(`input[name="${fieldName}"]`) });
    return sliderField.locator('.slider-description');
  }
}

// Test utilities for preset interactions
export class PresetHelper {
  constructor(private page: Page) {}

  async selectPreset(presetName: string) {
    const presetButton = this.page.locator('.preset-button').filter({ hasText: presetName });
    await presetButton.click();
    return presetButton;
  }

  async getActivePreset() {
    return this.page.locator('.preset-button.active');
  }

  async resetToCustom() {
    const customButton = this.page.locator('.preset-button').filter({ hasText: 'Custom' });
    await customButton.click();
    return customButton;
  }
}

// Test utilities for localStorage
export class StorageHelper {
  constructor(private page: Page) {}

  async getLocalStorageItem(key: string) {
    return await this.page.evaluate((k) => localStorage.getItem(k), key);
  }

  async setLocalStorageItem(key: string, value: string) {
    await this.page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, value]);
  }

  async removeLocalStorageItem(key: string) {
    await this.page.evaluate((k) => localStorage.removeItem(k), key);
  }

  async clearLocalStorage() {
    await this.page.evaluate(() => localStorage.clear());
  }

  async setupDraftData(data: any) {
    await this.setLocalStorageItem('prompt-generator-draft', JSON.stringify(data));
  }

  async getDraftData() {
    const data = await this.getLocalStorageItem('prompt-generator-draft');
    return data ? JSON.parse(data) : null;
  }
}

// Test utilities for form validation
export class ValidationHelper {
  constructor(private page: Page) {}

  async hasValidationError(fieldName: string) {
    const error = await this.getValidationError(fieldName);
    return await error.count() > 0;
  }

  async getValidationError(fieldName: string) {
    const field = this.page.locator('.form-field').filter({ hasText: fieldName });
    return field.locator('.form-error');
  }

  async getValidationErrorText(fieldName: string) {
    const error = await this.getValidationError(fieldName);
    return await error.textContent();
  }

  async hasErrorClass(fieldName: string) {
    const field = this.page.locator(`input[name="${fieldName}"], textarea[name="${fieldName}"], select[name="${fieldName}"]`);
    const className = await field.getAttribute('class');
    return className?.includes('error') || false;
  }

  async isAriaInvalid(fieldName: string) {
    const field = this.page.locator(`input[name="${fieldName}"], textarea[name="${fieldName}"], select[name="${fieldName}"]`);
    const ariaInvalid = await field.getAttribute('aria-invalid');
    return ariaInvalid === 'true';
  }
}

// Test utilities for responsive testing
export class ResponsiveHelper {
  constructor(private page: Page) {}

  async setViewport(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }

  async testMobileViewport() {
    await this.setViewport(375, 667); // iPhone SE
  }

  async testTabletViewport() {
    await this.setViewport(768, 1024); // iPad
  }

  async testDesktopViewport() {
    await this.setViewport(1920, 1080); // Desktop
  }
}

// Test utilities for accessibility
export class AccessibilityHelper {
  constructor(private page: Page) {}

  async checkKeyboardNavigation() {
    const tabbableElements = this.page.locator('input, select, textarea, button, [tabindex]:not([tabindex="-1"])');
    const count = await tabbableElements.count();
    
    for (let i = 0; i < Math.min(count, 10); i++) {
      await this.page.keyboard.press('Tab');
      const focused = this.page.locator(':focus');
      await focused.isVisible();
    }
  }

  async checkAriaLabels() {
    const inputs = this.page.locator('input, textarea, select');
    const count = await inputs.count();
    
    for (let i = 0; i < Math.min(count, 5); i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');
      if (id) {
        const label = this.page.locator(`label[for="${id}"]`);
        if (await label.count() > 0) {
          await label.isVisible();
        }
      }
    }
  }

  async checkAriaInvalid() {
    const errorElements = this.page.locator('.form-error');
    const count = await errorElements.count();
    
    for (let i = 0; i < count; i++) {
      const error = errorElements.nth(i);
      await error.isVisible();
    }
  }
}
