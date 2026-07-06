import {
    LeadStatus,
    Prisma,
} from "@prisma/client";

import { prisma } from "../../lib/prisma";
import { executePrisma } from "../../lib/prismaExecutor";

import { ListLeadQuery } from "./lead.query";
import {
    CreateLeadDTO,
    UpdateLeadDTO,
} from "./lead.schema";

import { NotFoundError } from "../../errors/NotFoundError";
import { cache } from "../../lib/cache";

import {
    leadInclude,
    leadDetailsInclude,
    LeadDetails,
    LeadWithSource,
} from "./lead.types";

import { PaginatedResult } from "../../types/pagination";

export class LeadService {
    private async findLeadOrThrow(id: string) {
        const lead = await executePrisma(() =>
            prisma.lead.findUnique({
                where: { id },
            })
        );

        if (!lead) {
            throw new NotFoundError("Lead not found.");
        }

        return lead;
    }

    private async findLeadDetailsOrThrow(
        id: string
    ): Promise<LeadDetails> {
        const lead = await executePrisma(() =>
            prisma.lead.findUnique({
                where: { id },
                include: leadDetailsInclude,
            })
        );

        if (!lead) {
            throw new NotFoundError("Lead not found.");
        }

        return lead;
    }

    private async findLeadWithSourceOrThrow(
        id: string
    ): Promise<LeadWithSource> {
        const lead = await executePrisma(() =>
            prisma.lead.findUnique({
                where: { id },
                include: leadInclude,
            })
        );

        if (!lead) {
            throw new NotFoundError("Lead not found.");
        }

        return lead;
    }

    private async getOrCreateSource(name: string) {
        return executePrisma(() =>
            prisma.source.upsert({
                where: {
                    name,
                },

                update: {},

                create: {
                    name,
                },
            })
        );
    }

    private async createStatusHistory(
        tx: Prisma.TransactionClient,
        leadId: string,
        fromStatus: LeadStatus | null,
        toStatus: LeadStatus
    ) {
        return tx.statusHistory.create({
            data: {
                leadId,
                fromStatus,
                toStatus,
            },
        });
    }

    private buildSearchFilter(
        query: ListLeadQuery
    ): Prisma.LeadWhereInput {
        const where: Prisma.LeadWhereInput = {};

        if (query.search) {
            where.OR = [
                {
                    firstName: {
                        contains: query.search,
                        mode: "insensitive",
                    },
                },
                {
                    lastName: {
                        contains: query.search,
                        mode: "insensitive",
                    },
                },
                {
                    email: {
                        contains: query.search,
                        mode: "insensitive",
                    },
                },
                {
                    vehicleOfInterest: {
                        contains: query.search,
                        mode: "insensitive",
                    },
                },
            ];
        }

        if (query.status) {
            where.status = query.status;
        }

        if (query.source) {
            where.source = {
                name: query.source,
            };
        }

        return where;
    }

    async listLeads(
        query: ListLeadQuery
    ): Promise<PaginatedResult<LeadWithSource>> {
        const {
            page,
            limit,
            sortBy,
            sortOrder,
        } = query;

        return cache.getOrSet(
            "leads",
            `list:${JSON.stringify(query)}`,
            60,
            async () => {
                const where = this.buildSearchFilter(query);

                const [total, leads] = await executePrisma(() =>
                    prisma.$transaction([
                        prisma.lead.count({
                            where,
                        }),

                        prisma.lead.findMany({
                            where,

                            include: leadInclude,

                            orderBy: {
                                [sortBy]: sortOrder,
                            },

                            skip: (page - 1) * limit,

                            take: limit,
                        }),
                    ])
                );

                return {
                    data: leads,

                    meta: {
                        total,
                        page,
                        limit,
                        totalPages: Math.ceil(total / limit),
                    },
                };
            }
        );
    }

    async getLead(
        id: string
    ): Promise<LeadDetails> {
        return cache.getOrSet(
            "leads",
            `detail:${id}`,
            300,
            () => this.findLeadDetailsOrThrow(id)
        );
    }

    async getLeadFresh(
        id: string
    ): Promise<LeadDetails> {
        return this.findLeadDetailsOrThrow(id);
    }

    async createLead(
        data: CreateLeadDTO
    ): Promise<LeadWithSource> {
        const source = await this.getOrCreateSource(
            data.source
        );

        return executePrisma(() =>
            prisma.$transaction(async (tx) => {
                const lead = await tx.lead.create({
                    data: {
                        firstName: data.firstName,
                        lastName: data.lastName,
                        email: data.email,
                        phone: data.phone,
                        vehicleOfInterest:
                            data.vehicleOfInterest,
                        status: data.status,
                        dateReceived: new Date(
                            data.dateReceived
                        ),
                        sourceId: source.id,
                    },

                    include: leadInclude,
                });

                await this.createStatusHistory(
                    tx,
                    lead.id,
                    null,
                    lead.status
                );

                return lead;
            })
        ).then(async (lead) => {
            await cache.invalidateNamespace("leads");

            return lead;
        });
    }

    async updateLead(
        id: string,
        data: UpdateLeadDTO
    ): Promise<LeadWithSource> {
        await this.findLeadOrThrow(id);

        let sourceId: number | undefined;

        if (data.source !== undefined) {
            sourceId = (
                await this.getOrCreateSource(data.source)
            ).id;
        }

        const updateData: Prisma.LeadUpdateInput = {
            ...(data.firstName !== undefined && {
                firstName: data.firstName,
            }),

            ...(data.lastName !== undefined && {
                lastName: data.lastName,
            }),

            ...(data.email !== undefined && {
                email: data.email,
            }),

            ...(data.phone !== undefined && {
                phone: data.phone,
            }),

            ...(data.vehicleOfInterest !== undefined && {
                vehicleOfInterest:
                    data.vehicleOfInterest,
            }),

            ...(sourceId !== undefined && {
                source: {
                    connect: {
                        id: sourceId,
                    },
                },
            }),
        };

        const lead = await executePrisma(() =>
            prisma.lead.update({
                where: {
                    id,
                },

                data: updateData,

                include: leadInclude,
            })
        );

        await cache.invalidateNamespace("leads");

        return lead;
    }

    async updateStatus(
        id: string,
        status: LeadStatus
    ): Promise<LeadWithSource> {
        const lead = await this.findLeadWithSourceOrThrow(id);

        if (lead.status === status) {
            return this.findLeadWithSourceOrThrow(id);
        }

        return executePrisma(() =>
            prisma.$transaction(async (tx) => {
                const updatedLead =
                    await tx.lead.update({
                        where: {
                            id,
                        },

                        data: {
                            status,
                        },

                        include: leadInclude,
                    });

                await this.createStatusHistory(
                    tx,
                    id,
                    lead.status,
                    status
                );

                return updatedLead;
            })
        ).then(async (updatedLead) => {
            await cache.invalidateNamespace("leads");

            return updatedLead;
        });
    }

    async deleteLead(
        id: string
    ): Promise<void> {
        await this.findLeadOrThrow(id);

        await executePrisma(() =>
            prisma.lead.delete({
                where: {
                    id,
                },
            })
        );

        await cache.invalidateNamespace("leads");
    }
}

export const leadService = new LeadService();