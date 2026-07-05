import { describe, expect, it, beforeEach, vi } from "vitest";

const mockPrisma = vi.hoisted(() => ({
	lead: {
		count: vi.fn(),
		findMany: vi.fn(),
		findUnique: vi.fn(),
		delete: vi.fn(),
	},
	source: {
		upsert: vi.fn(),
	},
	$transaction: vi.fn(),
}));

vi.mock("../../lib/prisma", () => ({
	prisma: mockPrisma,
}));

vi.mock("../../lib/prismaExecutor", () => ({
	executePrisma: async <T>(operation: () => Promise<T>) => operation(),
}));

import { leadService } from "../../modules/lead/lead.service";

beforeEach(() => {
	vi.clearAllMocks();
});

describe("leadService", () => {
	it("lists leads with pagination metadata", async () => {
		const leadRow = {
			id: "lead-1",
			firstName: "John",
			lastName: "Smith",
			email: "john@test.com",
			phone: "09171234567",
			vehicleOfInterest: "Toyota Corolla",
			status: "NEW",
			dateReceived: new Date("2026-07-05T00:00:00.000Z"),
			sourceId: 1,
			source: {
				id: 1,
				name: "Website",
				createdAt: new Date("2026-07-05T00:00:00.000Z"),
			},
			createdAt: new Date("2026-07-05T00:00:00.000Z"),
			updatedAt: new Date("2026-07-05T00:00:00.000Z"),
		};

		mockPrisma.lead.count.mockResolvedValue(1);
		mockPrisma.lead.findMany.mockResolvedValue([leadRow]);
		mockPrisma.$transaction.mockResolvedValue([1, [leadRow]]);

		const result = await leadService.listLeads({
			page: 1,
			limit: 10,
			sortBy: "dateReceived",
			sortOrder: "desc",
		});

		expect(result.meta).toEqual({
			total: 1,
			page: 1,
			limit: 10,
			totalPages: 1,
		});
		expect(result.data).toHaveLength(1);
		expect(mockPrisma.lead.count).toHaveBeenCalled();
		expect(mockPrisma.lead.findMany).toHaveBeenCalled();
	});

	it("throws when a lead does not exist", async () => {
		mockPrisma.lead.findUnique.mockResolvedValue(null);

		await expect(
			leadService.getLead("11111111-1111-4111-8111-111111111111")
		).rejects.toMatchObject({
			statusCode: 404,
			message: "Lead not found.",
		});
	});
});
