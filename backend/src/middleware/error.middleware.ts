import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";

import { AppError } from "../errors/AppError";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) {
    // Zod validation
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: "Validation failed.",
            errors: err.flatten(),
        });
    }

    // Custom application errors
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }

    // Prisma known request errors
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {
            case "P2002":
                return res.status(409).json({
                    success: false,
                    message: "A record with the same unique value already exists.",
                });

            case "P2025":
                return res.status(404).json({
                    success: false,
                    message: "Resource not found.",
                });

            case "P2003":
                return res.status(409).json({
                    success: false,
                    message: "Operation violates a foreign key constraint.",
                });

            default:
                req.log.error(
                    {
                        code: err.code,
                        meta: err.meta,
                    },
                    "Prisma request error"
                );

                return res.status(500).json({
                    success: false,
                    message: "Database operation failed.",
                });
        }
    }

    // Prisma validation errors
    if (err instanceof Prisma.PrismaClientValidationError) {
        return res.status(400).json({
            success: false,
            message: "Invalid database request.",
        });
    }

    // Unexpected errors
    req.log.error(err, "Unhandled application error");

    return res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
}