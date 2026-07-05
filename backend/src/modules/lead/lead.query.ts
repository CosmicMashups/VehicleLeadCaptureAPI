import { z } from "zod";

export const listLeadQuerySchema = z.object({
    search: z.string().optional(),

    status: z.enum([
        "NEW",
        "CONTACTED",
        "QUALIFIED",
        "FOLLOW_UP",
        "LOST",
    ]).optional(),

    source: z.string().optional(),

    page: z.coerce.number().int().positive().default(1),

    limit: z.coerce.number().int().positive().max(100).default(10),

    sortBy: z.enum([
        "dateReceived",
        "firstName",
        "lastName",
        "status",
    ]).default("dateReceived"),

    sortOrder: z.enum([
        "asc",
        "desc",
    ]).default("desc"),
});

export type ListLeadQuery =
    z.infer<typeof listLeadQuerySchema>;