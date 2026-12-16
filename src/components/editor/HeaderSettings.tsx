"use client";

import type { HeaderSettings as HeaderSettingsType } from "@/types/theme";
import { Button } from "@/components/ui/button";

interface HeaderSettingsProps {
  settings: HeaderSettingsType;
  onUpdate: (updatedSettings: HeaderSettingsType) => void;
}

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-gray-900";







  
export default function HeaderSettings({
  settings,
  onUpdate,
}: HeaderSettingsProps) {
  return (
    <div className="space-y-5 pt-6">

      {/* Logo URL */}
      <div>
        <label className="my-2 block text-md font-semibold text-gray-700">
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
          className={inputClass}
        />
      </div>

      {/* Navigation Menu */}
      <div>
        <h3 className="mb-3 text-md font-semibold text-gray-800">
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
              className={inputClass}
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
              className={inputClass}
            />

            {/* Remove Navigation Item */}
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="col-span-2 w-fit"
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
            </Button>
          </div>
        ))}

        {/* Add Navigation Item */}
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            onUpdate({
              ...settings,
              navigationItems: [
                ...settings.navigationItems,
                { label: "New Link", url: "/" },
              ],
            })
          }
        >
          + Add Navigation Item
        </Button>
      </div>

      {/* Announcement Bar Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-md my-3 font-medium text-gray-700">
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
          className="h-4 w-4 accent-gray-900"
        />
      </div>

      {/* Announcement Text */}
      <div>
        <label className="mb-2 block text-md font-medium text-gray-900">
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
          className={inputClass}
        />
      </div>

    </div>
  );
}
