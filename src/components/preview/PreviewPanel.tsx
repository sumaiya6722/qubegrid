
"use client";

interface PreviewPanelProps {
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
}

export default function PreviewPanel({
  previewMode,
  onPreviewModeChange,
}: PreviewPanelProps) {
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
            className={`rounded-lg px-3 py-2 text-sm ${
              previewMode === "desktop"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Desktop
          </button>

          <button
            onClick={() => onPreviewModeChange("mobile")}
            className={`rounded-lg px-3 py-2 text-sm ${
              previewMode === "mobile"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Storefront placeholder */}
      <div className="flex flex-1 items-center justify-center rounded-xl bg-gray-100 p-6">
        <div
          className={`flex min-h-112 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all ${
            previewMode === "mobile"
              ? "w-70"
              : "w-full"
          }`}
        >
          <p className="text-sm text-gray-400">
            YOUR STOREFRONT
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            Your Store Name
          </h1>

          <p className="mt-2 text-gray-500">
            Your live preview will appear here.
          </p>
        </div>
      </div>
    </section>
  );
}
