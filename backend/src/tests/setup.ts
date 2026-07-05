import { config as loadEnv } from "dotenv";
import { beforeAll, afterAll, afterEach } from "vitest";

import { prisma } from "../lib/prisma";
import { resetTestDatabase } from "./helpers/testDatabase";

process.env.NODE_ENV = "test";

loadEnv();
loadEnv({ path: ".env.test", override: true });

beforeAll(async () => {
    await prisma.$connect();

    await resetTestDatabase();
});

afterEach(async () => {
    await resetTestDatabase();
});

afterAll(async () => {
    await prisma.$disconnect();
});