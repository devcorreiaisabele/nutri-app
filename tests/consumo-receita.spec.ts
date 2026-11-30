import { expect, test } from '@playwright/test';

const URL_BASE = 'http://localhost:8081/DetalheReceita';

test.describe('Fluxo Detalhe e Consumo de Receita', () => {
  test('Cenário Positivo - Carregar receita do Supabase e exibir dados nutricionais', async ({ page }) => {
    await page.goto(`${URL_BASE}?id=1`);

    await expect(page.getByText('Feijoada Light')).toBeVisible({ timeout: 30000 });
    await expect(page.getByText('28 g')).toBeVisible({ timeout: 30000 });
  });

  test('Cenário Negativo - Exibir receita fallback quando ID não existe no banco', async ({ page }) => {
    await page.goto(`${URL_BASE}?id=9999`);

    await expect(page.getByText('Strogonoff de Cogumelos com Arroz')).toBeVisible({ timeout: 30000 });
  });
});