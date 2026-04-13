"use client";

import { USER_ROLES, type UserRole } from "@/entities/user";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

import type { RoleFieldViewModel } from "../../lib/user-create-view";

export type UserCreateRoleStepViewProps = {
  role: RoleFieldViewModel;
  isSubmitting: boolean;
  onBack: () => void;
};

export const UserCreateRoleStepView = ({
  role,
  isSubmitting,
  onBack,
}: UserCreateRoleStepViewProps) => {
  return (
    <div className="grid w-full gap-5">
      <div className="relative pb-5">
        <div className="grid gap-2.5">
          <Label htmlFor="user-create-role">Role</Label>
          <Select
            disabled={isSubmitting}
            modal={false}
            value={role.value}
            onValueChange={(value) => {
              if (value != null) {
                role.onValueChange(value as UserRole);
              }
            }}
          >
            <SelectTrigger
              id="user-create-role"
              className="h-9 w-full"
              aria-invalid={role.error ? "true" : undefined}
              onBlur={role.onBlur}
            >
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {USER_ROLES.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {role.error ? (
          <p
            className="absolute inset-x-0 bottom-0 text-sm leading-tight text-destructive"
            role="alert"
          >
            {role.error}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-row-reverse">
        <Button
          className="w-full sm:flex-1"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating…" : "Create user"}
        </Button>
        <Button
          className="w-full sm:flex-1"
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={onBack}
        >
          Back
        </Button>
      </div>
    </div>
  );
};
