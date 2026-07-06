import { Request, Response } from "express";

import { asyncHandler } from "../../lib/asyncHandler";
import { success } from "../../lib/apiResponse";

import { leadService } from "./lead.service";
import { listLeadQuerySchema } from "./lead.query";
import {
    createLeadSchema,
    updateLeadSchema,
    updateStatusSchema,
    leadIdSchema,
} from "./lead.schema";

import { successWithMeta } from "../../lib/apiResponse";

function logLeadEvent(
    req: Request,
    payload: Record<string, unknown>,
    message: string
) {
    req.log.info(
        {
            requestId: (req as Request & { id?: string }).id,
            userAgent: req.get("user-agent"),
            ip: req.ip,
            ...payload,
        },
        message
    );
}

export const leadController = {
    listLeads: asyncHandler(
        async (req: Request, res: Response) => {
            const query = listLeadQuerySchema.parse(req.query);

            const result = await leadService.listLeads(query);

            return successWithMeta(
                res,
                result.data,
                result.meta
            );
        }
    ),

    getLead: asyncHandler(
        async (req: Request, res: Response) => {
            const { id } = leadIdSchema.parse(req.params);

            const lead = await leadService.getLead(id);

            return success(res, lead);
        }
    ),

    createLead: asyncHandler(
        async (req: Request, res: Response) => {
            const body = createLeadSchema.parse(req.body);

            const lead = await leadService.createLead(body);

            logLeadEvent(
                req,
                {
                    action: "create-lead",
                    leadId: lead.id,
                    source: lead.source.name,
                },
                "Lead created."
            );

            return success(res, lead, {
                status: 201,
            });
        }
    ),

    updateLead: asyncHandler(
        async (req: Request, res: Response) => {
            const { id } = leadIdSchema.parse(req.params);

            const body = updateLeadSchema.parse(req.body);

            const lead = await leadService.updateLead(
                id,
                body
            );

            return success(res, lead);
        }
    ),

    updateStatus: asyncHandler(
        async (req: Request, res: Response) => {
            const { id } = leadIdSchema.parse(req.params);

            const previousLead = await leadService.getLeadFresh(id);
            const body = updateStatusSchema.parse(req.body);

            const lead = await leadService.updateStatus(
                id,
                body.status
            );

            logLeadEvent(
                req,
                {
                    action: "update-status",
                    leadId: id,
                    oldStatus: previousLead.status,
                    newStatus: lead.status,
                },
                "Lead status updated."
            );

            return success(res, lead);
        }
    ),

    deleteLead: asyncHandler(
        async (req: Request, res: Response) => {
            const { id } = leadIdSchema.parse(req.params);

            await leadService.deleteLead(id);

            logLeadEvent(
                req,
                {
                    action: "delete-lead",
                    leadId: id,
                },
                "Lead deleted."
            );

            res.status(204).end();
        }
    ),
};