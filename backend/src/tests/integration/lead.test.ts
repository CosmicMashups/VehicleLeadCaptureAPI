import { describe, expect, it } from "vitest";

import request from "supertest";

import app from "../../app";
import { testUsers } from "../helpers/testDatabase";

const leadPayload = {
    firstName: "John",
    lastName: "Smith",
    email: "john@test.com",
    phone: "09171234567",
    vehicleOfInterest: "Toyota Corolla",
    status: "NEW" as const,
    source: "Website",
    dateReceived: new Date("2026-07-05T00:00:00.000Z").toISOString(),
};

async function createLead(
    overrides: Partial<typeof leadPayload> = {}
) {
    const login = await request(app)
        .post("/api/v1/auth/login")
        .send({
            email: testUsers.admin.email,
            password: testUsers.admin.password,
        });

    return request(app)
        .post("/api/leads")
        .set("Authorization", `Bearer ${login.body.data.token}`)
        .send({
            ...leadPayload,
            ...overrides,
        });
}

describe("GET /api/leads", () => {
    it("returns paginated leads", async () => {
        await createLead();

        const login = await request(app)
            .post("/api/v1/auth/login")
            .send({
                email: testUsers.admin.email,
                password: testUsers.admin.password,
            });

        expect(login.status).toBe(200);

        const authenticatedResponse = await request(app)
            .get("/api/v1/leads")
            .set("Authorization", `Bearer ${login.body.data.token}`);

        expect(authenticatedResponse.status).toBe(200);
        expect(authenticatedResponse.body.success).toBe(true);
        expect(Array.isArray(authenticatedResponse.body.data)).toBe(true);
        expect(authenticatedResponse.body.data).toHaveLength(1);
        expect(authenticatedResponse.body.data[0].email).toBe("john@test.com");
        expect(authenticatedResponse.body.meta).toMatchObject({
            total: 1,
            page: 1,
            limit: 10,
        });
    });
});

describe("POST /api/leads", () => {
    it("creates a lead", async () => {
        const response = await createLead();

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.email).toBe("john@test.com");
        expect(response.body.data.source.name).toBe("Website");
    });

    it("rejects invalid email", async () => {
        const response = await createLead({
            email: "not-an-email",
        });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Validation failed.");
    });
});

describe("GET /api/leads/:id", () => {
    it("returns 404 for missing lead", async () => {
        const login = await request(app)
            .post("/api/v1/auth/login")
            .send({
                email: testUsers.admin.email,
                password: testUsers.admin.password,
            });

        const response = await request(app)
            .get("/api/v1/leads/11111111-1111-4111-8111-111111111111")
            .set("Authorization", `Bearer ${login.body.data.token}`);

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
    });
});

describe("PATCH /api/leads/:id/status", () => {
    it("updates lead status", async () => {
        const created = await createLead();
        const leadId = created.body.data.id;

        const login = await request(app)
            .post("/api/v1/auth/login")
            .send({
                email: testUsers.admin.email,
                password: testUsers.admin.password,
            });

        const response = await request(app)
            .patch(`/api/v1/leads/${leadId}/status`)
            .set("Authorization", `Bearer ${login.body.data.token}`)
            .send({
                status: "CONTACTED",
            });

        expect(response.status).toBe(200);
        expect(response.body.data.status).toBe("CONTACTED");
    });
});

describe("DELETE /api/leads/:id", () => {
    it("deletes a lead", async () => {
        const created = await createLead();
        const leadId = created.body.data.id;

        const login = await request(app)
            .post("/api/v1/auth/login")
            .send({
                email: testUsers.admin.email,
                password: testUsers.admin.password,
            });

        expect(login.status).toBe(200);

        const authorizedDelete = await request(app)
            .delete(`/api/v1/leads/${leadId}`)
            .set("Authorization", `Bearer ${login.body.data.token}`);

        expect(authorizedDelete.status).toBe(204);

        const missing = await request(app)
            .get(`/api/v1/leads/${leadId}`)
            .set("Authorization", `Bearer ${login.body.data.token}`);

        expect(missing.status).toBe(404);
    });
});