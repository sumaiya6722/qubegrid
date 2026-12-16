"use client";

import type { ThemeSettings } from "@/types/theme";
import type { CSSProperties } from "react";
import { products } from "@/data/products";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaTiktok,
} from "react-icons/fa";



interface PreviewPanelProps {
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
  theme: ThemeSettings;
}





export default function PreviewPanel({
  previewMode,
  onPreviewModeChange,
  theme,
}: PreviewPanelProps) {


  const storefrontStyles = {
    "--primary": theme.general.primaryColor,
    "--secondary": theme.general.secondaryColor,
    fontFamily: theme.general.font,
    color: theme.general.primaryColor,
  } as CSSProperties;

  const selectedProducts = products
    .filter((product) =>
      theme.featuredProducts.selectedProductIds.includes(product.id)
    )
    .slice(0, theme.featuredProducts.productsToShow);


  return (
    <section className="flex min-h-150 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Preview toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900">
            Store Preview
          </h2>
          <p className="text-sm text-gray-500">
            See your changes in real time
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onPreviewModeChange("desktop")}
            className={`rounded-lg px-3 py-2 text-sm hover:cursor-pointer ${previewMode === "desktop"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600"
              }`}
          >
            Desktop
          </button>

          <button
            onClick={() => onPreviewModeChange("mobile")}
            className={`rounded-lg px-3 py-2 text-sm hover:cursor-pointer ${previewMode === "mobile"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600"
              }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Storefront container */}
      <div className="flex flex-1 items-center justify-center overflow-auto rounded-xl bg-gray-100 p-4">

        {/* Animated storefront */}
        <motion.div
          layout
          layoutRoot
          style={storefrontStyles}
          className="min-h-125 flex-none overflow-hidden rounded-xl bg-secondary shadow-sm"
          initial={false}
          animate={{
            width: previewMode === "mobile" ? "350px" : "100%",
            height: 'auto',
            opacity: 1,
          }}
          transition={{
            width: {
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            },
            height: {
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            },
            opacity: {
              duration: 0.3,
            },
          }}
        >
          {/* Store header */}
          <header className="border-b border-gray-200/50 p-5">
            <AnimatePresence initial={false}>
              {theme.header.announceBarEnabled && (
                <motion.div
                  key="announcement-bar"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className="py-2 rounded-sm mb-2 text-center text-sm text-white"
                    style={{ backgroundColor: "var(--primary)" }}
                  >
                    {theme.header.announceBarText}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Store Logo / Name */}
            <div className="flex items-center justify-between">
              {theme.header.logoUrl ? (
                <Image
                  src={theme.header.logoUrl}
                  alt={`${theme.general.storeName} logo`}
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain"

                />
              ) : (
                <h1 className="text-xl font-bold">
                  {theme.general.storeName}
                </h1>
              )}

              {/* Navigation */}
              <nav className="flex items-center gap-6">
                {theme.header.navigationItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.url}
                    className="text-sm font-medium"
                    style={{ color: "var(--primary)" }}
                    whileHover={{ y: -3, opacity: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
            </div>
          </header>

          {/* Hero Section */}

          <AnimatePresence initial={false}>
            {theme.hero.enabled ? (
              <motion.section
                layout
                key="hero-section"
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden"
              >
                <div
                  className="px-8 py-20 text-center"
                  style={{
                    backgroundColor: "var(--secondary)",
                    backgroundImage: theme.hero.backgroundImageUrl
                      ? `url(${theme.hero.backgroundImageUrl})`
                      : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <h2 className="text-4xl font-bold text-gray-900">
                    {theme.hero.heading}
                  </h2>

                  <p className="mt-4 text-gray-700">
                    {theme.hero.subheading}
                  </p>

                  <motion.a
                    href={theme.hero.buttonUrl}
                    className="mt-6 inline-block rounded-lg px-6 py-3 text-white"
                    style={{ backgroundColor: "var(--primary)" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {theme.hero.buttonText}
                  </motion.a>
                </div>
              </motion.section>
            ) : (
              <h3 className="px-8 py-20"></h3>
            )}
          </AnimatePresence>




          {/* Featured Products */}
          <AnimatePresence>
            {theme.featuredProducts.enabled && (
              <motion.section
                layout
                key="featured-products"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <section className="px-8 py-12">
                  {selectedProducts.length !== 0 ? <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
                    {theme.featuredProducts.heading}
                  </h2> : <h2 className="text-lg text-center">Featured Products will appear....</h2>}


                  <div className="grid grid-cols-2 gap-6">
                    {selectedProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        className="overflow-hidden rounded-lg border border-gray-200 bg-white"
                        whileHover={{
                          y: -6,
                          scale: 1.02,
                        }}
                        whileTap={{
                          scale: 0.98,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="h-40 w-full object-cover"
                        />

                        <div className="p-4">
                          <h3 className="font-medium text-gray-900">
                            {product.name}
                          </h3>

                          <p className="mt-2 text-sm text-gray-600">
                            ${product.price}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </motion.section>
            )}
          </AnimatePresence>




          {/* Footer */}
          <footer className="px-8 py-10 text-center" style={{ backgroundColor: "var(--primary)", color: "var(--secondary)" }}>
            <p className="mb-4">
              {theme.footer.description}
            </p>

            <div className="mt-6 flex items-center justify-center gap-6">
              {theme.footer.socialLinks.map((link, index) => {
                const platform = link.platform.toLowerCase();

                const Icon =
                  platform === "instagram"
                    ? FaInstagram
                    : platform === "facebook"
                      ? FaFacebook
                      : platform === "pinterest"
                        ? FaPinterest
                        : platform === "tiktok"
                          ? FaTiktok
                          : null;

                if (!Icon) return null;

                return (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className="text-xl"
                    style={{ color: "var(--secondary)" }}
                    whileHover={{ y: -4, scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={22} />
                  </motion.a>
                );
              })}
            </div>

            <p className="text-sm mt-3">
              {theme.footer.copyrightText}
            </p>
          </footer>
        </motion.div>
      </div>
    </section>
  );

}
