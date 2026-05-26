const swaggerUi = require('swagger-ui-express');

const bearerAuth = [{ bearerAuth: [] }];

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Практика 21',
  },
  servers: [{ url: 'http://localhost:3002', description: 'Локальный сервер' }],
  tags: [
    { name: 'Auth', description: 'Регистрация и вход' },
    { name: 'Users', description: 'Пользователи (admin)' },
    { name: 'Products', description: 'Товары' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Токен из POST /api/auth/login',
      },
    },
    schemas: {
      Register: {
        type: 'object',
        required: ['username', 'password'],
        properties: {
          username: { type: 'string', example: 'admin' },
          password: { type: 'string', example: 'admin123' },
          role: { type: 'string', enum: ['user', 'seller', 'admin'], example: 'admin' },
        },
      },
      Login: {
        type: 'object',
        required: ['username', 'password'],
        properties: {
          username: { type: 'string', example: 'admin' },
          password: { type: 'string', example: 'admin123' },
        },
      },
      Tokens: {
        type: 'object',
        properties: {
          accessToken: { type: 'string' },
          refreshToken: { type: 'string' },
        },
      },
      Product: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string', example: 'Ноутбук' },
          price: { type: 'number', example: 75000 },
          description: { type: 'string' },
        },
      },
      CachedResponse: {
        type: 'object',
        properties: {
          source: { type: 'string', enum: ['server', 'cache'] },
          data: { type: 'object' },
        },
      },
    },
  },
  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Регистрация',
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Register' } } } },
        responses: { 201: { description: 'Создан' }, 409: { description: 'Логин занят' } },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Вход',
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Login' } } } },
        responses: { 200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/Tokens' } } } } },
      },
    },
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Обновить токены',
        requestBody: {
          content: {
            'application/json': {
              schema: { type: 'object', properties: { refreshToken: { type: 'string' } } },
            },
          },
        },
        responses: { 200: { description: 'OK' } },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Текущий пользователь',
        security: bearerAuth,
        responses: { 200: { description: 'OK' } },
      },
    },
    '/api/users': {
      get: {
        tags: ['Users'],
        summary: "Все пользователи",
        security: bearerAuth,
        responses: { 200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/CachedResponse' } } } } },
      },
    },
    '/api/users/{id}': {
      get: {
        tags: ['Users'],
        summary: "юзер по id",
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      put: {
        tags: ['Users'],
        summary: "update user",
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      delete: {
        tags: ['Users'],
        summary: 'Заблокировать пользователя (admin)',
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Заблокирован' } },
      },
    },
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: "Все товары",
        security: bearerAuth,
        responses: { 200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/CachedResponse' } } } } },
      },
      post: {
        tags: ['Products'],
        summary: 'Создать товар (seller, admin)',
        security: bearerAuth,
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  price: { type: 'number' },
                  description: { type: 'string' },
                },
              },
            },
          },
        },
        responses: { 201: { description: 'Создан' } },
      },
    },
    '/api/products/{id}': {
      get: {
        tags: ['Products'],
        summary: 'Товар по id',
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      put: {
        tags: ['Products'],
        summary: 'Обновить товар',
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'OK' } },
      },
      delete: {
        tags: ['Products'],
        summary: 'Удалить товар ',
        security: bearerAuth,
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Удалён' } },
      },
    },
  },
};

function mountSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Swagger — Практика 21' }));
  app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));
}

module.exports = { mountSwagger };
