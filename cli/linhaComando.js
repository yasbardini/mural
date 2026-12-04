#!/usr/bin/env node

const category = process.argv[2];
const text = process.argv[3];

if (!category || !text) {
    console.error('Uso incorreto!');
    console.log('Exemplo: ./linhaComando.js moradia "Aluga-se apartamento próximo ao campus."');
    process.exit(1);
}

const url = 'http://localhost:3000/api/admin/posts';

fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category, text })
})
.then(res => res.json())
.then(data => {
    console.log('✅ Sucesso:', data.message);
})
.catch(err => {
    console.error('❌ Erro de conexão ao servidor Node.js:', err.message);
});
