import { Prisma } from "@prisma/client";

import { BadRequestError } from "./BadRequestError";
import { ConflictError } from "./ConflictError";
import { NotFoundError } from "./NotFoundError";

export function handlePrismaError(error: unknown): never {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
        throw error;
    }

    switch (error.code) {
        case "P2002":
            throw new ConflictError(
                `Duplicate value for ${String(error.meta?.target)}.`
            );

        case "P2025":
            throw new NotFoundError("Resource not found.");

        case "P2003":
            throw new BadRequestError("Invalid relationship.");

        default:
            throw error;
    }
}