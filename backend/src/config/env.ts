import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().positive().max(65535).default(3000),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required."),
    JWT_SECRET: z.string().min(1).default("dev-only-change-me"),
    JWT_EXPIRES_IN: z.string().min(1).default("1h"),
    REDIS_URL: z.string().default(""),
    CORS_ORIGINS: z
        .string()
        .default("http://localhost:3000,http://localhost:3001"),
    RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
    RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
    AUTH_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    throw new Error(`Invalid environment configuration: ${parsed.error.message}`);
}

export const env = {
    PORT: parsed.data.PORT,
    NODE_ENV: parsed.data.NODE_ENV,
    DATABASE_URL: parsed.data.DATABASE_URL,
    JWT_SECRET: parsed.data.JWT_SECRET,
    JWT_EXPIRES_IN: parsed.data.JWT_EXPIRES_IN,
    REDIS_URL: parsed.data.REDIS_URL,
    CORS_ORIGINS: parsed.data.CORS_ORIGINS.split(",").map((origin) => origin.trim()).filter(Boolean),
    RATE_LIMIT_WINDOW_MS: parsed.data.RATE_LIMIT_WINDOW_MS,
    RATE_LIMIT_MAX: parsed.data.RATE_LIMIT_MAX,
    AUTH_RATE_LIMIT_MAX: parsed.data.AUTH_RATE_LIMIT_MAX,
} as const;
