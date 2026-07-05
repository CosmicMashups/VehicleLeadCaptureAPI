import { type Request, type Response } from "express";

import { success } from "../../lib/apiResponse";
import { asyncHandler } from "../../lib/asyncHandler";
import { loginSchema } from "./auth.schema";
import { authService } from "./auth.service";

export const authController = {
    login: asyncHandler(async (req: Request, res: Response) => {
        const body = loginSchema.parse(req.body);

        const result = await authService.login(body);

        return success(res, result);
    }),
};
