import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "Name too short").max(50),
  email: z.email(),
  password: z
    .string()
    .min(8)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      "Password must have 1 uppercase, 1 lowercase, 1 number, 1 special char"
    ),
  role: z.enum(["admin", "agent", "user"]),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});
