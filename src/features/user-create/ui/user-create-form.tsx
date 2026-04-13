"use client";

import { Form } from "@/shared/ui/form";

import { useUserCreateForm } from "../lib/use-user-create-form";
import { UserCreateFormView } from "./user-create-form-view";

export type UserCreateFormProps = {
  onSuccess?: () => void;
};

export function UserCreateForm({ onSuccess }: UserCreateFormProps = {}) {
  const { form, onValidSubmit } = useUserCreateForm({ onSuccess });

  return (
    <Form {...form}>
      <form onSubmit={onValidSubmit} noValidate>
        <UserCreateFormView
          register={form.register}
          errors={form.formState.errors}
          isSubmitting={form.formState.isSubmitting}
        />
      </form>
    </Form>
  );
}
