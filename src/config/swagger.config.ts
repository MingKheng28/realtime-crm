import swagger_jsdoc from 'swagger-jsdoc';

const swagger_options: swagger_jsdoc.Options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'Realtime CRM API',
      version: '1.0.0',
      description: 'Realtime CRM Backend API Documentation',
    },

    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local development server',
      },
    ],
  },

  apis: ['./src/modules/**/*.ts'],
};

export const swagger_specification =
  swagger_jsdoc(swagger_options);