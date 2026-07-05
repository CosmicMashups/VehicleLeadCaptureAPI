import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";

import { env } from "../config/env";
import { ForbiddenError } from "../errors/ForbiddenError";
import { UnauthorizedError } from "../errors/UnauthorizedError";

interface JwtPayload {
    sub: string;
    email: string;
    role: UserRole;
}

export function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authorization = req.header("authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return next(new UnauthorizedError("Authentication required."));
    }

    const token = authorization.slice("Bearer ".length);

    try {
        const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

        req.user = {
            id: payload.sub,
            email: payload.email,
            role: payload.role,
        };

        return next();
    } catch {
        return next(new UnauthorizedError("Invalid or expired token."));
    }
}

export function requireRoles(...roles: UserRole[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return next(new UnauthorizedError("Authentication required."));
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new ForbiddenError(
                    "You do not have permission to perform this action."
                )
            );
        }

        return next();
    };
}
