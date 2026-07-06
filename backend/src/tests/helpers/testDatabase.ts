import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";

const truncateTablesSql = `
	TRUNCATE TABLE "status_history", "leads", "sources", "users"
	RESTART IDENTITY CASCADE;
`;

export const testUsers = {
	admin: {
		email: "admin@test.local",
		password: "Password123!",
		role: "ADMIN" as const,
	},
	analyst: {
		email: "analyst@test.local",
		password: "Password123!",
		role: "ANALYST" as const,
	},
};

export async function resetTestDatabase() {
	await prisma.$executeRawUnsafe(truncateTablesSql);

	for (const user of [testUsers.admin, testUsers.analyst]) {
		await prisma.user.upsert({
			where: {
				email: user.email,
			},
			update: {
				passwordHash: await bcrypt.hash(user.password, 10),
				role: user.role,
			},
			create: {
				email: user.email,
				passwordHash: await bcrypt.hash(user.password, 10),
				role: user.role,
			},
		});
	}
}
