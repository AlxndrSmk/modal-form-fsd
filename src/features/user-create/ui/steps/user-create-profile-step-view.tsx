"use client";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

import type { TextFieldViewModel } from "../../lib/user-create-view";

export type UserCreateProfileStepViewProps = {
  name: TextFieldViewModel;
  email: TextFieldViewModel;
  isSubmitting: boolean;
  onNext: () => void;
};

export const UserCreateProfileStepView = ({
  name,
  email,
  isSubmitting,
  onNext,
}: UserCreateProfileStepViewProps) => {
  return (
    <div className="grid w-full gap-5">
      <div className="relative pb-5">
        <div className="grid gap-2.5">
          <Label htmlFor="user-create-name">Name</Label>
          <Input
            id="user-create-name"
            autoComplete="name"
            aria-invalid={name.error ? "true" : undefined}
            value={name.value}
            onChange={(e) => {
              name.onValueChange(e.target.value);
            }}
            onBlur={name.onBlur}
          />
        </div>
        {name.error ? (
          <p
            className="absolute inset-x-0 bottom-0 text-sm leading-tight text-destructive"
            role="alert"
          >
            {name.error}
          </p>
        ) : null}
      </div>
      <div className="relative pb-5">
        <div className="grid gap-2.5">
          <Label htmlFor="user-create-email">Email</Label>
          <Input
            id="user-create-email"
            type="email"
            autoComplete="email"
            aria-invalid={email.error ? "true" : undefined}
            value={email.value}
            onChange={(e) => {
              email.onValueChange(e.target.value);
            }}
            onBlur={email.onBlur}
          />
        </div>
        {email.error ? (
          <p
            className="absolute inset-x-0 bottom-0 text-sm leading-tight text-destructive"
            role="alert"
          >
            {email.error}
          </p>
        ) : null}
      </div>
      <Button
        className="w-full"
        type="button"
        disabled={isSubmitting}
        onClick={onNext}
      >
        Continue
      </Button>
    </div>
  );
};
