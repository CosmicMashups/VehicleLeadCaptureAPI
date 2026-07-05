import { UserRole } from "@prisma/client";

export interface AuthenticatedUser {
    id: string;
    email: string;
    role: UserRole;
}

export interface PublicUser {
    id: string;
    email: string;
    role: UserRole;
}
