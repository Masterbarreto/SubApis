const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../config/swagger');
const routes = require('../routes');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Documentação Swagger
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Prefixo para as rotas
app.use('/api', routes);
app.use('/api/v1', routes); // Suporte para o prefixo v1 do front antigo

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'API SubApis rodando com sucesso!' });
});

module.exports = app;
