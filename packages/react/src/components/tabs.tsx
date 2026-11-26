import * as React from "react";
import { Tabs as AriaTabs, TabList, Tab, TabPanel } from "react-aria-components";

export interface TabItem { id: string; label: string; content: React.ReactNode; }
export interface TabsProps {
  items: TabItem[];
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (key: string) => void;
  className?: string;
}

export function Tabs({ items, selectedKey, defaultSelectedKey, onSelectionChange, className }: TabsProps) {
  return (
    <AriaTabs
      selectedKey={selectedKey}
      defaultSelectedKey={defaultSelectedKey}
      onSelectionChange={key => onSelectionChange?.(String(key))}
      className={["mf-tabs", className].filter(Boolean).join(" ")}
    >
      <TabList className="mf-tabs__list">
        {items.map(item => <Tab key={item.id} id={item.id} className="mf-tabs__tab">{item.label}</Tab>)}
      </TabList>
      {items.map(item => <TabPanel key={item.id} id={item.id} className="mf-tabs__panel">{item.content}</TabPanel>)}
    </AriaTabs>
  );
}
