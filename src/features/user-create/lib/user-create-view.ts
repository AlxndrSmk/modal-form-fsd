import type { UseFormReturn } from "react-hook-form";

import type { UserRole } from "@/entities/user";

import type { UserCreateFormValues } from "../model/user-create.schema";

export type FieldError = string | undefined;

export type TextFieldViewModel = {
  value: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error?: FieldError;
};

export type RoleFieldViewModel = {
  value: UserRole;
  onValueChange: (value: UserRole) => void;
  onBlur: () => void;
  error?: FieldError;
};

export type UserCreateFormFieldsViewProps = {
  fields: {
    name: TextFieldViewModel;
    email: TextFieldViewModel;
    role: RoleFieldViewModel;
  };
  isSubmitting: boolean;
};

export type UserCreateFormViewProps = UserCreateFormFieldsViewProps & {
  stepIndex: number;
  onNextStep: () => void | Promise<void>;
  onBackStep: () => void;
};

function fieldMessage(
  errors: UseFormReturn<UserCreateFormValues>["formState"]["errors"],
  key: keyof UserCreateFormValues,
): string | undefined {
  const message = errors[key]?.message;
  return message != null ? String(message) : undefined;
}

export const mapUserCreateViewFromRhf = (
  form: UseFormReturn<UserCreateFormValues>,
): UserCreateFormFieldsViewProps => {
  const {
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = form;

  return {
    fields: {
      name: {
        value: watch("name"),
        onValueChange: (value) => {
          setValue("name", value, { shouldValidate: true, shouldDirty: true });
        },
        onBlur: () => {
          void trigger("name");
        },
        error: fieldMessage(errors, "name"),
      },
      email: {
        value: watch("email"),
        onValueChange: (value) => {
          setValue("email", value, { shouldValidate: true, shouldDirty: true });
        },
        onBlur: () => {
          void trigger("email");
        },
        error: fieldMessage(errors, "email"),
      },
      role: {
        value: watch("role"),
        onValueChange: (value) => {
          setValue("role", value, { shouldValidate: true, shouldDirty: true });
        },
        onBlur: () => {
          void trigger("role");
        },
        error: fieldMessage(errors, "role"),
      },
    },
    isSubmitting,
  };
};
