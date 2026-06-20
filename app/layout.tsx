import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "UAQ Deals — Opening Soon",
  description:
    "Umm Al Quwain's hyperlocal super-app. Launching soon. التطبيق الفائق المحلي لإمارة أم القيوين.",
  metadataBase: new URL("https://uaqdeals.ae"),
  openGraph: {
    title: "UAQ Deals — Opening Soon",
    description: "Umm Al Quwain's hyperlocal super-app. Launching soon.",
    url: "https://uaqdeals.ae",
    siteName: "UAQ Deals",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UAQ Deals — Opening Soon",
    description: "Umm Al Quwain's hyperlocal super-app. Launching soon.",
  },
  icons: { icon: "/favicon.ico", apple: "/uaq_logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#8E1B3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
