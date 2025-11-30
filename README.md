# Backend - Daily Diet

## Como rodar
1. Instalar dependências:
   npm install

2. Gerar client prisma e rodar migrations:
   npx prisma generate
   npx prisma migrate dev --name init

3. Rodar servidor em modo dev:
   npm run dev

Servidor disponível em http://localhost:3333
Rotas principais:
- POST /api/users
- POST /api/meals (header x-user-id)
- GET /api/meals (header x-user-id)
- GET /api/meals/metrics (header x-user-id)
