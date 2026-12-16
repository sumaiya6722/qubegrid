
import type { ThemeSettings } from "@/types/theme";

export const defaultTheme: ThemeSettings = {
  general: {
    storeName: "Cartiva",
    primaryColor: "#713F48",
    secondaryColor: "#D9DDDA",
    font: "Arial",
  },

  header: {
    logoUrl: "",
    navigationItems: [
      { label: "Home", url: "/" },
      { label: "Shop", url: "/shop" },
      { label: "About", url: "/about" },
    ],
    announceBarEnabled: true,
    announceBarText: "Free shipping on orders over $80",
  },

  hero: {
    enabled: true,
    heading: "Discover Your Style",
    subheading: "Explore timeless pieces made for everyday living.",
    backgroundImageUrl: "",
    buttonText: "Shop Now",
    buttonUrl: "/shop",
  },

  featuredProducts: {
    enabled: true,
    heading: "Featured Products",
    productsToShow: 4,
    selectedProductIds: [],
  },

  footer: {
    description: "Thoughtfully selected pieces for your everyday life.",
    socialLinks: [
      {
        platform: "Instagram",
        url: "https://www.instagram.com/yourstore/",
      },
      {
        platform: "Facebook",
        url: "https://www.facebook.com/yourstore/",
      },
      {
        platform: "Pinterest",
        url: "https://www.pinterest.com/yourstore/",
      },
      {
        platform: "TikTok",
        url: "https://www.tiktok.com/@yourstore",
      },
    ],
    copyrightText: "© 2026 Cartiva. All rights reserved.",
  },
};
