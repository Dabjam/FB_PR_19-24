const swaggerUi = require('swagger-ui-express');

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Практика 22–23',
    description: 'Тестовый backend для Nginx/HAProxy. Через балансировщик: http://localhost/',
  },
  servers: [
    { url: 'http://localhost', description: 'Через Nginx (Docker)' },
    { url: 'http://localhost:3000', description: 'Прямой доступ к backend' },
  ],
  paths: {
    '/': {
      get: {
        summary: 'Ответ сервера',
        description: 'При балансировке поле server меняется (backend-1, backend-2, ...)',
        responses: {
          200: {
            description: 'OK',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: { type: 'string', example: 'Response from backend server' },
                    server: { type: 'string', example: 'backend-1' },
                    port: { type: 'string', example: '3000' },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};

function mountSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Swagger — Практика 22-23' }));
  app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));
}

module.exports = { mountSwagger };
