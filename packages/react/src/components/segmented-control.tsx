import { Radio, RadioGroup } from "react-aria-components";

export interface SegmentItem {
  /** Unique value within this control. */
  id: string;
  label: string;
  isDisabled?: boolean;
}

export type SegmentedControlProps = {
  items: readonly SegmentItem[];
  /** When controlled, supply an existing item id. */
  value?: string;
  /** Defaults to the first enabled item. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  name?: string;
  className?: string;
} & (
  | { "aria-label": string; "aria-labelledby"?: never }
  | { "aria-labelledby": string; "aria-label"?: never }
);

/** Choose one setting. Use Tabs for navigation between panels. */
export function SegmentedControl({
  items, value, defaultValue, className, ...props
}: SegmentedControlProps) {
  const initial = defaultValue ?? items.find(item => !item.isDisabled)?.id;
  return (
    <RadioGroup
      {...props}
      orientation="horizontal"
      value={value}
      defaultValue={value === undefined ? initial : undefined}
      className={["mf-segmented", className].filter(Boolean).join(" ")}
    >
      {items.map(item => (
        <Radio key={item.id} value={item.id} isDisabled={item.isDisabled} className="mf-segmented__item">
          {item.label}
        </Radio>
      ))}
    </RadioGroup>
  );
}
