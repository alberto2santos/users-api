const express = require('express');
const router = express.Router();
const { readUsers, addUser, findUserByName } = require('../utils/fileHandler');

/**
 * POST /users
 * Adiciona novo usuário
 */
router.post('/', async (req, res) => {
    try {
        const { name, email, age } = req.body;
        
        // VALIDAÇÕES
        if (!name || !email || !age) {
            return res.status(400).json({
                erro: 'Campos obrigatórios faltando',
                campos: { name: 'string', email: 'string', age: 'number' }
            });
        }
        
        if (typeof name !== 'string' || name.trim().length === 0) {
            return res.status(400).json({
                erro: 'Nome inválido',
                mensagem: 'Nome deve ser uma string não vazia'
            });
        }
        
        if (typeof email !== 'string' || !email.includes('@')) {
            return res.status(400).json({
                erro: 'Email inválido',
                mensagem: 'Email deve conter @'
            });
        }
        
        if (typeof age !== 'number' || age < 0 || age > 150) {
            return res.status(400).json({
                erro: 'Idade inválida',
                mensagem: 'Idade deve ser um número entre 0 e 150'
            });
        }
        
        // ADICIONA USUÁRIO
        const newUser = await addUser({ name, email, age });
        
        res.status(201).json({
            mensagem: 'Usuário criado com sucesso!',
            usuario: newUser
        });
        
    } catch (error) {
        if (error.message === 'Email já cadastrado') {
            return res.status(409).json({
                erro: 'Conflito',
                mensagem: error.message
            });
        }
        
        res.status(500).json({
            erro: 'Erro interno do servidor',
            mensagem: error.message
        });
    }
});

/**
 * GET /users
 * Lista todos os usuários
 */
router.get('/', async (req, res) => {
    try {
        const users = await readUsers();
        
        res.json({
            total: users.length,
            usuarios: users
        });
        
    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar usuários',
            mensagem: error.message
        });
    }
});

/**
 * GET /users/:name
 * Busca usuário por nome
 */
router.get('/:name', async (req, res) => {
    try {
        const { name } = req.params;
        
        const user = await findUserByName(name);
        
        if (!user) {
            return res.status(404).json({
                erro: 'Usuário não encontrado',
                nome: name
            });
        }
        
        res.json({
            usuario: user
        });
        
    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar usuário',
            mensagem: error.message
        });
    }
});

module.exports = router;