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
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-900"
        />
      </div>

    </div>
  );
}
