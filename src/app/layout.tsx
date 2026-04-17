import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/common/ThemeProvider";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Moreau | Ébénisterie Artisanale Premium — B2B",
  description:
    "Créations en bois faites main pour les entreprises qui exigent l'excellence. Aménagement de bureaux, cadeaux d'affaires, signalétique premium. Artisan ébéniste basé en Normandie.",
  keywords: [
    "ébéniste",
    "artisan bois",
    "mobilier sur mesure",
    "B2B",
    "cadeaux d'affaires bois",
    "signalétique premium",
    "aménagement bureau",
    "Normandie",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Atelier Moreau | Ébénisterie Artisanale Premium",
    description:
      "Des créations en bois d'exception pour les entreprises qui refusent l'ordinaire.",
    siteName: "Atelier Moreau",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
