
import * as z from "zod";

export const signupSchema = z.object({
  name: z
    .string()
    .min(6, "Username must be at least 6 characters")
    .regex(/^(?=.*[A-Z])[a-zA-Z0-9]+$/, "Username must contain one uppercase letter and no special characters"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type SignupFormData = z.infer<typeof signupSchema>;
