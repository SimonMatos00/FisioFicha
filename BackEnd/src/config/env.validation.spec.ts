import { validateEnv } from './env.validation.js';

const valid = {
  FRONTEND_URL: 'http://localhost:5174/',
  DATABASE_URL: 'postgresql://localhost:5432/FisioFicha_test',
  SESSION_SECRET: 'x'.repeat(48),
};

it('normaliza a origem e converte n?meros', () => {
  expect(validateEnv({ ...valid, PORT: '4000', SESSION_TTL: '60' })).toMatchObject({
    PORT: 4000, SESSION_TTL: 60, FRONTEND_URL: 'http://localhost:5174',
  });
});

it.each([
  ['NODE_ENV', 'outro'], ['PORT', '65536'], ['FRONTEND_URL', 'ftp://localhost'],
  ['DATABASE_URL', 'mysql://localhost/db'], ['SESSION_SECRET', 'curta'], ['SESSION_TTL', '0'],
])('rejeita %s sem incluir o valor no erro', (key, bad) => {
  expect(() => validateEnv({ ...valid, [key]: bad })).toThrow(
    new Error('Configura??o inv?lida ou ausente: ' + key),
  );
});
