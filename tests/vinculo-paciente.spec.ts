import { expect, test } from '@playwright/test';

const BASE_URL = 'http://localhost:8081/Vincularnutricionista';

const NUTRI = {
  idNutri: 1,
  nomeCompleto: 'Ana Souza',
  especialidadePrincipal: 'Nutrição Esportiva',
  crn: '12345',
  uf: 'PE',
  biografia: '',
  avaliacaoMedia: 4.8,
  totalPacientes: 25,
};

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('usuarioId', '10'));
  // Ajuste as URLs conforme seus services
  await page.route('**/nutricionista*', r => r.fulfill({ json: [NUTRI] }));
  await page.route('**/solicitacao*', r => r.fulfill({ status: 201, json: {} }));
  await page.route('**/vinculo*', r => r.fulfill({ status: 201, json: {} }));
});

test('Positivo - lista e filtra nutricionistas', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page.getByText('Ana Souza')).toBeVisible();

  const busca = page.getByPlaceholder('Buscar por nome, CRN ou especialidade');
  await busca.fill('zzzz');
  await expect(page.getByText('Nenhum profissional encontrado')).toBeVisible();
});

test('Positivo - solicita vínculo', async ({ page }) => {
  await page.goto(BASE_URL);
  const req = page.waitForRequest(r => r.url().includes('solicitacao') && r.method() === 'POST');

  await page.getByText('Solicitar Vínculo').click();
  await page.getByText('Sim, solicitar vínculo').click();

  expect((await req).postDataJSON()).toMatchObject({ usuarioId: 10, nutricionistaId: 1, status: 'Pendente' });
  await expect(page.getByText('Solicitação Enviada')).toBeVisible();
});

test('Negativo - erro na API não marca como solicitado', async ({ page }) => {
  await page.route('**/solicitacao*', r => r.fulfill({ status: 500 }));
  await page.goto(BASE_URL);

  await page.getByText('Solicitar Vínculo').click();
  await page.getByText('Sim, solicitar vínculo').click();

  await expect(page.getByText('Solicitação Enviada')).toBeHidden();
});