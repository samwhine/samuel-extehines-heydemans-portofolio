"use client";

import { Modal as GlisseModal, type ModalProps as GlisseModalProps } from "glisse";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

export interface GlassModalProps extends Omit<GlisseModalProps, "size"> {
  size?: "sm" | "md" | "lg";
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeButton?: boolean;
  action?: React.ReactNode;
}

export const GlassModal = Object.assign(
  function GlassModal({
    size = "md",
    title,
    description,
    children,
    footer,
    closeButton = true,
    action,
    open = false,
    onOpenChange = () => {},
    defaultOpen = false,
    dismissible = true,
    className,
    style,
    ...props
  }: GlassModalProps) {
    return (
      <GlisseModal
        open={open}
        onOpenChange={onOpenChange}
        defaultOpen={defaultOpen}
        title={title}
        footer={footer}
        closeButton={closeButton}
        action={action}
        dismissible={dismissible}
        size={size}
        className={className}
        style={style}
        {...props}
      >
        {description && (
          <div style={{ padding: "1rem 1.5rem 0", color: "var(--color-lg-foreground)", opacity: 0.7 }}>
            {description}
          </div>
        )}
        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem", flex: 1, overflow: "auto" }}>
          {children}
        </div>
      </GlisseModal>
    );
  },
  {
    displayName: "GlassModal",
  }
) as ForwardRefExoticComponent<GlassModalProps & RefAttributes<HTMLDialogElement>>;