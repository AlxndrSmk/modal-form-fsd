"use client";

import { UserCreateProfileStepView, UserCreateRoleStepView } from "./steps";

import type { UserCreateFormViewProps } from "../lib/user-create-view";

export const UserCreateFormView = ({
  fields,
  isSubmitting,
  stepIndex,
  onNextStep,
  onBackStep,
}: UserCreateFormViewProps) => {
  const { name, email, role } = fields;

  if (stepIndex <= 0) {
    return (
      <UserCreateProfileStepView
        name={name}
        email={email}
        isSubmitting={isSubmitting}
        onNext={() => {
          void onNextStep();
        }}
      />
    );
  }

  return (
    <UserCreateRoleStepView
      role={role}
      isSubmitting={isSubmitting}
      onBack={onBackStep}
    />
  );
};
