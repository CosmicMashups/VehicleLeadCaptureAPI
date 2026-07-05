import { createClient, type RedisClientType } from "redis";

import { env } from "../config/env";
import { logger } from "../config/logger";
import { recordCacheOperation } from "./metrics";

type CacheEntry = {
    value: string;
    expiresAt: number;
};

class CacheManager {
    private client: RedisClientType | null = null;

    private connectionPromise: Promise<RedisClientType | null> | null = null;

    private memoryStore = new Map<string, CacheEntry>();

    private memoryVersions = new Map<string, number>();

    private async getClient() {
        if (!env.REDIS_URL) {
            return null;
        }

        if (this.client) {
            return this.client;
        }

        if (this.connectionPromise) {
            return this.connectionPromise;
        }

        this.connectionPromise = (async () => {
            const client = createClient({
                url: env.REDIS_URL,
            });

            client.on("error", (error) => {
                logger.warn(
                    {
                        error,
                    },
                    "Redis client error."
                );
            });

            try {
                await client.connect();
                this.client = client;

                logger.info("Redis cache connected.");

                return client;
            } catch (error) {
                logger.warn(
                    {
                        error,
                    },
                    "Redis unavailable. Falling back to in-memory cache."
                );

                return null;
            } finally {
                this.connectionPromise = null;
            }
        })();

        return this.connectionPromise;
    }

    private memoryGet(key: string) {
        const entry = this.memoryStore.get(key);

        if (!entry) {
            return null;
        }

        if (entry.expiresAt < Date.now()) {
            this.memoryStore.delete(key);

            return null;
        }

        return entry.value;
    }

    private memorySet(
        key: string,
        value: string,
        ttlSeconds: number
    ) {
        this.memoryStore.set(key, {
            value,
            expiresAt: Date.now() + ttlSeconds * 1000,
        });
    }

    private async getVersion(namespace: string) {
        const client = await this.getClient();

        if (client) {
            const version = await client.get(`cache:version:${namespace}`);

            return Number(version ?? 0);
        }

        return this.memoryVersions.get(namespace) ?? 0;
    }

    private async incrementVersion(namespace: string) {
        const client = await this.getClient();

        if (client) {
            await client.incr(`cache:version:${namespace}`);

            return;
        }

        const nextVersion = (this.memoryVersions.get(namespace) ?? 0) + 1;

        this.memoryVersions.set(namespace, nextVersion);
    }

    private buildKey(
        namespace: string,
        key: string,
        version: number
    ) {
        return `cache:data:${namespace}:v${version}:${key}`;
    }

    async getStatus() {
        const client = await this.getClient();

        if (client) {
            try {
                await client.ping();

                return "UP";
            } catch {
                return "DEGRADED";
            }
        }

        return env.REDIS_URL ? "DEGRADED" : "DISABLED";
    }

    async getOrSet<T>(
        namespace: string,
        key: string,
        ttlSeconds: number,
        resolver: () => Promise<T>
    ) {
        const version = await this.getVersion(namespace);
        const cacheKey = this.buildKey(namespace, key, version);
        const client = await this.getClient();

        try {
            const cachedValue = client
                ? await client.get(cacheKey)
                : this.memoryGet(cacheKey);

            if (cachedValue) {
                recordCacheOperation(namespace, "hit");

                return JSON.parse(cachedValue) as T;
            }

            recordCacheOperation(namespace, "miss");

            const value = await resolver();
            const serialized = JSON.stringify(value);

            if (client) {
                await client.set(cacheKey, serialized, {
                    EX: ttlSeconds,
                });
            } else {
                this.memorySet(cacheKey, serialized, ttlSeconds);
            }

            recordCacheOperation(namespace, "set");

            return value;
        } catch (error) {
            recordCacheOperation(namespace, "error");

            throw error;
        }
    }

    async invalidateNamespace(namespace: string) {
        await this.incrementVersion(namespace);
    }
}

export const cache = new CacheManager();
