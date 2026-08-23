import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "CIT Inc. - Tobacco Processing Machinery",
  description:
    "Providing cost-effective, world-class technology solutions for Green Leaf Threshing and Primary Processing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-background text-on-surface font-body-md antialiased selection:bg-tertiary selection:text-on-tertiary">
        {children}
      </body>
    </html>
  );
}
