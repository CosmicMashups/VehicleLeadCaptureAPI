import { handlePrismaError } from "../errors/prismaErrorHandler";

export async function executePrisma<T>(
    operation: () => Promise<T>
): Promise<T> {
    try {
        return await operation();
    } catch (error) {
        handlePrismaError(error);
    }
}