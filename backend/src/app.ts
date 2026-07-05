import express from "express";
import cors from "cors";
import helmet from "helmet";
import { httpLogger } from "./middleware/logger.middleware";

import routes from "./routes";
import { notFound } from "./middleware/notFound.middleware";
import { errorHandler } from "./middleware/error.middleware";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";

const app = express();

// Global middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(httpLogger);

// Swagger documentation
app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        explorer: true,

        customSiteTitle:
            "Vehicle Lead Capture API",

        swaggerOptions: {
            persistAuthorization: true,
        },
    })
);

// Application routes
app.use("/api", routes);

// 404 handler (must come AFTER routes)
app.use(notFound);

// Global error handler (must be LAST)
app.use(errorHandler);

export default app;