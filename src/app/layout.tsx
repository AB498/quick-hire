import type { Metadata } from "next";
import { Epilogue, Inter, Red_Hat_Display } from "next/font/google";
import "@/styles/globals.css";

const epilogue = Epilogue({
  variable: "--font-epilogue-base",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter-base",
  subsets: ["latin"],
});

const redHatDisplay = Red_Hat_Display({
  variable: "--font-redhat-base",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Quick Hire",
  description: "Find your dream job",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${epilogue.variable} ${inter.variable} ${redHatDisplay.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
