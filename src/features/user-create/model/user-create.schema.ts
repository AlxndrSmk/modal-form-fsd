import { z } from "zod";

export const USER_ROLES = ["user", "admin", "moderator"] as const;

export const userCreateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  role: z.enum(USER_ROLES),
});

export type UserCreateFormValues = z.infer<typeof userCreateSchema>;
