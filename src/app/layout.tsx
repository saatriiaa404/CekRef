import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar, NavbarFallback } from "@/components/Navbar";
import "./globals.css";

// Colours and the system monospace font are defined in globals.css.

export const metadata: Metadata = {
  title: "CekRef",
  description: "Verifikasi keaslian daftar pustaka",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
