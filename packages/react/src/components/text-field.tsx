import * as React from "react";
import {
  TextField as AriaTextField,
  FieldError,
  Input,
  Label,
  Text,
  type TextFieldProps as AriaTextFieldProps,
} from "react-aria-components";

export type FieldSize = "sm" | "md" | "lg";

export interface TextFieldProps extends Omit<AriaTextFieldProps, "className" | "children" | "style" | "size"> {
  /** Always provide a visible label; placeholder text is not a label substitute. */
  label: string;
  description?: string;
  /**
   * Marks the field invalid and renders the message. Error semantics
   * (aria-invalid + aria-describedby) are wired by React Aria automatically.
   */
  errorMessage?: string;
  placeholder?: string;
  /** Decorative icon only. Keep actions and other focusable elements outside the field. */
  leadingIcon?: React.ReactNode;
  /** A short unit, such as "分钟", announced separately from the editable value. */
  suffix?: string;
  size?: FieldSize;
  /** Ref for the underlying <input>, for form-library integrations. */
  inputRef?: React.Ref<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
}

export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  leadingIcon,
  suffix,
  size = "md",
  inputRef,
  className,
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const isInvalid = Boolean(errorMessage) || props.isInvalid;
  const suffixId = React.useId();
  const unit = suffix?.trim();
  const input = <Input className="mf-input" placeholder={placeholder} ref={inputRef} />;
  return (
    <AriaTextField
      {...props}
      aria-describedby={unit ? [describedBy, suffixId].filter(Boolean).join(" ") : describedBy}
      isInvalid={isInvalid}
      className={["mf-field", "mf-field--text", size !== "md" && `mf-field--${size}`, className].filter(Boolean).join(" ")}
    >
      <Label className="mf-field__label">
        {label}
        {props.isRequired && (
          <span className="mf-field__required" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {leadingIcon || unit ? (
        <span className="mf-field__frame">
          {input}
          {leadingIcon ? <span className="mf-field__icon" aria-hidden="true">{leadingIcon}</span> : null}
          {unit && <span className="mf-field__suffix" id={suffixId}>{unit}</span>}
        </span>
      ) : input}
      {description && (
        <Text slot="description" className="mf-field__description">
          {description}
        </Text>
      )}
      {errorMessage ? (
        <FieldError className="mf-field__error">{errorMessage}</FieldError>
      ) : null}
    </AriaTextField>
  );
}
