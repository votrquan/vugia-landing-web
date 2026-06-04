import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { OnlineSupport } from "@/components/online-support";
import { siteConfig } from "@/lib/site-config";
import { brandAssets } from "@/lib/images";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Đặt xe & Thuê xe`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Vũ Gia Taxi",
    "vugiataxi",
    "đặt xe Đà Nẵng Tam Kỳ",
    "thuê xe máy",
    "bao xe VinFast",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    locale: "vi_VN",
    type: "website",
    images: [{ url: brandAssets.logoJpeg, width: 512, height: 512, alt: siteConfig.name }],
  },
  icons: {
    icon: [{ url: brandAssets.favicon }],
    apple: [{ url: brandAssets.logo, type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
        <OnlineSupport />
      </body>
    </html>
  );
}
