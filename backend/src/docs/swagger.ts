import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
    definition: {
        openapi: "3.0.3",

        info: {
            title: "Vehicle Lead Capture API",
            version: "1.0.0",
            description:
                "REST API for managing vehicle sales leads.",
        },

        servers: [
            {
                url: "http://localhost:3000/api/v1",
                description: "Development Server",
            },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },

        tags: [
            {
                name: "Leads",
                description: "Lead management endpoints",
            },
            {
                name: "Auth",
                description: "Authentication endpoints",
            },
        ],
    },

    apis: [
        "./src/docs/*.ts",
        "./src/modules/**/*.ts",
    ],
});