const swaggerAutogen = require('swagger-autogen')();
require('dotenv').config();

const doc = {
    swagger: "2.0",
    info: {
        title: "Online Book Store System",
        description: "API documentation for Online Book Store System",
        version: "1.0.0",
    },
    host: `localhost:${process.env.PORT || 3000}`,
    schemes: ["http"],
    consumes: ["application/json"],
    produces: ["application/json"],

    securityDefinitions :{
        bearerAuth: {
            type: "apiKey",
            name: "Authorization",
            in: "header",
            description: "JWT token format: Bearer <token>",
        },
    },

    security: [{ bearerAuth: [] }],
};

const outputFile = "./swagger-output.json";

const endpointsFiles = ["./server.js", "./routes/*.js"];

const options = {
    autoHeaders: true,
    autoQuery: true,
    autoBody: true
};

swaggerAutogen(outputFile, endpointsFiles,doc,options);