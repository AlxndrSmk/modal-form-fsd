"use client";

import type { BaseSyntheticEvent } from "react";
import { useCallback, useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  USER_CREATE_STEP_COUNT,
  userCreateDefaultValues,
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

export const useUserCreateForm = (
  options: UseUserCreateFormOptions = {},
): {
  form: UseFormReturn<UserCreateFormValues>;
  onValidSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
  stepIndex: number;
  onNextStep: () => Promise<void>;
  onBackStep: () => void;
} => {
  const { onSuccess } = options;
  const [stepIndex, setStepIndex] = useState(0);

  const form = useForm<UserCreateFormValues>({
    resolver: zodResolver(userCreateSchema),
    defaultValues: userCreateDefaultValues,
  });

  const onValidSubmit = form.handleSubmit(async (values) => {
    await submitUserCreate(values);
    form.reset(userCreateDefaultValues);
    setStepIndex(0);
    onSuccess?.();
  });

  const onNextStep = useCallback(async () => {
    if (stepIndex >= USER_CREATE_STEP_COUNT - 1) {
      return;
    }
    const profileOk = await form.trigger(["name", "email"], {
      shouldFocus: true,
    });
    if (profileOk) {
      setStepIndex(1);
    }
  }, [form, stepIndex]);

  const onBackStep = useCallback(() => {
    setStepIndex(0);
  }, []);

  return { form, onValidSubmit, stepIndex, onNextStep, onBackStep };
};
