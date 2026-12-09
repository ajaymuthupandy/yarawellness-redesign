import type { Metadata, Viewport } from "next";
import { Marcellus } from "next/font/google";
import "./globals.css";

const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-brand", display: "swap" });

export const metadata: Metadata = {
  title: "Yara Wellness | Doctor-Led Ayurveda Retreat in Bali",
  description:
    "Authentic Ayurveda, mindful yoga and personalised, doctor-led care in the calm of Tabanan, Bali.",
  icons: { icon: "/img/icon.webp" },
};

export const viewport: Viewport = { themeColor: "#f8ede2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={marcellus.variable}>
      <body>{children}</body>
    </html>
  );
}
