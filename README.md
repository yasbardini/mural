# Trabalho 3 - Mural na Universidade (PWA) 🏛️

Projeto em Node.js, Express, MongoDB e Vanilla JS para a disciplina de Programação Web (UFSC - Campus Araranguá).

## 1. Subindo o Backend e Frontend

1. Certifique-se de que o MongoDB está rodando localmente (`mongodb://127.0.0.1:27017`).
2. Entre na pasta `backend`: `cd backend`
3. Instale as dependências: `npm install`
4. Crie um arquivo `.env` com as chaves VAPID (`PUBLIC_VAPID_KEY` e `PRIVATE_VAPID_KEY` geradas via `npx web-push generate-vapid-keys`).
5. Inicie o servidor: `npm start`
6. Acesse `http://localhost:3000` no navegador.

## 2. Disparando Publicações via Linha de Comando (CLI)

Em outro terminal, acesse a pasta `cli` e execute:
`node linhaComando_2.js moradia "Aluga-se apartamento 2 quartos próximo à UFSC."`

## 3. Testando o Push pelo Smartphone

1. Com o servidor rodando na porta `3000`, inicie o túnel HTTPS: `ngrok http 3000`
2. Abra a URL HTTPS gerada no navegador do smartphone, instale o PWA, selecione as categorias e salve as preferências para ativar as notificações.
