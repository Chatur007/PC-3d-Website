import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "NexusPC Builder | Ultimate Gaming Systems",
  description: "Build Your Ultimate Gaming PC with high-performance components. Expert builders, premium parts, and stress-tested performance.",
  keywords: ["Gaming PC", "Custom PC Builder", "High-End PC", "RGB PC", "Gaming Setup"],
  authors: [{ name: "NexusPC" }],
  openGraph: {
    title: "NexusPC Builder | Ultimate Gaming Systems",
    description: "Custom high-performance gaming systems built for power, speed, and perfection.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
