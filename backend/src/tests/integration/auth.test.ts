import { describe, expect, it } from "vitest";

import request from "supertest";

import app from "../../app";
import { testUsers } from "../helpers/testDatabase";

const leadPayload = {
	firstName: "Jane",
	lastName: "Smith",
	email: "jane@test.com",
	phone: "09171234567",
	vehicleOfInterest: "Honda Civic",
	status: "NEW" as const,
	source: "Website",
	dateReceived: new Date("2026-07-05T00:00:00.000Z").toISOString(),
};

describe("POST /api/auth/login", () => {
	it("returns a jwt for a valid user", async () => {
		const response = await request(app)
			.post("/api/v1/auth/login")
			.send({
				email: testUsers.admin.email,
				password: testUsers.admin.password,
			});

		expect(response.status).toBe(200);
		expect(response.body.success).toBe(true);
		expect(response.body.data.token).toBeTypeOf("string");
		expect(response.body.data.user.role).toBe("ADMIN");
	});

	it("rejects invalid credentials", async () => {
		const response = await request(app)
			.post("/api/v1/auth/login")
			.send({
				email: testUsers.admin.email,
				password: "wrong-password",
			});

		expect(response.status).toBe(401);
		expect(response.body.success).toBe(false);
	});

	it("denies lead creation for analyst role", async () => {
		const login = await request(app)
			.post("/api/v1/auth/login")
			.send({
				email: testUsers.analyst.email,
				password: testUsers.analyst.password,
			});

		const response = await request(app)
			.post("/api/v1/leads")
			.set("Authorization", `Bearer ${login.body.data.token}`)
			.send(leadPayload);

		expect(response.status).toBe(403);
		expect(response.body.success).toBe(false);
	});
});
