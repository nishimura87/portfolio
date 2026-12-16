import type { Metadata } from "next";
import { Archivo, Zen_Kaku_Gothic_New } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { profile } from "@/content/profile";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "800"],
});

const jp = Zen_Kaku_Gothic_New({
  variable: "--font-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${profile.nameEn} | ${profile.role}`,
    template: `%s | ${profile.nameEn}`,
  },
  description: `${profile.tagline}${profile.intro}`,
  metadataBase: new URL("https://nishimura87.github.io/portfolio/"),
  openGraph: {
    title: `${profile.nameEn} | ${profile.role}`,
    description: profile.tagline,
    type: "website",
    locale: "ja_JP",
    // 共有したときに出る画像（public/og.png、1200×630）。metadataBase からの相対で解決される
    images: [{ url: "og.png", width: 1200, height: 630, alt: `${profile.nameEn}｜${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${archivo.variable} ${jp.variable} antialiased`}>
      <body className="min-h-svh flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
