const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API de Auditoría RESTful',
    version: '1.0.0',
    description: 'Simulación de endpoints para pruebas con Postman y Burp Suite',
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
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
  security: [
    {
      bearerAuth: [],
    },
  ],
  paths: {
    '/auth/login': {
      post: {
        summary: 'Login de usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  username: { type: 'string' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: 'JWT generado',
          },
          401: {
            description: 'Credenciales inválidas',
          },
        },
      },
    },
    '/users/me': {
      get: {
        summary: 'Perfil del usuario autenticado',
        responses: {
          200: {
            description: 'Perfil devuelto',
          },
          401: {
            description: 'Token inválido o ausente',
          },
        },
      },
    },
    '/users': {
      get: {
        summary: 'Lista de usuarios (admin)',
        responses: {
          200: {
            description: 'Lista de usuarios',
          },
          403: {
            description: 'Acceso denegado',
          },
        },
      },
    },
    '/users/{id}/role': {
      put: {
        summary: 'Cambiar rol de usuario (admin)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  role: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Rol actualizado' },
          403: { description: 'Acceso denegado' },
        },
      },
    },
  },
};

export default swaggerDocument;
