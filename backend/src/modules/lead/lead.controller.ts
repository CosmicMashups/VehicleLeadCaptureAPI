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

            const body = updateStatusSchema.parse(req.body);

            const lead = await leadService.updateStatus(
                id,
                body.status
            );

            return success(res, lead);
        }
    ),

    deleteLead: asyncHandler(
        async (req: Request, res: Response) => {
            const { id } = leadIdSchema.parse(req.params);

            await leadService.deleteLead(id);

            res.status(204).end();
        }
    ),
};