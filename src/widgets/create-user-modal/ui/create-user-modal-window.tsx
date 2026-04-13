"use client";

import { UserCreateForm } from "@/features/user-create";
import { ModalWindow } from "@/shared/ui/modal-window";

export type CreateUserModalWindowProps = Record<string, never>;

export const CreateUserModalWindow = ({}: CreateUserModalWindowProps) => {
  return (
    <ModalWindow title="Create user">
      {(api) => <UserCreateForm onSuccess={api.close} />}
    </ModalWindow>
  );
};
