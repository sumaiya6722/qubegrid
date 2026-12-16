'use client';

import type { FeaturedProductsSettings as FeaturedProductsSettingsType } from "@/types/theme";
import { products } from "@/data/products";

interface FeaturedProductsSettingsProps {
  settings: FeaturedProductsSettingsType,
  onUpdate: (updatedSettings: FeaturedProductsSettingsType) => void,
}




export default function FeaturedProductsSettings({ settings, onUpdate }: FeaturedProductsSettingsProps) {

  return (
    <div>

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
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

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
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
      </div>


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
          className="h-4 w-4 accent-gray-900"
        />
      </div>


      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-800">
          Select Featured Products
        </h3>

        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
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
  )
}