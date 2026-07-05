import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";

import { env } from "../../config/env";
import { UnauthorizedError } from "../../errors/UnauthorizedError";
import { prisma } from "../../lib/prisma";
import { recordAuthAttempt } from "../../lib/metrics";
import { type PublicUser } from "../../types/auth";
import { type LoginDTO } from "./auth.schema";

export interface LoginResult {
    token: string;
    user: PublicUser;
}

export class AuthService {
    private toPublicUser(user: {
        id: string;
        email: string;
        role: UserRole;
    }): PublicUser {
        return {
            id: user.id,
            email: user.email,
            role: user.role,
        };
    }

    async login(data: LoginDTO): Promise<LoginResult> {
        const user = await prisma.user.findUnique({
            where: {
                email: data.email.toLowerCase(),
            },
        });

        const passwordMatches = user
            ? await bcrypt.compare(data.password, user.passwordHash)
            : false;

        if (!user || !passwordMatches) {
            recordAuthAttempt("failure");

            throw new UnauthorizedError("Invalid email or password.");
        }

        recordAuthAttempt("success");

        const token = jwt.sign(
            {
                email: user.email,
                role: user.role,
            },
            env.JWT_SECRET,
            {
                subject: user.id,
                expiresIn: env.JWT_EXPIRES_IN,
            }
        );

        return {
            token,
            user: this.toPublicUser(user),
        };
    }
}

export const authService = new AuthService();
