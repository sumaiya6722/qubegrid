
"use client";

import { useState } from "react";
import EditorTabs, { EditorTab } from "./EditorTabs";
import PreviewPanel from "../preview/PreviewPanel";

export default function EditorDashboard() {

  const [activeTab, setActiveTab] = useState<EditorTab>("General");

  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Top Navbar */}
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
           QubeGrid
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Theme Editor
          </span>

          <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white">
            Save Changes
          </button>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[420px_1fr]">

        {/* Left Editor Panel */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

          <h2 className="mb-2 text-lg font-semibold text-gray-900">
            Customize Your Store
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            Personalize your storefront appearance.
          </p>

          <EditorTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          <div className="py-6">
            <h3 className="font-semibold text-gray-800">
              {activeTab} Settings
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Customization options will appear here.
            </p>
          </div>

        </section>

        {/* Right Preview Panel */}
        <PreviewPanel
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
        />

      </div>
    </main>
  );
}
