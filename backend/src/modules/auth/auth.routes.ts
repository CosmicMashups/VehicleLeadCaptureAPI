import { Router } from "express";
import rateLimit from "express-rate-limit";

import { env } from "../../config/env";
import { asyncHandler } from "../../middleware/asyncHandler";
import { authController } from "./auth.controller";

const router = Router();

const loginLimiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit:
        env.NODE_ENV === "test"
            ? Number.MAX_SAFE_INTEGER
            : env.AUTH_RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});

router.post(
    "/login",
    loginLimiter,
    asyncHandler(authController.login)
);

export default router;
