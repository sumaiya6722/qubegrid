"use client";

import type { GeneralSettings as GeneralSettingsType } from "@/types/theme";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
        <label className="my-2 block text-md font-medium text-gray-700">
          Store Name
        </label>

        <Input
          type="text"
          value={settings.storeName}
          onChange={(e) =>
            onUpdate({
              ...settings,
              storeName: e.target.value,
            })
          }
          placeholder="Enter your store name"
        />
      </div>

      {/* Primary Color */}
      <div>
        <label className="mt-2 block text-md font-medium text-gray-700">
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
            className="h-10 w-14 text-gray-500 cursor-pointer"
          />

          <span className="text-sm text-gray-600">
            {settings.primaryColor}
          </span>
        </div>
      </div>

      {/* Secondary Color */}
      <div>
        <label className="mt-2 block text-md font-medium text-gray-700">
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
        <label className="mb-2 block text-md font-medium text-gray-700">
          Font Family
        </label>

        <Select
          value={settings.font}
          onValueChange={(value) =>
            onUpdate({
              ...settings,
              font: value as GeneralSettingsType["font"],
            })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a font" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="Arial">Arial</SelectItem>
            <SelectItem value="Outfit">Outfit</SelectItem>
            <SelectItem value="Lora">Lora</SelectItem>
            <SelectItem value="Manrope">Manrope</SelectItem>
          </SelectContent>
        </Select>
      </div>

    </div>
  );
}
