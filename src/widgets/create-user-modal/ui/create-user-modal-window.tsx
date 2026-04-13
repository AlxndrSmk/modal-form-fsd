"use client";

import { UserCreateForm } from "@/features/user-create";
import { Button } from "@/shared/ui/button";
import { ModalWindow } from "@/shared/ui/modal-window";

export function CreateUserModalWindow() {
  return (
    <ModalWindow>
      <ModalWindow.Trigger>
        <Button type="button">Create user</Button>
      </ModalWindow.Trigger>
      <ModalWindow.Body>
        {(api) => (
          <>
            <ModalWindow.Header>
              <ModalWindow.Title>Create user</ModalWindow.Title>
            </ModalWindow.Header>
            <UserCreateForm onSuccess={api.close} />
          </>
        )}
      </ModalWindow.Body>
    </ModalWindow>
  );
}
