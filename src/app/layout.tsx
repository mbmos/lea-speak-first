import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { I18nProvider } from "@/components/i18n-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LEA Speak First™ — Learning English Academy",
  description:
    "Plateforme de formation anglais 3 mois, 36 sessions, 70% pratique. Conçue pour les grands débutants (A0) par Innova Leaply Startup.",
  keywords: ["LEA", "Speak First", "anglais", "formation", "A0", "CECRL", "Innova Leaply"],
  authors: [{ name: "Innova Leaply Startup" }],
  icons: {
    icon: "/lea-logo.svg",
  },
  openGraph: {
    title: "LEA Speak First™",
    description: "You speak from day one. Formation anglais 3 mois pour grands débutants.",
    siteName: "LEA Speak First",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <I18nProvider>
          {children}
          <Toaster />
        </I18nProvider>
      </body>
    </html>
  );
}
