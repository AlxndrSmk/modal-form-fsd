import * as React from "react";

import { cn } from "@/shared/lib/utils";

function Form({ className, ...props }: React.ComponentProps<"form">) {
  return (
    <form className={cn("grid gap-4", className)} data-slot="form" {...props} />
  );
}

export { Form };
