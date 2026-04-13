import { USER_ROLES } from "@/entities/user";
import { z } from "zod";

export const USER_CREATE_STEP_COUNT = 2 as const;

export const userCreateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  role: z.enum(USER_ROLES),
});

export type UserCreateFormValues = z.infer<typeof userCreateSchema>;

export const userCreateDefaultValues: UserCreateFormValues = {
  name: "",
  email: "",
  role: "user",
};
