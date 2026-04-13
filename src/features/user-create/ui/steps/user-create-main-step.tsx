"use client";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/lib/utils";

import type { UserCreateFormViewProps } from "../../lib/user-create-form-view.types";
import { USER_ROLES } from "../../model/user-create.schema";

const selectClassName = cn(
  "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none",
  "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
  "disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
);

export function UserCreateMainStep({
  register,
  errors,
  isSubmitting,
}: UserCreateFormViewProps) {
  return (
    <div className="grid max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor="user-create-name">Name</Label>
        <Input
          id="user-create-name"
          autoComplete="name"
          aria-invalid={errors.name ? "true" : undefined}
          {...register("name")}
        />
        {errors.name?.message ? (
          <p className="text-sm text-destructive" role="alert">
            {String(errors.name.message)}
          </p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="user-create-email">Email</Label>
        <Input
          id="user-create-email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? "true" : undefined}
          {...register("email")}
        />
        {errors.email?.message ? (
          <p className="text-sm text-destructive" role="alert">
            {String(errors.email.message)}
          </p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="user-create-role">Role</Label>
        <select
          id="user-create-role"
          className={selectClassName}
          aria-invalid={errors.role ? "true" : undefined}
          {...register("role")}
        >
          {USER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        {errors.role?.message ? (
          <p className="text-sm text-destructive" role="alert">
            {String(errors.role.message)}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating…" : "Create user"}
      </Button>
    </div>
  );
}
