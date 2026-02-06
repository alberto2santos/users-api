const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/users.json');

/**
 * Lê os usuários do arquivo JSON
 * @returns {Promise<Array>} Array de usuários
 */
async function readUsers() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // Se arquivo não existe, retorna array vazio
        if (error.code === 'ENOENT') {
            console.log('⚠️  Arquivo users.json não encontrado. Criando...');
            await writeUsers([]);
            return [];
        }
        throw error;
    }
}

/**
 * Escreve usuários no arquivo JSON
 * @param {Array} users - Array de usuários
 * @returns {Promise<void>}
 */
async function writeUsers(users) {
    try {
        // Cria diretório se não existir
        await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
        
        // Escreve arquivo com formatação bonita
        await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf-8');
    } catch (error) {
        console.error('❌ Erro ao escrever arquivo:', error.message);
        throw error;
    }
}

/**
 * Adiciona novo usuário
 * @param {Object} user - Dados do usuário
 * @returns {Promise<Object>} Usuário adicionado
 */
async function addUser(user) {
    const users = await readUsers();
    
    // Valida email duplicado
    const emailExists = users.find(u => u.email === user.email);
    if (emailExists) {
        throw new Error('Email já cadastrado');
    }
    
    // Adiciona ID único
    const newUser = {
        id: Date.now(),
        ...user,
        criadoEm: new Date().toISOString()
    };
    
    users.push(newUser);
    await writeUsers(users);
    
    return newUser;
}

/**
 * Busca usuário por nome
 * @param {string} name - Nome do usuário
 * @returns {Promise<Object|null>} Usuário encontrado ou null
 */
async function findUserByName(name) {
    const users = await readUsers();
    
    // Busca case-insensitive
    return users.find(u => 
        u.name.toLowerCase() === name.toLowerCase()
    ) || null;
}

module.exports = {
    readUsers,
    writeUsers,
    addUser,
    findUserByName
};