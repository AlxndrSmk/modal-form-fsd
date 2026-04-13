import type { UserCreateFormValues } from "./user-create.schema";

export const userCreateDefaultValues: UserCreateFormValues = {
  name: "",
  email: "",
  role: "user",
};
