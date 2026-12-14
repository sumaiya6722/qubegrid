"use client";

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

export default function EditorTabs({activeTab,onTabChange,}: EditorTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            activeTab === tab
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
