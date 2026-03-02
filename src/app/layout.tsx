import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "@lazyabsprod — Music Producer | Beat Maker | Portfolio",
  description:
    "Official portfolio of @lazyabsprod. Music producer and beat maker crafting trap, lo-fi, ambient, and hip-hop beats. Explore the discography, production tips, and tutorials.",
  keywords: [
    "lazyabsprod",
    "music producer",
    "beat maker",
    "music portfolio",
    "trap beats",
    "lo-fi beats",
    "hip-hop producer",
    "production tips",
    "beat catalog",
  ],
  openGraph: {
    title: "@lazyabsprod — Music Producer & Beat Maker",
    description:
      "Crafting beats that move culture. Explore the official portfolio of @lazyabsprod.",
    type: "website",
    siteName: "@lazyabsprod",
  },
  twitter: {
    card: "summary_large_image",
    title: "@lazyabsprod — Music Producer & Beat Maker",
    description:
      "Crafting beats that move culture. Explore the official portfolio of @lazyabsprod.",
    creator: "@lazyabsprod",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
