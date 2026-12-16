import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Manrope, Outfit, Lora, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});


export const metadata: Metadata = {
  title: "QubeGrid",
  description: "Generates theme changing option for storefront",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-san", geist.variable)}
    >
      <body className={`min-h-full flex flex-col ${manrope.variable} ${outfit.variable} ${lora.variable}`}>{children}</body>
    </html>
  );
}
