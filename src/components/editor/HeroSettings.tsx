
"use client";

import type { HeroSettings as HeroSettingsType } from "@/types/theme";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface HeroSettingsProps {
  settings: HeroSettingsType;
  onUpdate: (updatedSettings: HeroSettingsType) => void;
}

export default function HeroSettings({
  settings,
  onUpdate,
}: HeroSettingsProps) {
  return (
    <div className="mt-7 flex flex-col space-y-4">

      {/* Hero Heading */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Hero Heading
        </label>

        <Input
          type="text"
          value={settings.heading}
          onChange={(e) =>
            onUpdate({
              ...settings,
              heading: e.target.value,
            })
          }
          placeholder="Enter hero heading"
        />
      </div>

      {/* Hero Subheading */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Hero Subheading
        </label>

        <Textarea
          value={settings.subheading}
          onChange={(e) =>
            onUpdate({
              ...settings,
              subheading: e.target.value,
            })
          }
          placeholder="Enter hero subheading"
          rows={3}
        />
      </div>

      {/* Background Image URL */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Background Image URL
        </label>

        <Input
          type="text"
          value={settings.backgroundImageUrl}
          onChange={(e) =>
            onUpdate({
              ...settings,
              backgroundImageUrl: e.target.value,
            })
          }
          placeholder="Enter background image URL"
        />
      </div>

      {/* Button Text */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Button Text
        </label>

        <Input
          type="text"
          value={settings.buttonText}
          onChange={(e) =>
            onUpdate({
              ...settings,
              buttonText: e.target.value,
            })
          }
          placeholder="Enter button text"
        />
      </div>

      {/* Button URL */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Button URL
        </label>

        <Input
          type="text"
          value={settings.buttonUrl}
          onChange={(e) =>
            onUpdate({
              ...settings,
              buttonUrl: e.target.value,
            })
          }
          placeholder="Enter button URL"
        />
      </div>

      {/* Enable Hero Section */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="hero-enabled"
          className="text-sm font-medium text-gray-700"
        >
          Enable Hero Section
        </label>

        <Switch
          id="hero-enabled"
          checked={settings.enabled}
          onCheckedChange={(checked) =>
            onUpdate({
              ...settings,
              enabled: checked,
            })
          }
        />
      </div>

    </div>
  );
}
