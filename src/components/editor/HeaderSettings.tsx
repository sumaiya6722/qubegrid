
"use client";

import type { HeaderSettings as HeaderSettingsType } from "@/types/theme";

interface HeaderSettingsProps {
  settings: HeaderSettingsType;
  onUpdate: (updatedSettings: HeaderSettingsType) => void;
}

export default function HeaderSettings({
  settings,
  onUpdate,
}: HeaderSettingsProps) {
  return (
    <div className="space-y-5 pt-6">

      {/* Logo URL */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Logo URL
        </label>

        <input
          type="text"
          value={settings.logoUrl}
          onChange={(e) =>
            onUpdate({
              ...settings,
              logoUrl: e.target.value,
            })
          }
          placeholder="Enter your logo image URL"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900"
        />
      </div>

      {/* Navigation Menu */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Navigation Items
        </h3>

        {settings.navigationItems.map((item, index) => (
          <div key={index} className="mb-4 grid grid-cols-2 gap-3">

            {/* Navigation Label */}
            <input
              type="text"
              value={item.label}
              placeholder="Label"
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  navigationItems: settings.navigationItems.map(
                    (navItem, navIndex) =>
                      navIndex === index
                        ? { ...navItem, label: e.target.value }
                        : navItem
                  ),
                })
              }
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
            />

            {/* Navigation URL */}
            <input
              type="text"
              value={item.url}
              placeholder="URL"
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  navigationItems: settings.navigationItems.map(
                    (navItem, navIndex) =>
                      navIndex === index
                        ? { ...navItem, url: e.target.value }
                        : navItem
                  ),
                })
              }
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
            />

            {/* Remove Navigation Item */}
            <button
              type="button"
              className="col-span-2 text-left text-sm text-red-600 hover:text-red-800"
              onClick={() =>
                onUpdate({
                  ...settings,
                  navigationItems: settings.navigationItems.filter(
                    (_, navIndex) => navIndex !== index
                  ),
                })
              }
            >
              Remove
            </button>
          </div>
        ))}

        {/* Add Navigation Item */}
        <button
          type="button"
          onClick={() =>
            onUpdate({
              ...settings,
              navigationItems: [
                ...settings.navigationItems,
                { label: "New Link", url: "/" },
              ],
            })
          }
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
        >
          + Add Navigation Item
        </button>
      </div>

      {/* Announcement Bar Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Show Announcement Bar
        </label>

        <input
          type="checkbox"
          checked={settings.announceBarEnabled}
          onChange={(e) =>
            onUpdate({
              ...settings,
              announceBarEnabled: e.target.checked,
            })
          }
          className="h-4 w-4"
        />
      </div>

      {/* Announcement Text */}
      <div>
        <label className="mb-2 block font-semibold font-lg text-gray-900">
          Announcement Text
        </label>

        <input
          type="text"
          value={settings.announceBarText}
          onChange={(e) =>
            onUpdate({
              ...settings,
              announceBarText: e.target.value,
            })
          }
          placeholder="Enter announcement text"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-500 placeholder:text-gray-400"
        />
      </div>

    </div>
  );
}
