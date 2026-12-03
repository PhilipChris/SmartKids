import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Provider from "./provider";
import {Nunito} from 'next/font/google'
import { ClerkProvider } from "@clerk/nextjs";
import PwaRegister from "./_components/PwaRegister";

const MyAppFont=Nunito({subsets:['latin']});

export const metadata: Metadata = {
  title: "Smart Kids Story Builder",
  description: "Create magical stories for children",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Smart Kids",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-touch-icon.png",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={MyAppFont.className}
      >
        <Provider>
        {children}
        </Provider>
        <PwaRegister />
      </body>
    </html>
    </ClerkProvider>
  );
}
