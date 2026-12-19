import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golden Crumb Bakery — Artisan Sourdough, Pastries & Espresso",
  description:
    "Responsive artisan bakery storefront featuring a cream, espresso brown, and muted gold theme, signature collections, filterable daily menu, curated gift boxes, testimonials, contact form, and simulated online ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
