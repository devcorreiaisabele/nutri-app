import { expect, test } from '@playwright/test';

const URL = 'http://localhost:8081/RegistroPeso?peso_atual=80&meta_peso=75&objetivo=Perder%20peso';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('usuarioId', '10'));
  await page.route('*/evolucao', r => r.fulfill({ json: [] }));
  await page.route('*/usuario', r => r.fulfill({ json: {} }));
});

test('Positivo - mostra quanto falta e atinge a meta', async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByText('Faltam 5 kg para atingir sua meta')).toBeVisible();
});

test('Negativo - aumentar o peso não atinge a meta', async ({ page }) => {
  await page.goto(URL);
  await page.getByText('+').click();
  await expect(page.getByText('🎉 Você atingiu sua meta! Parabéns!')).toBeHidden();
});