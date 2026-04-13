"use client";

import { useForm, zodResolver } from "@/shared/lib/hook-form";
import { userCreateSchema } from "../model/user-create.schema";

export function useUserCreateForm() {
  return useForm({
    resolver: zodResolver(userCreateSchema),
    defaultValues: {},
  });
}
