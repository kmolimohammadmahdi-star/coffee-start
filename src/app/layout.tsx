import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/data";

const SITE_URL = "https://gandam-coffee.ir"; // در صورت داشتن دامنه، این مقدار را به‌روز کنید

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.shortNameFa} | ${site.nameFa} — ${site.slogan}`,
    template: `%s | ${site.nameFa}`,
  },
  description:
    "کافی‌شاپ گندم؛ جایی برای لحظه‌های خوب. کاتالوگ آنلاین منوی نوشیدنی‌های گرم و سرد، دمنوش‌های گیاهی و معرفی تجهیزات حرفه‌ای قهوه. فضایی بزرگ و دلنشین برای دورهمی و استراحت.",
  keywords: [
    "کافی شاپ گندم",
    "گندم",
    "GANDAM COFFEE SHOP",
    "کافه",
    "منو کافی شاپ",
    "اسپرسو",
    "دمنوش",
    "قهوه",
  ],
  authors: [{ name: site.nameFa }],
  icons: {
    icon: "/images/gandam-logo-192.png",
    apple: "/images/gandam-logo-192.png",
  },
  openGraph: {
    title: `${site.nameFa} (${site.nameEn})`,
    description: `${site.slogan} — منوی آنلاین نوشیدنی‌های گرم، سرد و دمنوش‌های گیاهی.`,
    url: SITE_URL,
    siteName: site.nameFa,
    type: "website",
    locale: "fa_IR",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1920,
        height: 2880,
        alt: "فنجان قهوه در کافی‌شاپ گندم",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.nameFa} — ${site.slogan}`,
    description: "کاتالوگ آنلاین کافی‌شاپ گندم: منوی نوشیدنی‌ها، تجهیزات و تماس.",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#13100c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
