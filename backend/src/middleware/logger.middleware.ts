import pinoHttp from "pino-http";
import { logger } from "../config/logger";
import { randomUUID } from "node:crypto";
import { type Request } from "express";

export const httpLogger = pinoHttp({
  logger,
  genReqId: (req, res) => {
    return (
      req.header("x-request-id") ||
      randomUUID()
    );
  },
  customProps: (req) => ({
    requestId: (req as Request & { id?: string }).id,
  }),
});