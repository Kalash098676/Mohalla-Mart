import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mohalla Mart REST API',
      version: '1.0.0',
      description: 'API Documentation for Mohalla Mart full-stack application (Stores, Bookings, Orders, Activities, Dashboard)',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local Express Backend Server',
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
  },
  apis: ['./routes/*.js'],
};

export const swaggerSpec = swaggerJSDoc(options);
