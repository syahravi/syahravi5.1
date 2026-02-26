import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ThemeScript from "@/app/components/ThemeScript";
import { LanguageProvider } from "@/app/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syahravi — Founder Engineer",
  description:
    "Personal bio link for Syahravi: Founder Engineer, Builder, Thinker, Writer.",
  openGraph: {
    title: "Syahravi",
    description: "Founder Engineer — Builder, Thinker, Writer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${geistSans.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
