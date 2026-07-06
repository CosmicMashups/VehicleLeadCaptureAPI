import { type NextFunction, type Request, type Response } from "express";

export function requestIdMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const requestId = (req as Request & { id?: string }).id;

    if (requestId) {
        res.setHeader("X-Request-ID", requestId);
    }

    next();
}
