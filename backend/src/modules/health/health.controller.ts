import { Request, Response } from "express";

import { success } from "../../lib/apiResponse";
import { healthService } from "./health.service";

export class HealthController {
    async getHealth(
        req: Request,
        res: Response
    ) {
        const health =
            await healthService.getHealth();

        return success(
            res,
            health, {
                message: "Service is healthy."
            }
        );
    }
}

export const healthController =
    new HealthController();