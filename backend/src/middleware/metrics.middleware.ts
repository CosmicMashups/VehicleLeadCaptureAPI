import { type NextFunction, type Request, type Response } from "express";

import { recordHttpRequest } from "../lib/metrics";

export function metricsMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const start = process.hrtime.bigint();

    res.on("finish", () => {
        const route = req.route?.path
            ? `${req.baseUrl}${req.route.path}`
            : req.path;

        const durationSeconds = Number(
            process.hrtime.bigint() - start
        ) / 1_000_000_000;

        recordHttpRequest(
            req.method,
            route,
            res.statusCode,
            durationSeconds
        );
    });

    next();
}
