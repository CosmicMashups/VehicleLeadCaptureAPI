import { z } from "zod";
import { LeadStatus } from "@prisma/client";

const nameSchema = z
    .string()
    .trim()
    .min(1, "Required")
    .max(100);

const emailSchema = z.email({
    error: "Invalid email address."
});

const phoneSchema = z
    .string()
    .min(4)
    .max(30);

const vehicleSchema = z
    .string()
    .trim()
    .min(2)
    .max(100);

export const createLeadSchema = z.object({
    firstName: nameSchema,

    lastName: nameSchema,

    email: emailSchema,

    phone: phoneSchema,

    vehicleOfInterest: vehicleSchema,

    source: z.string().trim().min(1),

    status: z.nativeEnum(LeadStatus),

    dateReceived: z.iso.datetime()
});

export const updateLeadSchema =
    createLeadSchema
        .omit({
            status: true,
            dateReceived: true
        })
        .partial();

export const updateStatusSchema = z.object({
    status: z.nativeEnum(LeadStatus)
});

export const leadIdSchema = z.object({
    id: z.uuid()
});

export type CreateLeadDTO =
    z.infer<typeof createLeadSchema>;

export type UpdateLeadDTO =
    z.infer<typeof updateLeadSchema>;

export type UpdateStatusDTO =
    z.infer<typeof updateStatusSchema>;