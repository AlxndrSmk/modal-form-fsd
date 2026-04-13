"use client";

import * as React from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

export type ModalWindowApi = {
  open: boolean;
  close: () => void;
  toggle: () => void;
};

type ModalWindowContextValue = ModalWindowApi & {
  setOpen: (next: boolean) => void;
};

const ModalWindowContext = React.createContext<ModalWindowContextValue | null>(
  null,
);

function useModalWindowContext(component: string): ModalWindowContextValue {
  const ctx = React.useContext(ModalWindowContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <ModalWindow>`);
  }
  return ctx;
}

type ModalWindowTriggerProps = Omit<
  React.ComponentProps<typeof DialogTrigger>,
  "children"
> & {
  children?: React.ReactNode;
};

function ModalWindowTrigger({
  children,
  className,
  ...props
}: ModalWindowTriggerProps) {
  useModalWindowContext("ModalWindowTrigger");

  return (
    <DialogTrigger className={cn(className)} {...props}>
      {children}
    </DialogTrigger>
  );
}

type ModalWindowBodyProps = Omit<
  React.ComponentProps<typeof DialogContent>,
  "children"
> & {
  children: React.ReactNode | ((api: ModalWindowApi) => React.ReactNode);
};

function ModalWindowBody({
  className,
  children,
  ...props
}: ModalWindowBodyProps) {
  const ctx = useModalWindowContext("ModalWindowBody");
  const api: ModalWindowApi = {
    open: ctx.open,
    close: ctx.close,
    toggle: ctx.toggle,
  };
  return (
    <DialogContent className={className} {...props}>
      {typeof children === "function" ? children(api) : children}
    </DialogContent>
  );
}

export type ModalWindowProps = {
  title: string;
  trigger?: React.ReactElement;
  defaultOpen?: boolean;
  children: React.ReactNode | ((api: ModalWindowApi) => React.ReactNode);
} & Pick<React.ComponentProps<typeof DialogContent>, "className">;

export const ModalWindow = ({
  title,
  trigger,
  defaultOpen = false,
  children,
  className,
}: ModalWindowProps) => {
  const [open, setOpen] = React.useState(defaultOpen);

  const close = React.useCallback(() => {
    setOpen(false);
  }, []);

  const toggle = React.useCallback(() => {
    setOpen((v) => !v);
  }, []);

  const value = React.useMemo<ModalWindowContextValue>(
    () => ({
      open,
      setOpen,
      close,
      toggle,
    }),
    [open, close, toggle],
  );

  const openButton = trigger ?? <Button type="button">{title}</Button>;

  return (
    <ModalWindowContext.Provider value={value}>
      <Dialog open={open} onOpenChange={setOpen}>
        <ModalWindowTrigger render={openButton} />
        <ModalWindowBody className={className}>
          {(api) => (
            <>
              <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
              </DialogHeader>
              {typeof children === "function" ? children(api) : children}
            </>
          )}
        </ModalWindowBody>
      </Dialog>
    </ModalWindowContext.Provider>
  );
};
