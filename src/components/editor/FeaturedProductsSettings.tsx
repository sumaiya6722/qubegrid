"use client";

import type {
  FeaturedProductsSettings as FeaturedProductsSettingsType,
} from "@/types/theme";

import { products } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

interface FeaturedProductsSettingsProps {
  settings: FeaturedProductsSettingsType;
  onUpdate: (updatedSettings: FeaturedProductsSettingsType) => void;
}




export default function FeaturedProductsSettings({
  settings,
  onUpdate,
}: FeaturedProductsSettingsProps) {



  return (
    <div className="space-y-5 pt-6">

      {/* Section Heading */}
      <div>
        <label className="mb-2 block text-md font-medium text-gray-700">
          Section Heading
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
          placeholder="Enter section heading"
        />
      </div>

      {/* Number of Products */}
      <div className="mt-2">
        <label className="mb-2 block text-md font-medium text-gray-700">
          Number of Products
        </label>

        <Input
          type="number"
          className="text-gray-500"
          min={1}
          max={12}
          value={settings.productsToShow}
          onChange={(e) =>
            onUpdate({
              ...settings,
              productsToShow: Number(e.target.value),
            })
          }
        />
      </div>

      {/* Enable Featured Products */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="featured-enabled"
          className="text-md my-3 font-medium text-gray-700"
        >
          Enable Featured Products
        </label>

        <Switch
          id="featured-enabled"
          checked={settings.enabled}
          onCheckedChange={(checked) =>
            onUpdate({
              ...settings,
              enabled: checked,
            })
          }
        />
      </div>

      {/* Select Featured Products */}
      <div>
        <h3 className="mb-3 text-md font-semibold text-gray-800">
          Select Featured Products
        </h3>

        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3"
            >
              <Checkbox
                id={`product-${product.id}`}
                checked={settings.selectedProductIds.includes(product.id)}
                onCheckedChange={(checked) => {
                  const updatedProductIds = checked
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

              <label
                htmlFor={`product-${product.id}`}
                className="cursor-pointer"
              >
                <p className="text-sm font-medium text-gray-800">
                  {product.name}
                </p>

                <p className="text-sm text-gray-500">
                  ${product.price}
                </p>
              </label>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
