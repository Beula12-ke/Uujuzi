import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import { ToastProvider } from "@/components/Toast";
import { MobileNav } from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Ujuuzi - Your Skills. Your Identity. Your Future.",
  description: "Empowering Kenya's informal workers with digital identity, skills, and opportunities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] antialiased text-[17px] pb-16 md:pb-0">
        <ToastProvider>{children}</ToastProvider>
        <Suspense fallback={null}><MobileNav /></Suspense>
      </body>
    </html>
  );
}
