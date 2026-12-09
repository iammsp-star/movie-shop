import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NostalgiaProvider } from "@/app/components/useNostalgiaStore";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nostalgia Engine",
  description: "Retro video store 3D experience",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <NostalgiaProvider>
          {children}
        </NostalgiaProvider>
      </body>
    </html>
  );
}
