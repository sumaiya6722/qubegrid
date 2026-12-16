
"use client";

import type {
  FooterSettings as FooterSettingsType,
} from "@/types/theme";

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

        <input
          type="text"
          value={settings.description}
          onChange={(e) =>
            onUpdate({
              ...settings,
              description: e.target.value,
            })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      {/* Copyright Text */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Copyright Text
        </label>

        <textarea
          value={settings.copyrightText}
          onChange={(e) =>
            onUpdate({
              ...settings,
              copyrightText: e.target.value,
            })
          }
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      {/* Social Media Links */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Social Media Links
        </h3>

        {settings.socialLinks.map((link, index) => (
          <div key={index} className="mb-4 space-y-3 rounded-lg border border-gray-200 p-3">

            <input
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
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <input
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
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />

            <button
              type="button"
              onClick={() =>
                onUpdate({
                  ...settings,
                  socialLinks: settings.socialLinks.filter(
                    (_, socialIndex) => socialIndex !== index
                  ),
                })
              }
              className=" text-sm text-red-700 hover:text-red-800"
            >
              Remove
            </button>

          </div>
        ))}
      </div>


      <button
        type="button"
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
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
      >
        + Add Social Link
      </button>

    </div>
  );
}
