"use client";

import type { ReactNode } from "react";
import type { FieldValues } from "react-hook-form";
import { FormProvider, type UseFormReturn } from "react-hook-form";

type FormProps<T extends FieldValues> = UseFormReturn<T> & {
  children?: ReactNode;
};

function Form<T extends FieldValues>({ children, ...methods }: FormProps<T>) {
  return <FormProvider {...methods}>{children}</FormProvider>;
}

export { Form };
