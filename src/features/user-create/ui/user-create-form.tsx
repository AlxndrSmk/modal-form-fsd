"use client";

import { FormProvider } from "react-hook-form";

import { mapUserCreateViewFromRhf } from "../lib/user-create-view";
import { useUserCreateForm } from "../lib/use-user-create-form";
import { UserCreateFormView } from "./user-create-form-view";

export type UserCreateFormProps = {
  onSuccess?: () => void;
};

export const UserCreateForm = ({ onSuccess }: UserCreateFormProps = {}) => {
  const { form, onValidSubmit, stepIndex, onNextStep, onBackStep } =
    useUserCreateForm({ onSuccess });
  const viewProps = mapUserCreateViewFromRhf(form);

  return (
    <FormProvider {...form}>
      <form
        className="w-full"
        noValidate
        onSubmit={(e) => {
          if (stepIndex === 0) {
            e.preventDefault();
            void onNextStep();
            return;
          }
          void onValidSubmit(e);
        }}
      >
        <UserCreateFormView
          {...viewProps}
          stepIndex={stepIndex}
          onNextStep={onNextStep}
          onBackStep={onBackStep}
        />
      </form>
    </FormProvider>
  );
};
