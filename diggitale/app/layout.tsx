import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diggitale — Software Agency & Development Studio",
  description:
    "Diggitale designs and builds premium web, mobile and e-commerce software — paired with SEO, creative, social media, Google Ads and UI/UX that helps your business grow.",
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
