import type { Metadata } from "next";
import "./globals.css";
import { RootPageLayout } from "@/components/RootLayout";
import { ThemeProvider } from 'next-themes'

import localFont from 'next/font/local'

const spratFont = localFont({
  src: [
    {
      path: './fonts/Sprat_Variable.ttf',
    }
  ],
  variable: '--font-my-font',
  display: 'swap',
})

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
    <html lang="en">
      <body
        className={`${spratFont.variable} ${spratFont.variable} ${spratFont.variable} antialiased`}
      >
        <ThemeProvider>
          <RootPageLayout>
            {children}
          </RootPageLayout>
        </ThemeProvider>

      </body>
    </html>
  );
}
