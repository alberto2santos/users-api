# 👥 API de Gerenciamento de Usuários

![Node.js](https://img.shields.io/badge/Node.js-v14+-green)
![Express](https://img.shields.io/badge/Express-v4.18-blue)
![License](https://img.shields.io/badge/license-MIT-yellow)

API RESTful para gerenciamento de usuários com armazenamento em arquivo JSON e operações assíncronas.

---

## 📋 Sobre

API simples e eficiente para adicionar, listar e buscar usuários. Todos os dados são armazenados em arquivo JSON com operações assíncronas que não bloqueiam o servidor.

### Funcionalidades

- ✅ Adicionar novos usuários
- ✅ Listar todos os usuários
- ✅ Buscar usuário por nome
- ✅ Validação de dados
- ✅ Prevenção de emails duplicados
- ✅ Operações assíncronas
- ✅ Tratamento de erros

---

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **File System (fs/promises)** - Operações assíncronas com arquivos

---

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/alberto2santos/users-api.git
cd users-api

# Instale as dependências
npm install

# Inicie o servidor
npm run dev
```

**Servidor rodando em:** `http://localhost:3000`

---

## 🔌 Endpoints

### 1. Adicionar Usuário
```http
POST /users
Content-Type: application/json

{
  "name": "Alberto Santos",
  "email": "alberto@email.com",
  "age": 30
}
```

### 2. Listar Todos
```http
GET /users
```

### 3. Buscar por Nome
```http
GET /users/Alberto Santos
```

---

## 📁 Estrutura

```
users-api/
├── data/
│   └── users.json          # Dados dos usuários
├── routes/
│   └── users.js            # Rotas
├── utils/
│   └── fileHandler.js      # Manipulação de arquivos
├── server.js               # Servidor principal
└── package.json
```

---

## 👨‍💻 Autor

**Alberto Luiz dos Santos Peixoto**

- GitHub: [@alberto2santos](https://github.com/alberto2santos)
- LinkedIn: [Alberto Luiz](https://www.linkedin.com/in/alberto-luiz/)
- Email: alberto.dos.santos93@gmail.com

---

**Desenvolvido por [Alberto Luiz](https://github.com/alberto2santos)**