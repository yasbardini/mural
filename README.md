# Trabalho 3 - Mural na Universidade (PWA) 🏛️

Projeto completo em Node.js, Express, MongoDB e Vanilla JS para a disciplina de Programação Web.

## 1. Subindo o Backend

1. Entre na pasta `backend`: `cd backend`
2. Instale as dependências: `npm install`
3. Gere as chaves VAPID do Web-Push: `npx web-push generate-vapid-keys`
4. Copie as chaves geradas, crie um arquivo `.env` baseado no `.env.example` e cole as chaves lá.
5. Inicie o servidor: `npm run dev` (Certifique-se de que o MongoDB está rodando no seu PC)

## 2. Interface PWA (Frontend)

Como o SW requer HTTPS ou localhost, você pode usar um servidor estático simples na pasta `frontend`:
`npx serve .` ou a extensão Live Server do VS Code.

## 3. Disparando Publicações via Linha de Comando (CLI)

Em outro terminal, acesse a pasta `cli`:

1. Dê permissão de execução (Linux/Mac): `chmod +x linhaComando.js`
2. Rode o comando:
   `node linhaComando.js moradia "Aluga-se apartamento 2 quartos próximo à UFSC."`

## 4. Testando o Push pelo Smartphone

1. Inicie o Ngrok apontando para as portas (uma pro frontend, uma pro backend).
2. Lembre-se de atualizar o `API_URL` no `app.js` para o link do Ngrok do seu backend!
