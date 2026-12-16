
"use client";

import type {
  FooterSettings as FooterSettingsType,
} from "@/types/theme";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface FooterSettingsProps {
  settings: FooterSettingsType;
  onUpdate: (updatedSettings: FooterSettingsType) => void;
}

export default function FooterSettings({
  settings,
  onUpdate,
}: FooterSettingsProps) {
  return (
    <div className="space-y-5 pt-6">

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Description
        </label>

        <Input
          type="text"
          value={settings.description}
          onChange={(e) =>
            onUpdate({
              ...settings,
              description: e.target.value,
            })
          }
          placeholder="Enter footer description"
        />
      </div>

      {/* Copyright Text */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Copyright Text
        </label>

        <Textarea
          value={settings.copyrightText}
          onChange={(e) =>
            onUpdate({
              ...settings,
              copyrightText: e.target.value,
            })
          }
          placeholder="Enter copyright text"
          rows={3}
        />
      </div>

      {/* Social Media Links */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Social Media Links
        </h3>

        {settings.socialLinks.map((link, index) => (
          <div
            key={index}
            className="mb-4 space-y-3 rounded-lg border border-gray-200 p-3"
          >

            {/* Platform Name */}
            <Input
              type="text"
              value={link.platform}
              placeholder="Platform name"
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  socialLinks: settings.socialLinks.map(
                    (socialLink, socialIndex) =>
                      socialIndex === index
                        ? { ...socialLink, platform: e.target.value }
                        : socialLink
                  ),
                })
              }
            />

            {/* Social Media URL */}
            <Input
              type="text"
              value={link.url}
              placeholder="Social media URL"
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  socialLinks: settings.socialLinks.map(
                    (socialLink, socialIndex) =>
                      socialIndex === index
                        ? { ...socialLink, url: e.target.value }
                        : socialLink
                  ),
                })
              }
            />

            {/* Remove Social Link */}
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() =>
                onUpdate({
                  ...settings,
                  socialLinks: settings.socialLinks.filter(
                    (_, socialIndex) => socialIndex !== index
                  ),
                })
              }
            >
              Remove
            </Button>

          </div>
        ))}
      </div>

      {/* Add Social Link */}
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          onUpdate({
            ...settings,
            socialLinks: [
              ...settings.socialLinks,
              {
                platform: "Instagram",
                url: "https://www.instagram.com/",
              },
            ],
          })
        }
      >
        + Add Social Link
      </Button>

    </div>
  );
}
