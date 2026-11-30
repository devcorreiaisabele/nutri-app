import { expect, test } from '@playwright/test';

const BASE_URL = 'http://localhost:8081/login';

test('Cenário Não Funcional - Tempo de carregamento em tela de celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  const inicio = Date.now();
  await page.goto(BASE_URL);
  await page.waitForLoadState('domcontentloaded');
  const tempoCarregamento = Date.now() - inicio;

  console.log(`Tempo de carregamento: ${tempoCarregamento} ms`);
  await expect(page.locator('body')).toBeVisible();
  expect(tempoCarregamento).toBeLessThan(20000);
});