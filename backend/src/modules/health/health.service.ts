import { prisma } from "../../lib/prisma";
import { env } from "../../config/env";
import { cache } from "../../lib/cache";

export class HealthService {
    async getHealth() {
        await prisma.$queryRaw`SELECT 1`;

        const cacheStatus = await cache.getStatus();

        return {
            status: "UP",
            database: "UP",
            cache: cacheStatus,
            uptime: Math.floor(process.uptime()),
            timestamp: new Date().toISOString(),
            environment: env.NODE_ENV,
            version: process.env.npm_package_version ?? "1.0.0",
        };
    }
}

export const healthService = new HealthService();