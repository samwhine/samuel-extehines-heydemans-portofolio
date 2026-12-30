"use client";

import { Dialog as GlisseDialog, type DialogProps as GlisseDialogProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassDialogProps extends Omit<GlisseDialogProps, "size"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions: React.ReactNode;
  dismissible?: boolean;
  open?: boolean;
  onOpenChange: (open: boolean) => void;
  defaultOpen?: boolean;
}

export const GlassDialog = Object.assign(
  function GlassDialog({
    title,
    description,
    actions,
    dismissible = true,
    open = false,
    onOpenChange,
    defaultOpen = false,
    className,
    style,
    ...props
  }: GlassDialogProps) {
    return (
      <GlisseDialog
        open={open}
        onOpenChange={onOpenChange}
        defaultOpen={defaultOpen}
        title={title}
        description={description}
        actions={actions}
        dismissible={dismissible}
        className={className}
        style={style}
        {...props}
      />
    );
  },
  {
    displayName: "GlassDialog",
  }
) as ForwardRefExoticComponent<GlassDialogProps & RefAttributes<HTMLDialogElement>>;