import * as React from "react";
import { Select as AriaSelect, Label, Button as AriaButton, SelectValue, Popover, ListBox, ListBoxItem, type Key } from "react-aria-components";

export interface SelectOption { id: string; name: string; }
export interface SelectFieldProps {
  label: string;
  items: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  className?: string;
  isDisabled?: boolean;
}

export function SelectField({ label, items, value, defaultValue, placeholder = "请选择…", onChange, className, isDisabled }: SelectFieldProps) {
  const controlled = value !== undefined;
  return (
    <AriaSelect
      selectedKey={controlled ? value : undefined}
      defaultSelectedKey={defaultValue}
      onSelectionChange={(key: Key | null) => { if (key !== null) onChange?.(String(key)); }}
      isDisabled={isDisabled}
      className={["mf-field", "mf-select", className].filter(Boolean).join(" ")}
    >
      <Label className="mf-field__label">{label}</Label>
      <AriaButton className="mf-select__trigger">
        <SelectValue className="mf-select__value">{({ selectedText }) => selectedText || placeholder}</SelectValue>
        <span className="mf-select__chevron" aria-hidden="true">⌄</span>
      </AriaButton>
      <Popover className="mf-select__popover">
        <ListBox className="mf-select__list">
          {items.map(item => <ListBoxItem key={item.id} id={item.id} textValue={item.name} className="mf-select__option">{item.name}</ListBoxItem>)}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
