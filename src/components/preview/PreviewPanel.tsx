"use client";

import type { ThemeSettings } from "@/types/theme";
import type { CSSProperties } from "react";
import Image from "next/image";

interface PreviewPanelProps {
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
  theme: ThemeSettings;
}







export default function PreviewPanel({
  previewMode,
  onPreviewModeChange,
  theme,
}: PreviewPanelProps) {

  const storefrontStyles = {
    "--primary": theme.general.primaryColor,
    "--secondary": theme.general.secondaryColor,
    fontFamily:theme.general.font,
  } as CSSProperties;

  return (
    <section className="flex min-h-150 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      {/* Preview toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900">
            Store Preview
          </h2>
          <p className="text-sm text-gray-500">
            See your changes in real time
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onPreviewModeChange("desktop")}
            className={`rounded-lg px-3 py-2 text-sm ${previewMode === "desktop"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600"
              }`}
          >
            Desktop
          </button>

          <button
            onClick={() => onPreviewModeChange("mobile")}
            className={`rounded-lg px-3 py-2 text-sm ${previewMode === "mobile"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600"
              }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Storefront */}
      <div className="flex flex-1 items-center justify-center overflow-auto rounded-xl bg-gray-100 p-4">

        <div
          style={storefrontStyles}
          className={`min-h-112.5 overflow-hidden rounded-xl bg-(--secondary) shadow-sm transition-all ${previewMode === "mobile"
            ? "w-70"
            : "w-full"
            }`}
        >

          {/* Store header */}
          <header className="border-b border-gray-200/50 p-5">

            {theme.header.announceBarEnabled && (
              <div
                className="px-4 py-2 text-center text-sm rounded-md"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--secondary)",
                }}
              >
                {theme.header.announceBarText}
              </div>
            )}



            {theme.header.logoUrl ? (
              <Image
                src={theme.header.logoUrl}
                alt={`${theme.general.storeName} logo`}
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <h1
                className="text-xl font-bold"
                style={{
                  color: "var(--primary)",
                  fontFamily: theme.general.font,
                }}
              >
                {theme.general.storeName}
              </h1>
            )}
            <nav className="flex items-center gap-6">
              {theme.header.navigationItems.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  className="text-sm font-medium hover:opacity-70"
                  style={{ color: "var(--primary)" }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </header>


          {/* Hero placeholder */}
          <div className="flex min-h-87.5 flex-col items-center justify-center p-8 text-center">

            <h2
              className="text-3xl font-bold"
              style={{
                color: "var(--primary)",
                fontFamily: theme.general.font,
              }}
            >
              {theme.hero.heading}
            </h2>

            <p className="mt-3 max-w-md text-sm"
              style={{
                color: "var(--primary)",
                fontFamily: theme.general.font,
              }}
            >
              {theme.hero.subheading}
            </p>

            <button
              className="mt-6 rounded-lg px-6 py-3 text-sm font-medium"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--secondary)",
              }}
            >
              {theme.hero.buttonText}
            </button>

          </div>

          {/* Preview footer */}
          <footer
            className="p-5 text-center text-sm"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--secondary)",
            }}
          >
            {theme.general.storeName}
          </footer>

        </div>
      </div>
    </section>
  );
}
