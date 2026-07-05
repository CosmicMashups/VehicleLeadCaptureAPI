import { prisma } from "../../lib/prisma";

const truncateTablesSql = `
	TRUNCATE TABLE "status_history", "leads", "sources"
	RESTART IDENTITY CASCADE;
`;

export async function resetTestDatabase() {
	await prisma.$executeRawUnsafe(truncateTablesSql);
}
