export type FontFamily = "Arial" | "Outfit" | "Lora" | "Manrope";


export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontFamily;
}



export interface NavigationItem {
  url: string;
  label: string;
}


export interface HeaderSettings {
  logoUrl: string;
  navigationItems : NavigationItem[];
  announceBarEnabled : boolean;
  announceBarText: string;
}


export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl : string;
  buttonText: string;
  buttonUrl: string;
}


export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productsToShow: number;
  selectedProductIds: string [];
}



//footer sections

export interface SocialLinks {
  url: string;
  platform:string;
}


export interface FooterSettings {
  description: string;
  socialLinks : SocialLinks[];
  copyrightText: string;
}



export interface ThemeSettings {
  header: HeaderSettings;
  hero: HeroSettings;
  general: GeneralSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
}