import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://theholr.in"),
  title: "The House of Luxmi & Raadha — LAND. LOVE. LEGACY.",
  description:
    "Every great house begins with two names. Ours began in the land of yoga, with our ancestors Luxmi and Raadha. Land and luxury residences, held with prosperity and devotion. Come for coffee.",
  keywords: [
    "The House of Luxmi and Raadha",
    "HOLR",
    "luxury residences Noida",
    "land investment",
    "Trump Tower channel partner",
  ],
  openGraph: {
    title: "The House of Luxmi & Raadha",
    description:
      "LAND. LOVE. LEGACY. There is no pitch in our house — there is coffee, there is conversation.",
    url: "https://theholr.in",
    siteName: "The House of Luxmi & Raadha",
    type: "website",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The House of Luxmi & Raadha",
    description: "LAND. LOVE. LEGACY. Come for coffee.",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
