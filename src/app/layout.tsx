import type { Metadata } from "next";
import { Inter, Space_Grotesk, Tajawal } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const arabicFont = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "زكرياء بلقايد | دروس الدعم — الثانوي والجامعة",
  description:
    "دروس دعم للثانوي والجامعة (L1/L2): الإعلام الآلي، الخوارزميات، قواعد البيانات والشبكات. بالعربية والفرنسية والإنجليزية.",
  openGraph: {
    title: "زكرياء بلقايد | دروس الدعم",
    description:
      "دروس دعم للثانوي والجامعة: الإعلام الآلي، الخوارزميات، قواعد البيانات والشبكات.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${displayFont.variable} ${arabicFont.variable}`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
