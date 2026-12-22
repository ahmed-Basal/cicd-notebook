import type { Metadata } from "next";
import {
  Cairo,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Marhey,
  Patrick_Hand,
} from "next/font/google";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const marhey = Marhey({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-marhey",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-patrick",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "كراسة CI/CD & GitHub Actions — ملخص تفاعلي",
  description:
    "كراسة مذاكرة ديجيتال تفاعلية بستايل GoodNotes و Excalidraw لملخص CI/CD و GitHub Actions مع أمثلة Frontend & Backend وأسئلة Interview.",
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
      className={`${ibmArabic.variable} ${cairo.variable} ${marhey.variable} ${patrickHand.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased min-h-screen overflow-x-hidden selection:bg-amber-200/80 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
