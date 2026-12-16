"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export type EditorTab =
  | "General"
  | "Header"
  | "Hero Section"
  | "Featured Products"
  | "Footer";

interface EditorTabsProps {
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
}

const tabs: EditorTab[] = [
  "General",
  "Header",
  "Hero Section",
  "Featured Products",
  "Footer",
];







export default function EditorTabs({
  activeTab,
  onTabChange,
}: EditorTabsProps) {



  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => onTabChange(value as EditorTab)}
    >
      <TabsList className="flex h-auto flex-wrap gap-2 bg-transparent p-0">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="rounded-lg px-3 py-2 text-sm"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
