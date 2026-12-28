import { expect, test } from '@playwright/test';
import { fileURLToPath } from 'node:url';

test('preview reflows grouped widgets and runs submit actions without changing the design', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page
    .getByLabel('Import design JSON')
    .setInputFiles(
      fileURLToPath(new URL('../../../examples/responsive-form.json', import.meta.url))
    );
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  await page.getByLabel('Preview size').selectOption('mobile_portrait');
  const input = page.getByPlaceholder('Email address');
  const button = page.getByRole('button', { name: 'Subscribe' });
  const first = await input.boundingBox();
  const second = await button.boundingBox();
  expect(first.y).toBeLessThan(second.y);
  await page.getByLabel('Preview size').selectOption('desktop');
  await expect
    .poll(async () => (await input.boundingBox()).y - (await button.boundingBox()).y)
    .toBe(0);
  await input.fill('demo@example.org');
  const messages = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    await dialog.dismiss();
  });
  await input.press('Enter');
  await button.click();
  expect(messages).toEqual(['Thanks for trying the demo!', 'Thanks for trying the demo!']);
  await page.getByRole('button', { name: 'Exit preview' }).click();
  await expect(page.getByLabel('Canvas width')).toHaveValue('390');
  await page.locator('[data-component-type="Button"]').click();
  await expect(page.getByLabel('Stack layout')).toHaveValue('auto');
});

test('compact editor supports widget search, keyboard selection and actions', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open widgets' }).click();
  await page.getByRole('searchbox').fill('Button');
  await page.getByRole('button', { name: 'Add Button', exact: true }).press('Enter');
  const widget = page.locator('.canvas-item');
  await widget.press('Escape');
  await widget.press('Enter');
  await page.getByRole('button', { name: 'Open properties' }).click();
  await page.getByLabel('On click').selectOption('message');
  await page.getByLabel('Message', { exact: true }).fill('Saved');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  const dialog = page.waitForEvent('dialog');
  const click = page.getByRole('button', { name: 'Button', exact: true }).click();
  const message = await dialog;
  expect(message.message()).toBe('Saved');
  await message.accept();
  await click;
});

test('horizontal sizing is visible as soon as preview opens', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Button', exact: true }).click();
  const widget = page.locator('[data-component-type="Button"]');
  const before = await widget.boundingBox();
  await page.getByLabel('Horizontal sizing').selectOption('stretch');
  const afterEdit = await widget.boundingBox();
  expect(afterEdit.width).toBeGreaterThan(before.width);
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  await expect(page.getByLabel('Preview size')).toHaveValue('desktop');
  const after = await page.getByRole('button', { name: 'Button', exact: true }).boundingBox();
  expect(after.width).toBeGreaterThan(before.width);
});
