"use client";

import * as React from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { cn } from "@/shared/lib/utils";

type ModalWindowApi = {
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

type ModalWindowRootProps = {
  children: React.ReactNode;
  defaultOpen?: boolean;
};

function ModalWindowRoot({
  children,
  defaultOpen = false,
}: ModalWindowRootProps) {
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

  return (
    <ModalWindowContext.Provider value={value}>
      <Dialog open={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    </ModalWindowContext.Provider>
  );
}

type ModalWindowTriggerProps = Omit<
  React.ComponentProps<typeof DialogTrigger>,
  "children"
> & {
  children: React.ReactNode | ((api: ModalWindowApi) => React.ReactNode);
};

function ModalWindowTrigger({
  children,
  className,
  ...props
}: ModalWindowTriggerProps) {
  const ctx = useModalWindowContext("ModalWindow.Trigger");

  if (typeof children === "function") {
    return (
      <>
        {children({
          open: ctx.open,
          close: ctx.close,
          toggle: ctx.toggle,
        })}
      </>
    );
  }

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
  const ctx = useModalWindowContext("ModalWindow.Body");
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

type ModalWindowTitleProps = React.ComponentProps<typeof DialogTitle>;

function ModalWindowTitle({ className, ...props }: ModalWindowTitleProps) {
  useModalWindowContext("ModalWindow.Title");
  return <DialogTitle className={className} {...props} />;
}

type ModalWindowHeaderProps = React.ComponentProps<typeof DialogHeader>;

function ModalWindowHeader({ className, ...props }: ModalWindowHeaderProps) {
  useModalWindowContext("ModalWindow.Header");
  return <DialogHeader className={className} {...props} />;
}

type ModalWindowCloseProps = React.ComponentProps<typeof DialogClose>;

function ModalWindowClose(props: ModalWindowCloseProps) {
  useModalWindowContext("ModalWindow.Close");
  return <DialogClose {...props} />;
}

const ModalWindow = Object.assign(ModalWindowRoot, {
  Trigger: ModalWindowTrigger,
  Body: ModalWindowBody,
  Title: ModalWindowTitle,
  Header: ModalWindowHeader,
  Close: ModalWindowClose,
});

export { ModalWindow };
export type { ModalWindowApi };
