import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Sidebar } from "@/components/sidebar";
import { SetupNotice } from "@/components/setup-notice";
import { isDatabaseMissing } from "@/db";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Könyvelés",
  description: "Egyszerű könyvelő alkalmazás: számlák, kiadások, áfa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900">
        <div className="flex min-h-screen flex-col md:flex-row">
          <Sidebar />
          <main className="flex-1 p-6 md:p-10">
            {isDatabaseMissing() ? <SetupNotice /> : children}
          </main>
        </div>
      </body>
    </html>
  );
}
