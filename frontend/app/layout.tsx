import type { Metadata } from "next";
import "./globals.css";
import { RootPageLayout } from "@/components/RootLayout";
import { Inter } from 'next/font/google'

const interFont = Inter({ 
  subsets: ['latin'], 
  display: 'swap',
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: "haawww",
  description: "News checker website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interFont.variable} font-inter antialiased`}>

          <RootPageLayout>
            {children}
          </RootPageLayout>

      </body>
    </html>
  );
}