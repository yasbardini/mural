
const express = require('express');
const mongoose = require('mongoose');
const webpush = require('web-push');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Configuração do Web Push (VAPID)
const publicVapidKey = process.env.PUBLIC_VAPID_KEY;
const privateVapidKey = process.env.PRIVATE_VAPID_KEY;

if(publicVapidKey && privateVapidKey) {
    webpush.setVapidDetails('mailto:contato@ufsc.br', publicVapidKey, privateVapidKey);
}

// Conexão MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mural_ufsc')
  .then(() => console.log('MongoDB conectado.'))
  .catch(err => console.error('Erro no MongoDB:', err));

const Student = require('./models/Student');
const Post = require('./models/Post');

// --- Rotas PWA ---

// Salvar preferências e subscription
app.post('/api/students/preferences', async (req, res) => {
    const { studentId, categories, subscription } = req.body;
    try {
        await Student.findOneAndUpdate(
            { studentId },
            { studentId, categories, subscription },
            { upsert: true, new: true }
        );
        res.status(200).json({ message: 'Preferências atualizadas com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao salvar preferências' });
    }
});

// Buscar publicações para o estudante
app.get('/api/posts/:studentId', async (req, res) => {
    try {
        const student = await Student.findOne({ studentId: req.params.studentId });
        if (!student || !student.categories.length) return res.json([]);
        
        const posts = await Post.find({ category: { $in: student.categories } }).sort({ date: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar publicações' });
    }
});

// Chave pública para o frontend
app.get('/api/vapidPublicKey', (req, res) => {
    res.send(process.env.PUBLIC_VAPID_KEY);
});

// --- Rota Administrativa (CLI) ---
app.post('/api/admin/posts', async (req, res) => {
    const { category, text } = req.body;
    
    try {
        const post = new Post({ category, text });
        await post.save();

        // Encontrar estudantes interessados e enviar Push Notification
        const interestedStudents = await Student.find({ categories: category });
        
        const payload = JSON.stringify({
            title: `Novo anúncio: ${category.charAt(0).toUpperCase() + category.slice(1)}`,
            body: text
        });

        interestedStudents.forEach(async (student) => {
            if (student.subscription) {
                try {
                    await webpush.sendNotification(student.subscription, payload);
                } catch (err) {
                    console.error('Erro ao notificar aluno', student.studentId, err);
                }
            }
        });

        res.status(201).json({ message: `Publicação criada na categoria '${category}' e notificações disparadas.` });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao cadastrar publicação' });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
