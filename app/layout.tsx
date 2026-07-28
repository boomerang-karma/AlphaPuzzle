import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Word Trails | A kinder crossword for curious kids",
  description:
    "Offline-first crossword and word-finding games for ages 6–12, with clues, definitions, rewards, and parent-visible learning insights.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://word-trails.azurestaticapps.net",
  ),
  openGraph: {
    title: "Word Trails | A kinder crossword for curious kids",
    description:
      "Short crossword and word-finding games that grow vocabulary for ages 6–12.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Word Trails - A kinder crossword for curious kids",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Word Trails | A kinder crossword for curious kids",
    description:
      "Short crossword and word-finding games that grow vocabulary for ages 6–12.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#fbf7ef",
  width: "device-width",
  initialScale: 1,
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
