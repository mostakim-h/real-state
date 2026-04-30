import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Landmarka | Luxury Real Estate",
  description:
    "Unlock the Art of Luxury Living. Discover extraordinary properties and bespoke real estate services with Landmarka — where elegance meets excellence.",
  keywords: [
    "luxury real estate",
    "premium properties",
    "luxury homes",
    "high-end real estate",
    "Landmarka",
  ],
  openGraph: {
    title: "Landmarka | Luxury Real Estate",
    description:
      "Unlock the Art of Luxury Living. Discover extraordinary properties and bespoke real estate services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
