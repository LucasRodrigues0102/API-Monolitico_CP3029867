# API Monolítico

## Como rodar

1. Instalar dependências:
npm install
npm install express sqlite3

2. Instalar extensões no VS Code
Baixar extensão ThunderClient
Baixar extensão SQLite

3. Rodar o servidor:
node src/app.js

4. Testar endpoints via ThunderClient:
- POST `/users` → Criar usuário
- GET `/users` → Listar usuários
- PUT `/users/:id` → Atualizar usuário
- PATCH `/users/:id/deactivate` → Desativar usuário