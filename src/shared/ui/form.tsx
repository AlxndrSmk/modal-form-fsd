"use client";

import type { ComponentProps } from "react";
import { FormProvider } from "react-hook-form";

function Form(props: ComponentProps<typeof FormProvider>) {
  return <FormProvider {...props} />;
}

export { Form };
