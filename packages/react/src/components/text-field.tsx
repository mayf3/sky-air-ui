import { TextField as AriaTextField, Label, Input, Text, FieldError, type TextFieldProps as AriaTextFieldProps } from "react-aria-components";

export interface TextFieldProps extends Omit<AriaTextFieldProps, "className" | "children"> {
  label: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
  className?: string;
}

export function TextField({ label, description, errorMessage, placeholder, className, ...props }: TextFieldProps) {
  return (
    <AriaTextField {...props} isInvalid={Boolean(errorMessage) || props.isInvalid} className={["mf-field", className].filter(Boolean).join(" ")}>
      <Label className="mf-field__label">{label}</Label>
      <Input className="mf-input" placeholder={placeholder} />
      {description && <Text slot="description" className="mf-field__description">{description}</Text>}
      {errorMessage && <FieldError className="mf-field__error">{errorMessage}</FieldError>}
    </AriaTextField>
  );
}
