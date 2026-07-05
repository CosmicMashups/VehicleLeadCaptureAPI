import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes";
import leadRoutes from "../modules/lead/lead.routes";
import healthRoutes from "../modules/health/health.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/health", healthRoutes);

router.use("/leads", leadRoutes);

export default router;