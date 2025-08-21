import { Geist, Geist_Mono } from "next/font/google";
import { Outfit } from 'next/font/google';

import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI Short Video generator",
  icons: {
    icon: "/logo.png", // path to your favicon
  },
};

const outfit = Outfit({ subsets: ['latin'] });

export default function RootLayout({ children }) {

  return (
   <ClerkProvider>
    <html lang="en" className={outfit.className}>
      <body >
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
   </ClerkProvider>

  );
}
