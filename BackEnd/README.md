# FisioFicha API

NestJS + TypeScript. Execute os comandos dentro de BackEnd.

- npm ci instala as dependencias.
- npm run start:dev inicia a API local e reinicia ao salvar.
- npm run build compila em dist.
- npm test e npm run test:e2e executam os testes.

A rota GET / retorna Hello World! em http://localhost:3000. Use PORT para mudar a porta.

## Ambiente local

Em uma instala??o nova, copie .env.example para .env sem sobrescrever um arquivo existente.
Defina DATABASE_URL (exemplo local sem credenciais: postgresql://localhost:5432/FisioFicha)
e gere SESSION_SECRET com pelo menos 32 caracteres aleat?rios. Mantenha o segredo fora do Git.
A valida??o verifica o formato da URL, sem abrir conex?o. SESSION_TTL ? expresso em segundos.
Ajuste FRONTEND_URL ? origem do Vite e reinicie o backend ap?s editar o .env.
