# SubApis - Sistema de Gestão de Substituição de Aulas 🚀

API REST robusta desenvolvida para gerenciar a substituição de aulas, agora utilizando **PostgreSQL** e **Sequelize ORM**. Este projeto é uma evolução da versão anterior em MongoDB, trazendo mais consistência de dados e performance.

## 🛠 Tecnologias

- **Node.js** & **Express** - Framework web
- **PostgreSQL** - Banco de dados relacional
- **Sequelize** - ORM para Node.js
- **JWT (JSON Web Token)** - Autenticação segura
- **BcryptJS** - Hashing de senhas
- **Swagger** - Documentação interativa da API
- **Segment Analytics** - Rastreamento de eventos e métricas
- **Multer** - Gerenciamento de upload de arquivos

## 🚀 Como começar

### Pré-requisitos

- Node.js instalado
- PostgreSQL rodando localmente ou em nuvem

### Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/SubApis.git
   cd SubApis
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz do projeto com as seguintes chaves:
   ```env
   DB_USER=seu_usuario
   DB_PASSWORD=sua_senha
   DB_NAME=SubAulas
   DB_HOST=127.0.0.1
   DB_PORT=5432
   PORT=3000
   JWT_SECRET=sua_chave_secreta
   SEGMENT_WRITE_KEY=sua_chave_segment
   ```

4. Execute as migrações para criar as tabelas:
   ```bash
   npx sequelize-cli db:migrate
   ```

5. Inicie o servidor:
   ```bash
   npm run dev
   ```

## 📖 Documentação (Swagger)

A documentação completa dos endpoints, incluindo exemplos de requisição e resposta, pode ser acessada em:
`http://localhost:3000/docs`

## 📂 Estrutura do Projeto

- `Api/config/`: Configurações de banco de dados e Swagger.
- `Api/controllers/`: Lógica de negócio da aplicação.
- `Api/middlewares/`: Middlewares de autenticação e segurança.
- `Api/migrations/`: Histórico de alterações no banco de dados.
- `Api/models/`: Definição das tabelas e relacionamentos.
- `Api/routes/`: Definição dos endpoints da API.
- `Api/utils/`: Utilitários como analytics e serviços auxiliares.

## 🤝 Compatibilidade

Esta API foi ajustada para ser 100% compatível com o [Front_Aulas](https://github.com/Masterbarreto/Front_Aulas), suportando os prefixos `/api/v1` e campos legados como `_id`, `Turma` e `Materia`.

---
Desenvolvido por [Pedro Henrique Vieira Barreto](https://github.com/Masterbarreto)
