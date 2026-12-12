import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "OSIS SMP Negeri 1 Sampang | Spensa Keren",
    template: "%s | OSIS SMP Negeri 1 Sampang",
  },
  description:
    "Website resmi Organisasi Siswa Intra Sekolah (OSIS) SMP Negeri 1 Sampang (NPSN 20300581). Pusat informasi program kerja, berita kegiatan, galeri, dan kotak aspirasi siswa.",
  icons: {
    icon: "/logo-smpn1-sampang.png",
    apple: "/logo-smpn1-sampang.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Suspense fallback={<div className="h-16 border-b border-slate-200 bg-white" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={<div className="h-48 bg-[#0F294A]" />}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
