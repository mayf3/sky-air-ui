import * as React from "react";
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";

export type ButtonIntent = "primary" | "secondary" | "quiet" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<AriaButtonProps, "className"> {
  intent?: ButtonIntent;
  size?: ButtonSize;
  loading?: boolean;
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ intent = "primary", size = "md", loading = false, isDisabled, className, children, ...props }, ref) => (
    <AriaButton
      {...props}
      ref={ref}
      isDisabled={Boolean(isDisabled || loading)}
      className={["mf-button", `mf-button--${intent}`, `mf-button--${size}`, loading && "is-loading", className].filter(Boolean).join(" ")}
      data-loading={loading || undefined}
    >
      <span className="mf-button__content">{children}</span>
      {loading && <span className="mf-spinner" aria-hidden="true" />}
    </AriaButton>
  )
);
Button.displayName = "Button";
