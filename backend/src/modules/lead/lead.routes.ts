import { Router } from "express";

import { leadController } from "./lead.controller";
import { asyncHandler } from "../../middleware/asyncHandler";
import { requireAuth, requireRoles } from "../../middleware/auth.middleware";

const router = Router();

router.use(requireAuth);

router.get(
    "/",
    asyncHandler(leadController.listLeads.bind(leadController))
);

router.get(
    "/:id",
    asyncHandler(leadController.getLead.bind(leadController))
);

router.use(requireRoles("ADMIN", "MANAGER"));

router.post(
    "/",
    asyncHandler(leadController.createLead.bind(leadController))
);

router.patch(
    "/:id",
    asyncHandler(leadController.updateLead.bind(leadController))
);

router.patch(
    "/:id/status",
    asyncHandler(leadController.updateStatus.bind(leadController))
);

router.delete(
    "/:id",
    asyncHandler(leadController.deleteLead.bind(leadController))
);

export default router;