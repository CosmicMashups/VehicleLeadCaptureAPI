import { Prisma } from "@prisma/client";

export const leadInclude = {
    source: true,
} satisfies Prisma.LeadInclude;

export const leadDetailsInclude = {
    source: true,

    statusHistory: {
        orderBy: {
            createdAt: "desc",
        },
    },
} satisfies Prisma.LeadInclude;

export type LeadWithSource =
    Prisma.LeadGetPayload<{
        include: typeof leadInclude;
    }>;

export type LeadDetails =
    Prisma.LeadGetPayload<{
        include: typeof leadDetailsInclude;
    }>;