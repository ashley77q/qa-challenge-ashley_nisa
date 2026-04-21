import { test, expect } from '@playwright/test';

test('page loads and shows the lesson plan generator', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: /lesson plan generator/i })
  ).toBeVisible();

  await expect(
    page.getByPlaceholder(/enter a lesson plan topic/i)
  ).toBeVisible();
});

test('user can generate a lesson plan', async ({ page }) => {
  await page.goto('/');

  const input = page.getByPlaceholder(/enter a lesson plan topic/i);
  const button = page.getByRole('button', { name: /send/i });

  await input.fill('math subtraction');
  await button.click();

  // user input is reflected
  await expect(page.getByText('math subtraction')).toBeVisible();

  // AI response exists (anchor-based)
  await expect(page.locator('text=# Lesson Plan:')).toBeVisible({ timeout: 15000 });
});

test('prevents multiple submissions during generation', async ({ page }) => {
  await page.goto('/');

  const input = page.getByPlaceholder(/enter a lesson plan topic/i);
  const button = page.getByRole('button', { name: /send/i });

  // First request
  await input.fill('math subtraction');
  await button.click();

  // Assert UI is locked
  await expect(input).toBeDisabled();
  await expect(button).toBeDisabled();

  // ❌ DO NOT try second fill — it is expected to be blocked

  // Wait for response to complete
  await expect(page.getByText(/^# Lesson Plan:/i)).toBeVisible({ timeout: 15000 });
});

test('whitespace-only input is blocked', async ({ page }) => {
  await page.goto('/');

  const input = page.getByPlaceholder(/enter a lesson plan topic/i);
  const button = page.getByRole('button', { name: /send/i });

  await input.fill('     ');
  await button.click();

  // should NOT trigger generation state
  await expect(input).toBeEnabled();
  await expect(button).toBeEnabled();

  await expect(page.locator('text=# Lesson Plan:')).toHaveCount(0);
});

test('input handles long text without breaking layout', async ({ page }) => {
  await page.goto('/');

  const input = page.getByPlaceholder(/enter a lesson plan topic/i);

  // 1. Enter long unbroken string
  const longText = 'a'.repeat(200);
  await input.fill(longText);

  // 2. Assert value is preserved (not truncated)
  await expect(input).toHaveValue(longText);

  // 3. Assert input remains usable (not broken layout state)
  await expect(input).toBeVisible();
  await expect(input).toBeEnabled();

  // 4. Optional: ensure no horizontal page scroll appears
  const bodyScrollWidth = await page.evaluate(
    () => document.body.scrollWidth > window.innerWidth
  );
  expect(bodyScrollWidth).toBeFalsy();

});

