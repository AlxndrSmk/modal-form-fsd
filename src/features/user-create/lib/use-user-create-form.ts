"use client";

import { useMemo } from "react";
import type { BaseSyntheticEvent } from "react";
import type { UseFormReturn } from "react-hook-form";

import { useForm, zodResolver } from "@/shared/lib/hook-form";

import { userCreateDefaultValues } from "../model/user-create-defaults";
import {
  userCreateSchema,
  type UserCreateFormValues,
} from "../model/user-create.schema";

type UseUserCreateFormOptions = {
  onSuccess?: () => void;
};

function submitUserCreate(data: UserCreateFormValues): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("[user-create]", data);
      resolve();
    }, 400);
  });
}

export function useUserCreateForm(options: UseUserCreateFormOptions = {}): {
  form: UseFormReturn<UserCreateFormValues>;
  onValidSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
} {
  const { onSuccess } = options;

  const form = useForm<UserCreateFormValues>({
    resolver: zodResolver(userCreateSchema),
    defaultValues: userCreateDefaultValues,
  });

  const onValidSubmit = useMemo(
    () =>
      form.handleSubmit(async (values) => {
        await submitUserCreate(values);
        form.reset(userCreateDefaultValues);
        onSuccess?.();
      }),
    [form, onSuccess],
  );

  return { form, onValidSubmit };
}
