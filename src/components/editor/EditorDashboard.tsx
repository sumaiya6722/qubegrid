"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import EditorTabs, { type EditorTab } from "./EditorTabs";
import GeneralSettings from "./GeneralSettings";
import PreviewPanel from "../preview/PreviewPanel";
import HeaderSettings from "./HeaderSettings";

import { defaultTheme } from "@/data/defaultTheme";
import type { FeaturedProductsSettings as FeaturedProductsSettingsType, ThemeSettings, GeneralSettings as GeneralSettingsType, HeaderSettings as HeaderSettingsType, HeroSettings as HeroSettingsType, FooterSettings as FooterSettingsType } from "@/types/theme";
import HeroSettings from "./HeroSettings";
import FeaturedProductsSettings from "./FeaturedProductsSettings";
import FooterSettings from "./FooterSettings";






export default function EditorDashboard() {

  const handleSaveChanges = () => {
    localStorage.setItem('qubegrid-theme', JSON.stringify(theme));
  }

  // Main theme state
  const [theme, setTheme] = useState<ThemeSettings>(defaultTheme);

  // Active editor tab
  const [activeTab, setActiveTab] = useState<EditorTab>("General");

  // Preview mode
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  // Update General Settings
  const handleGeneralUpdate = (updatedSettings: GeneralSettingsType) => {
    setTheme((previousTheme) => ({
      ...previousTheme,
      general: updatedSettings,
    }));
  };

  const handleHeaderUpdate = (updatedSettings: HeaderSettingsType) => {
    setTheme((previousTheme) => ({
      ...previousTheme,
      header: updatedSettings,
    }))
  }

  const handleHeroUpdate = (updatedSettings: HeroSettingsType) => {
    setTheme((previousTheme) => ({ ...previousTheme, hero: updatedSettings }))
  }


  const handleFeaturedProductsUpdate = (updatedSettings: FeaturedProductsSettingsType) => {
    setTheme((previousTheme) => ({
      ...previousTheme,
      featuredProducts: updatedSettings
    }))
  }


  const handleFooterUpdate = (updatedSettings: FooterSettingsType) => {
    setTheme((previousTheme) => ({ ...previousTheme, footer: updatedSettings }))
  }


  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
        <h1 className="text-xl font-bold text-gray-900">
          QubeGrid
        </h1>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Theme Editor
          </span>

          <button onClick={handleSaveChanges} className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:cursor-pointer">
            Save Changes
          </button>
        </div>
      </header>

      {/* Dashboard */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[420px_1fr]">

        {/* Editor */}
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


 {/* settings details display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="mt-20"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "General" && (
                <GeneralSettings
                  settings={theme.general}
                  onUpdate={handleGeneralUpdate}
                />
              )}

              {activeTab === 'Header' && (
                <HeaderSettings
                  settings={theme.header}
                  onUpdate={handleHeaderUpdate}></HeaderSettings>
              )}


              {activeTab === "Hero Section" && (
                <HeroSettings settings={theme.hero} onUpdate={handleHeroUpdate}></HeroSettings>
              )}




              {activeTab === 'Featured Products' && (
                <FeaturedProductsSettings settings={theme.featuredProducts} onUpdate={handleFeaturedProductsUpdate}></FeaturedProductsSettings>
              )}


              {activeTab === 'Footer' && (
                <FooterSettings settings={theme.footer} onUpdate={handleFooterUpdate}></FooterSettings>
              )}


              {/* {activeTab !== ('General') && (
              <div className="py-6">
                <h3 className="font-semibold text-gray-800">
                  {activeTab} Settings
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  We`ll build this section next.
                </p>
              </div>
            )} */}
            </motion.div>
          </AnimatePresence>

        </section>

        {/* Preview */}
        <PreviewPanel
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
          theme={theme}
        />

      </div>
    </main>
  );
}
