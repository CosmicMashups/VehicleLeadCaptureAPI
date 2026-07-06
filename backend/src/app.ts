import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import { httpLogger } from "./middleware/logger.middleware";
import { metricsMiddleware } from "./middleware/metrics.middleware";
import { requestIdMiddleware } from "./middleware/requestId.middleware";
import { env } from "./config/env";

import routes from "./routes";
import { notFound } from "./middleware/notFound.middleware";
import { errorHandler } from "./middleware/error.middleware";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
import { metricsHandler } from "./lib/metrics";

const app = express();

app.set("trust proxy", 1);

// Global middleware
app.use(
    cors({
        origin: env.CORS_ORIGINS,
        credentials: true,
        exposedHeaders: ["X-Request-ID"],
    })
);
app.use(
    helmet({
        contentSecurityPolicy: {
            useDefaults: true,
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", "data:"],
                connectSrc: ["'self'"],
                objectSrc: ["'none'"],
                baseUri: ["'self'"],
                frameAncestors: ["'self'"],
            },
        },
        referrerPolicy: {
            policy: "no-referrer",
        },
        crossOriginResourcePolicy: {
            policy: "same-origin",
        },
        crossOriginOpenerPolicy: {
            policy: "same-origin",
        },
    })
);
app.use(compression());
app.use(express.json());
app.use(httpLogger);
app.use(requestIdMiddleware);
app.use(metricsMiddleware);

const apiLimiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit:
        env.NODE_ENV === "test"
            ? Number.MAX_SAFE_INTEGER
            : env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later.",
    },
});

app.use("/api", apiLimiter);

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

app.get("/metrics", metricsHandler);

// 404 handler (must come AFTER routes)
app.use(notFound);

// Global error handler (must be LAST)
app.use(errorHandler);

export default app;