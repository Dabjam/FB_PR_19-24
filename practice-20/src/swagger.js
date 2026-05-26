const swaggerUi = require('swagger-ui-express');

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'PR - 20 (MongoDB)'
  },
  servers: [{ url: 'http://localhost:3001', description: 'Локальный сервер' }],
  tags: [{ name: 'Users', description: 'Пользователи' }],
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'MongoDB ObjectId', example: '665f1a2b3c4d5e6f7a8b9c0d' },
          first_name: { type: 'string', example: 'Иван' },
          last_name: { type: 'string', example: 'Петров' },
          age: { type: 'integer', example: 20 },
          created_at: { type: 'integer', example: 1715000000 },
          updated_at: { type: 'integer', example: 1715000000 },
        },
      },
      UserInput: {
        type: 'object',
        required: ['first_name', 'last_name', 'age'],
        properties: {
          first_name: { type: 'string', example: 'Иван' },
          last_name: { type: 'string', example: 'Петров' },
          age: { type: 'integer', example: 20 },
        },
      },
      UserUpdate: {
        type: 'object',
        properties: {
          first_name: { type: 'string' },
          last_name: { type: 'string' },
          age: { type: 'integer' },
        },
      },
      Error: {
        type: 'object',
        properties: { error: { type: 'string' } },
      },
    },
  },
  paths: {
    '/api/users': {
      get: {
        tags: ['Users'],
        summary: 'Список пользователей',
        responses: {
          200: {
            description: 'OK',
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/User' } } } },
          },
        },
      },
      post: {
        tags: ['Users'],
        summary: 'Создать пользователя',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' } } },
        },
        responses: {
          201: { description: 'Создан', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          400: { description: 'Ошибка' },
        },
      },
    },
    '/api/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Пользователь по ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' }, 404: { description: 'Не найден' } },
      },
      patch: {
        tags: ['Users'],
        summary: 'Обновить пользователя',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/UserUpdate' } } } },
        responses: { 200: { description: 'OK' }, 404: { description: 'Не найден' } },
      },
      delete: {
        tags: ['Users'],
        summary: 'Удалить пользователя',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Удалён' }, 404: { description: 'Не найден' } },
      },
    },
  },
};

function mountSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Swagger — Практика 20' }));
  app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));
}

module.exports = { mountSwagger };
