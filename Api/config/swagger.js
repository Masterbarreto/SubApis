const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SubApis API',
      version: '1.0.0',
      description: 'Documentação da API de Substituição de Aulas',
      contact: {
        name: 'Pedro Henrique Vieira Barreto',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de Desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./Api/routes/*.js', './Api/controllers/*.js'], // Caminho para os arquivos com anotações
};

const specs = swaggerJsdoc(options);

module.exports = specs;
