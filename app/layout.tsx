import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { couple, wedding } from "@/lib/data";

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const tiro = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari"],
  weight: ["400"],
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${couple.groom} & ${couple.bride} — Wedding Invitation`,
  description: `${couple.groom} and ${couple.bride} · ${wedding.dateLabel} · ${wedding.venue}`,
};

export const viewport: Viewport = {
  themeColor: "#fbf5e5",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${cormorant.variable} ${tiro.variable}`}>
        {children}
      </body>
    </html>
  );
}
