import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    env: {
      NODE_ENV: 'test',
      PORT: '3000',
      FRONTEND_URL: 'http://localhost:5174',
      DATABASE_URL: 'postgresql://localhost:5432/FisioFicha_test',
      SESSION_SECRET: 'x'.repeat(48),
      SESSION_TTL: '3600',
    },
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
