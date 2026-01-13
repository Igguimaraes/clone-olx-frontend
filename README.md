🛒 OLX Clone – Plataforma de Anúncios

Projeto full stack inspirado na OLX, desenvolvido com React no frontend e Node.js + Express no backend, utilizando arquivos JSON como base de dados para fins educacionais e de prototipação.

📌 Visão Geral

A aplicação permite que usuários:

Criem conta e façam login

Visualizem anúncios com filtros e paginação

Criem novos anúncios com upload de imagens

Visualizem detalhes de anúncios

Acessem a página Minha Conta

Visualizem e gerenciem seus próprios anúncios

O projeto foi estruturado para manter compatibilidade entre frontend e backend, com atenção especial à lógica de estado, autenticação e rotas REST.

🧱 Tecnologias Utilizadas
Frontend

React

React Router DOM

Styled-components / SASS

JavaScript (ES6+)

Fetch API

js-cookie

qs

Backend

Node.js

Express

Multer (upload de imagens)

CORS

File System (fs)

JSON como banco de dados (users.json, ads.json)

📁 Estrutura do Projeto
olx-main/
│
├── backend/
│ ├── src/
│ │ ├── routes/
│ │ │ ├── ad.js
│ │ │ ├── auth.js
│ │ │ ├── categories.js
│ │ │ └── stateRoutes.js
│ │ ├── data/
│ │ │ ├── users.json
│ │ │ └── ads.json
│ │ └── server.js
│ └── uploads/
│
├── frontend/
│ ├── src/
│ │ ├── helpers/Api.js
│ │ ├── pages/
│ │ │ ├── Home
│ │ │ ├── AdPage
│ │ │ ├── MyAccount
│ │ │ └── SignIn
│ │ └── components/
│ └── package.json
│
└── README.md

🔐 Autenticação

O login gera um token dinâmico

O token é salvo no Cookie (js-cookie)

O backend valida o token via Authorization Header

Rotas protegidas retornam:

{ "notallowed": true }

caso o token seja inválido ou inexistente

🔁 Fluxo de Autenticação

Usuário faz login (/user/signin)

Backend gera e salva o token no usuário

Frontend salva o token em cookie

Requisições autenticadas enviam:

Authorization: Bearer TOKEN

Backend valida o token no users.json

📢 Anúncios
Funcionalidades

Listagem com filtros:

Texto (q)

Categoria (cat)

Estado (state)

Paginação (page, limit)

Ordenação

Detalhe do anúncio com:

Estado do anunciante

Outros anúncios do mesmo vendedor

Contador de visualizações

Rotas principais
GET /ad/list
GET /ad/item?id=ID&other=true
POST /ad/add

👤 Minha Conta

A página Minha Conta exibe:

Dados do usuário autenticado

Lista de anúncios criados por ele

Acesso futuro para edição de conta e anúncios

Rota protegida
GET /user/me

Resposta:

{
"user": {
"id": 1,
"name": "João",
"email": "joao@email.com",
"state": "SP"
},
"ads": []
}

🖼 Upload de Imagens

Implementado com Multer

Imagens armazenadas em /uploads

URLs públicas retornadas no anúncio

▶️ Como Rodar o Projeto
Backend
cd backend
npm install
node src/server.js

Servidor:

http://localhost:501

Frontend
cd frontend
npm install
npm start

Aplicação:

http://localhost:3000

⚠️ Observações Importantes

Este projeto não utiliza banco de dados real

Tokens são armazenados em JSON (uso didático)

Não recomendado para produção sem:

JWT

Banco de dados (PostgreSQL / MongoDB)

Middleware de autenticação

Hash de senha (bcrypt)

🚀 Próximas Melhorias

Edição de anúncios

Exclusão de anúncios

Edição de dados da conta

JWT + Refresh Token

Backend com banco de dados real

Painel administrativo

Testes automatizados

👨‍💻 Autor

Igor Guimarães
Desenvolvedor Web | Frontend & Backend

🔗 LinkedIn: (adicione seu link aqui)
📧 Email: (opcional)
