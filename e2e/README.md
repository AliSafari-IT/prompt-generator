# End-to-End Tests

This directory contains comprehensive E2E tests for the FormField components and the entire prompt generator application using Playwright.

## Test Structure

### Test Files

- **`form-fields.spec.ts`** - Tests for individual FormField components (InputField, TextareaField, SelectField, SliderField)
- **`form-validation.spec.ts`** - Tests for form validation, error handling, and state management
- **`user-workflows.spec.ts`** - Tests for complete user workflows and interactions
- **`test-helpers.ts`** - Utility classes and helper functions for testing

### Test Categories

#### FormField Component Tests
- Layout and structure validation
- Input handling (text, email, number)
- Error state styling
- Accessibility attributes
- Responsive design

#### Form Validation Tests
- Required field validation
- Field-specific validation (email format, number ranges)
- Form state management
- localStorage integration
- Draft restoration and persistence

#### User Workflow Tests
- Complete form submission
- Preset template usage
- Error handling and fallbacks
- Progressive enhancement
- Data persistence across sessions

## Running Tests

### Prerequisites
Make sure you have the development dependencies installed:
```bash
pnpm install
```

### Available Commands

```bash
# Run all E2E tests
pnpm test:e2e

# Run tests with UI mode (interactive)
pnpm test:e2e:ui

# Run tests in debug mode
pnpm test:e2e:debug

# Generate new tests with codegen
pnpm test:e2e:codegen

# Run specific test file
pnpm test:e2e form-fields.spec.ts

# Run tests with specific grep pattern
pnpm test:e2e --grep "FormField"
```

### Test Configuration

The Playwright configuration is in `playwright.config.ts`:

- **Browsers**: Chromium, Firefox, WebKit
- **Viewport**: Desktop by default
- **Base URL**: `http://localhost:3000`
- **Web Server**: Automatically starts the dev server
- **Retries**: 2 on CI, 0 locally
- **Reporter**: HTML report

## Test Helpers

### FormFieldHelper
Helper for form field interactions:
```typescript
const formHelper = new FormFieldHelper(page);
await formHelper.fillFormField('productName', 'Test App');
await formHelper.selectOption('frontendFramework', 'React');
await formHelper.fillRequiredFields(true); // minimal data
await formHelper.submitForm();
```

### SliderHelper
Helper for slider interactions:
```typescript
const sliderHelper = new SliderHelper(page);
await sliderHelper.setSliderValue('creativityWeight', '0.5');
const value = await sliderHelper.getSliderValue('creativityWeight');
```

### StorageHelper
Helper for localStorage operations:
```typescript
const storageHelper = new StorageHelper(page);
await storageHelper.setupDraftData({ productName: 'Test' });
const draft = await storageHelper.getDraftData();
```

### ValidationHelper
Helper for validation testing:
```typescript
const validationHelper = new ValidationHelper(page);
const hasError = await validationHelper.hasValidationError('productName');
const errorText = await validationHelper.getValidationErrorText('productName');
```

## Writing New Tests

### Basic Test Structure
```typescript
import { test, expect } from '@playwright/test';

test.describe('New Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should do something', async ({ page }) => {
    // Test implementation
  });
});
```

### Best Practices

1. **Use descriptive test names** that explain what the test does
2. **Group related tests** using `test.describe()`
3. **Use beforeEach** for common setup
4. **Wait for elements** properly before interacting
5. **Use helpers** for common operations
6. **Test accessibility** features
7. **Test responsive design** on different viewports
8. **Mock external APIs** when testing error scenarios

### Selectors

Use semantic selectors:
```typescript
// Good: Use form field names
page.locator('input[name="productName"]')

// Good: Use CSS classes
page.locator('.form-field')

// Avoid: Use fragile selectors
page.locator('div > div > input')
```

### Assertions

Use appropriate assertions:
```typescript
// Element visibility
await expect(element).toBeVisible();
await expect(element).not.toBeVisible();

// Text content
await expect(element).toContainText('Expected text');

// Form values
await expect(input).toHaveValue('expected value');

// CSS classes
await expect(element).toHaveClass(/error/);

// Attribute presence
await expect(element).toHaveAttribute('aria-invalid', 'true');
```

## Debugging

### Debug Mode
```bash
pnpm test:e2e:debug
```

### VS Code Integration
Install the Playwright extension for VS Code to run tests directly from the editor.

### Trace Viewer
Tests automatically collect traces on failure. View them with:
```bash
npx playwright show-trace trace.zip
```

### Screenshots
Failed tests automatically capture screenshots. Check the `test-results` directory.

## CI/CD Integration

The tests are configured to run on CI environments with:
- Headless mode
- Parallel execution
- Retry on failure
- HTML reports

### GitHub Actions Example
```yaml
- name: Run E2E tests
  run: pnpm test:e2e
```

## Coverage

The E2E tests cover:

✅ **FormField Components**
- FormField wrapper
- InputField (text, email, number)
- TextareaField
- SelectField
- SliderField

✅ **Form Functionality**
- Validation
- Error handling
- State management
- Presets
- Submission

✅ **User Experience**
- Accessibility
- Responsive design
- Keyboard navigation
- Screen reader support

✅ **Integration**
- localStorage persistence
- API error handling
- Draft restoration
- Form reset

## Troubleshooting

### Common Issues

1. **Tests fail to find elements**
   - Check if the dev server is running
   - Verify selectors are correct
   - Add proper waits

2. **Timeout errors**
   - Increase timeout in config
   - Add explicit waits
   - Check for loading states

3. **Flaky tests**
   - Add retries in config
   - Use proper waits
   - Avoid race conditions

4. **Browser compatibility**
   - Test in all browsers
   - Use browser-agnostic selectors
   - Handle browser differences

### Getting Help

- Check the [Playwright documentation](https://playwright.dev/)
- Review existing test patterns
- Use the VS Code Playwright extension
- Run tests in debug mode
