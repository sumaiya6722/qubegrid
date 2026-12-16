
"use client";

import type {
  FeaturedProductsSettings as FeaturedProductsSettingsType,
} from "@/types/theme";
import { products } from "@/data/products";

interface FeaturedProductsSettingsProps {
  settings: FeaturedProductsSettingsType;
  onUpdate: (updatedSettings: FeaturedProductsSettingsType) => void;
}

export default function FeaturedProductsSettings({
  settings,
  onUpdate,
}: FeaturedProductsSettingsProps) {
  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900";

  return (
    <div className="space-y-5 pt-6">

      {/* Section Heading */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Section Heading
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
          placeholder="Enter section heading"
          className={inputClass}
        />
      </div>

      {/* Number of Products */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Number of Products
        </label>

        <input
          type="number"
          min={1}
          max={12}
          value={settings.productsToShow}
          onChange={(e) =>
            onUpdate({
              ...settings,
              productsToShow: Number(e.target.value),
            })
          }
          className={inputClass}
        />
      </div>

      {/* Enable Featured Products */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Enable Featured Products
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
          className="h-4 w-4 accent-blue-600"
        />
      </div>

      {/* Select Featured Products */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Select Featured Products
        </h3>

        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3"
            >
              <input
                type="checkbox"
                checked={settings.selectedProductIds.includes(product.id)}
                onChange={(e) => {
                  const updatedProductIds = e.target.checked
                    ? [...settings.selectedProductIds, product.id]
                    : settings.selectedProductIds.filter(
                        (id) => id !== product.id
                      );

                  onUpdate({
                    ...settings,
                    selectedProductIds: updatedProductIds,
                  });
                }}
                className="h-4 w-4 accent-blue-600"
              />

              <div>
                <p className="text-sm font-medium text-gray-800">
                  {product.name}
                </p>

                <p className="text-sm text-gray-500">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
