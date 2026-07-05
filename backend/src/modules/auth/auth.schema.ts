import { z } from "zod";

export const loginSchema = z.object({
    email: z.email({
        error: "Invalid email address.",
    }),

    password: z.string().min(8, "Password must be at least 8 characters.").max(100),
});

export type LoginDTO = z.infer<typeof loginSchema>;
