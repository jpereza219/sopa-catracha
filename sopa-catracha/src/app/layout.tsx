import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rutacatracha.com"),
  title: "Sopa Catracha — Honduras en Palabras",
  description: "50 sopas de letras temáticas sobre la geografía, historia y cultura de Honduras.",
  // Vista previa al compartir. La imagen es opengraph-image.jpg, en esta misma carpeta
  openGraph: {
    type: "website",
    siteName: "Sopa Catracha",
    locale: "es_HN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
