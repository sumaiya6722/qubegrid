
"use client";

import type { HeroSettings as HeroSettingsType } from "@/types/theme";

interface HeroSettingsProps {
  settings: HeroSettingsType;
  onUpdate: (updatedSettings: HeroSettingsType) => void;
}

export default function HeroSettings({
  settings,
  onUpdate,
}: HeroSettingsProps) {
  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900";

  return (
    <div className="mt-7 flex flex-col space-y-4">

      {/* Hero Heading */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Hero Heading
        </label>

        <input
          type="text"
          value={settings.heading}
          onChange={(e) =>
            onUpdate({
              ...settings,
              heading: e.target.value,
            })
          }
          placeholder="Enter hero heading"
          className={inputClass}
        />
      </div>

      {/* Hero Subheading */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Hero Subheading
        </label>

        <textarea
          value={settings.subheading}
          onChange={(e) =>
            onUpdate({
              ...settings,
              subheading: e.target.value,
            })
          }
          placeholder="Enter hero subheading"
          rows={3}
          className={inputClass}
        />
      </div>

      {/* Background Image URL */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Background Image URL
        </label>

        <input
          type="text"
          value={settings.backgroundImageUrl}
          onChange={(e) =>
            onUpdate({
              ...settings,
              backgroundImageUrl: e.target.value,
            })
          }
          placeholder="Enter background image URL"
          className={inputClass}
        />
      </div>

      {/* Button Text */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Button Text
        </label>

        <input
          type="text"
          value={settings.buttonText}
          onChange={(e) =>
            onUpdate({
              ...settings,
              buttonText: e.target.value,
            })
          }
          placeholder="Enter button text"
          className={inputClass}
        />
      </div>

      {/* Button URL */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Button URL
        </label>

        <input
          type="text"
          value={settings.buttonUrl}
          onChange={(e) =>
            onUpdate({
              ...settings,
              buttonUrl: e.target.value,
            })
          }
          placeholder="Enter button URL"
          className={inputClass}
        />
      </div>

      {/* Enable Hero Section */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Enable Hero Section
        </label>

        <input
          type="checkbox"
          checked={settings.enabled}
          onChange={(e) =>
            onUpdate({
              ...settings,
              enabled: e.target.checked,
            })
          }
          className="h-4 w-4 accent-gray-900"
        />
      </div>
    </div>
  );
}
