"use client";

import type { UserCreateFormViewProps } from "../lib/user-create-form-view.types";
import { UserCreateMainStep } from "./steps/user-create-main-step";

export function UserCreateFormView(props: UserCreateFormViewProps) {
  return <UserCreateMainStep {...props} />;
}
