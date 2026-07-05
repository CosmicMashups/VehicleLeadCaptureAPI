import { z } from "zod";
import { LeadStatus } from "@prisma/client";

export const leadQuerySchema = z.object({
  search: z.string().optional(),

  status: z.nativeEnum(LeadStatus).optional(),

  source: z.string().optional(),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  sortBy: z
    .enum([
      "dateReceived",
      "firstName",
      "lastName",
      "email",
      "createdAt",
    ])
    .default("dateReceived"),

  sortOrder: z
    .enum(["asc", "desc"])
    .default("desc"),
});

export type LeadQuery = z.infer<typeof leadQuerySchema>;