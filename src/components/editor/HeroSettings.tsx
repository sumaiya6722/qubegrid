
"use client";

import type { HeroSettings as HeroSettingsType } from "@/types/theme";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { Button } from "../ui/button";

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
        <label className="mb-2 block text-md font-medium text-gray-700">
          Hero Heading
        </label>

        <Input
          type="text"
          value={settings.heading}
          className="text-gray-500"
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
        <label className="mb-3 mt-3 block text-md font-medium text-gray-700">
          Hero Subheading
        </label>

        <Textarea
          value={settings.subheading}
          className="text-gray-500"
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
        <label className="mb-3 mt-3 block text-md font-medium text-gray-700">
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

        <div className="mt-2">
      
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                const imageUrl = URL.createObjectURL(file);

                onUpdate({
                  ...settings,
                  backgroundImageUrl: imageUrl,
                });
              }
            }}
          />
        </div>

        {settings.backgroundImageUrl && (
          <div className="mt-3">
            <p className="mb-2 text-sm font-medium">Image Preview</p>

            <Image
              src={settings.backgroundImageUrl}
              alt="Hero background preview"
              width={800}
              height={400}
              unoptimized
              className="h-40 w-full rounded-lg border object-cover"
            />
          </div>
        )}

        {settings.backgroundImageUrl && (
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="mt-2"
            onClick={() =>
              onUpdate({
                ...settings,
                backgroundImageUrl: "",
              })
            }
          >
            Remove Image
          </Button>
        )}
      </div>

      {/* Button Text */}
      <div>
        <label className="mb-3 mt-3 block text-md font-medium text-gray-700">
          Button Text
        </label>

        <Input
          type="text"
          value={settings.buttonText}
          className="text-gray-500"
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
        <label className="mb-2 mt-3 block text-md font-medium text-gray-700">
          Button URL
        </label>

        <Input
          type="text"
          value={settings.buttonUrl}
          className="text-gray-500"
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
          className="text-sm my-3 font-medium text-gray-700"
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
