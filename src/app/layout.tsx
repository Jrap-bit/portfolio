import "~/styles/globals.css";

import { type Metadata } from "next";
import { Analytics } from '@vercel/analytics/react';
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Toaster } from "react-hot-toast";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
  title: "Portal to My World",
  description: "Welcome to my digital realm, where creativity meets technology. Go through my portfolio or explore my blog to see what I'm up to.",
  icons: [{ rel: "icon", url: "/favicon.png" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${geist.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <body className="overflow-x-clip overscroll-x-none">
        
        <TRPCReactProvider>{children}</TRPCReactProvider>
        <Toaster position="bottom-center" toastOptions={{
  style: {
    background: 'oklch(0.18 0.014 255)',
    color: '#fff',
    border: '1px solid oklch(0.88 0.03 235 / 0.14)',
    borderRadius: '9999px',
    textAlign: 'center',
  }
}} />
        <Analytics />
      </body>
    </html>
  );
}
