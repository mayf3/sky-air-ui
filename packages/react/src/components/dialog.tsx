import * as React from "react";
import { Modal, ModalOverlay, Dialog as AriaDialog, Heading, Button as AriaButton, type DialogProps as AriaDialogProps } from "react-aria-components";

export interface DialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  isDismissable?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Dialog({ isOpen, onOpenChange, title, description, children, footer, isDismissable = true, size = "md" }: DialogProps) {
  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      className="mf-dialog__overlay"
    >
      <Modal className={["mf-dialog", `mf-dialog--${size}`].join(" ")}>
        <AriaDialog className="mf-dialog__surface">
          <div className="mf-dialog__header">
            <Heading slot="title" className="mf-dialog__title">{title}</Heading>
            {description && <p className="mf-dialog__description">{description}</p>}
          </div>
          <div className="mf-dialog__body">{children}</div>
          {footer && <div className="mf-dialog__footer">{footer}</div>}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}
