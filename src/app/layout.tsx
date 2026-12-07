import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar, NavbarFallback } from "@/components/Navbar";
import "./globals.css";

// System fonts only (see globals.css): next/font/google downloads fonts at build time,
// which made `npm run build` fail without internet on the demo laptop.

export const metadata: Metadata = {
  title: "CekRef",
  description: "Verifikasi keaslian daftar pustaka",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
