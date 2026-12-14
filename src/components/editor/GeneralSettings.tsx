
"use client";

import type { GeneralSettings as GeneralSettingsType } from "@/types/theme";

interface GeneralSettingsProps {
  settings: GeneralSettingsType;
  onUpdate: (updatedSettings: GeneralSettingsType) => void;
}

export default function GeneralSettings({
  settings,
  onUpdate,
}: GeneralSettingsProps) {

  return (
    <div className="space-y-5 pt-6">

      {/* Store Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Store Name
        </label>

        <input
          type="text"
          value={settings.storeName}
          onChange={(e) =>
            onUpdate({
              ...settings,
              storeName: e.target.value,
            })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-900"
          placeholder="Enter your store name"
        />
      </div>

      {/* Primary Color */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Primary Color
        </label>

        <div className="flex items-center gap-3">
          <input
            type="color"
            value={settings.primaryColor}
            onChange={(e) =>
              onUpdate({
                ...settings,
                primaryColor: e.target.value,
              })
            }
            className="h-10 w-14 cursor-pointer"
          />

          <span className="text-sm text-gray-600">
            {settings.primaryColor}
          </span>
        </div>
      </div>

      {/* Secondary Color */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Secondary Color
        </label>

        <div className="flex items-center gap-3">
          <input
            type="color"
            value={settings.secondaryColor}
            onChange={(e) =>
              onUpdate({
                ...settings,
                secondaryColor: e.target.value,
              })
            }
            className="h-10 w-14 cursor-pointer"
          />

          <span className="text-sm text-gray-600">
            {settings.secondaryColor}
          </span>
        </div>
      </div>

      {/* Font Selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Font Family
        </label>

        <select
          value={settings.font}
          onChange={(e) =>
            onUpdate({
              ...settings,
              font: e.target.value as GeneralSettingsType["font"],
            })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-900"
        >
          <option value="Arial">Arial</option>
          <option value="Georgia">Georgia</option>
          <option value="Inter">Inter</option>
          <option value="Roboto">Roboto</option>
        </select>
      </div>

    </div>
  );
}
