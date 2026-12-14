import * as React from "react";
import { Tabs as AriaTabs, TabList, Tab, TabPanel } from "react-aria-components";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps extends Pick<React.ComponentProps<typeof AriaTabs>, "aria-label" | "aria-labelledby"> {
  items: TabItem[];
  /** Controlled selected tab. */
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (key: string) => void;
  className?: string;
}

/**
 * Tabs with correct tablist/tab/tabpanel semantics. Arrow-key navigation,
 * Home/End and automatic selection are handled by React Aria.
 * Panels stay mounted (hidden) so in-panel state is preserved.
 */
export function Tabs({ items, selectedKey, defaultSelectedKey, onSelectionChange, className, ...ariaProps }: TabsProps) {
  return (
    <AriaTabs
      selectedKey={selectedKey}
      defaultSelectedKey={defaultSelectedKey}
      onSelectionChange={key => onSelectionChange?.(String(key))}
      className={["mf-tabs", className].filter(Boolean).join(" ")}
    >
      {/* Labelling lives on the tablist, matching the tablist/tab/tabpanel contract. */}
      <TabList className="mf-tabs__list" {...ariaProps}>
        {items.map(item => (
          <Tab key={item.id} id={item.id} className="mf-tabs__tab">
            <span className="mf-tabs__label">{item.label}</span>
          </Tab>
        ))}
      </TabList>
      {items.map(item => (
        <TabPanel key={item.id} id={item.id} className="mf-tabs__panel">
          {item.content}
        </TabPanel>
      ))}
    </AriaTabs>
  );
}
