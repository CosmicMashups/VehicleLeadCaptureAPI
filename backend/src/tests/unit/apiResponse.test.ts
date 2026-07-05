import { describe, expect, it, vi } from "vitest";

import { success, successWithMeta } from "../../lib/apiResponse";

function createResponseMock() {
	return {
		status: vi.fn().mockReturnThis(),
		json: vi.fn().mockReturnThis(),
	};
}

describe("apiResponse", () => {
	it("returns a success response", () => {
		const res = createResponseMock();

		success(res as never, { ok: true });

		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({
			success: true,
			data: { ok: true },
		});
	});

	it("returns a success response with meta", () => {
		const res = createResponseMock();

		successWithMeta(
			res as never,
			[{ id: 1 }],
			{ total: 1 },
			{ status: 201, message: "Created." }
		);

		expect(res.status).toHaveBeenCalledWith(201);
		expect(res.json).toHaveBeenCalledWith({
			success: true,
			message: "Created.",
			data: [{ id: 1 }],
			meta: { total: 1 },
		});
	});
});
