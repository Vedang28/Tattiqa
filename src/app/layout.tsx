import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tattiqa — Always Imagining Differently",
  description:
    "Tattiqa is the trusted growth partner for your brand. Web development, AI automation, SEO, marketing, and business transformation consulting.",
  keywords: [
    "web development consulting",
    "AI automation consulting",
    "SEO consulting",
    "business transformation consulting",
    "digital marketing consulting",
  ],
  openGraph: {
    title: "Tattiqa — Always Imagining Differently",
    description:
      "Tattiqa is the trusted growth partner for your brand.",
    type: "website",
    url: "https://www.tattiqa.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
