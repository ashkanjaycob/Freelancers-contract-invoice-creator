const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Fast E-Contract API',
    description: 'API documentation for the Fast E-Contract project. Used to test all available endpoints.',
  },
  host: 'localhost:3000',
  schemes: ['http', 'https'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Enter your Bearer token in the format **Bearer &lt;token&gt;**'
    }
  }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./server.js'];

swaggerAutogen(outputFile, endpointsFiles).then(() => {
    console.log('Swagger documentation has been successfully generated at swagger_output.json');
});
