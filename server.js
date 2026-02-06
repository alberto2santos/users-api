const express = require('express');
const usersRoutes = require('./routes/users');

const app = express();
const PORT = 3000;

// MIDDLEWARE
app.use(express.json());

// ROTAS
app.use('/users', usersRoutes);

// ROTA RAIZ
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Gerenciamento de Usuários',
        versao: '1.0.0',
        endpoints: {
            'POST /users': 'Adicionar novo usuário',
            'GET /users': 'Listar todos os usuários',
            'GET /users/:name': 'Buscar usuário por nome'
        }
    });
});

// TRATAMENTO DE ROTAS NÃO ENCONTRADAS
app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada',
        rota: req.originalUrl
    });
});

// INICIAR SERVIDOR
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📄 Documentação: http://localhost:${PORT}`);
});