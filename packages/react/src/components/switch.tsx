import * as React from "react";
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from "react-aria-components";

export interface SwitchProps extends Omit<AriaSwitchProps, "className" | "children"> {
  children: React.ReactNode;
  className?: string;
}

export function Switch({ children, className, ...props }: SwitchProps) {
  return (
    <AriaSwitch {...props} className={["mf-switch", className].filter(Boolean).join(" ")}>
      <span className="mf-switch__track"><span className="mf-switch__thumb" /></span>
      <span className="mf-switch__label">{children}</span>
    </AriaSwitch>
  );
}
