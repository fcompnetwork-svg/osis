"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MessageSquarePlus } from "lucide-react";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/proker", label: "Program Kerja" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl supports-[backdrop-filter]:bg-white/65">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-2 items-center px-4 sm:px-6 md:grid-cols-12">
        {/* Left: Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 md:col-span-4"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200/80 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo-smpn1-sampang.png"
              alt="Logo OSIS SMP Negeri 1 Sampang"
              width={36}
              height={36}
              className="h-8 w-8 object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight text-[#0F172A] sm:text-base">
              OSIS SMPN 1 Sampang
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              Spensa Keren • Kab. Cilacap
            </p>
          </div>
        </Link>

        {/* Center: Navigation */}
        <nav
          className="hidden items-center justify-center gap-1 md:col-span-5 md:flex"
          aria-label="Navigasi Utama"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 ${
                isActive(link.href)
                  ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0F172A]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Ruang Aspirasi CTA & Mobile Toggle */}
        <div className="flex items-center justify-end gap-2 md:col-span-3">
          <Link
            href="/aspirasi"
            className="hidden items-center gap-2 rounded-full bg-[#F59E0B] px-4 py-2 text-xs font-extrabold text-[#0F172A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-md md:inline-flex"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Ruang Aspirasi
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/aspirasi"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-extrabold text-[#0F172A] shadow-sm"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Ruang Aspirasi
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
