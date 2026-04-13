import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { UserCreateFormValues } from "../model/user-create.schema";

export type UserCreateFormViewProps = {
  register: UseFormRegister<UserCreateFormValues>;
  errors: FieldErrors<UserCreateFormValues>;
  isSubmitting: boolean;
};
