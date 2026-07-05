import { describe, expect, it } from "vitest";

import request from "supertest";

import app from "../../app";

describe("GET /api/health", () => {
	it("returns service health", async () => {
		const response = await request(app)
			.get("/api/health");

		expect(response.status).toBe(200);
		expect(response.body.success).toBe(true);
		expect(response.body.data.status).toBe("UP");
		expect(response.body.data.database).toBe("UP");
	});
});
