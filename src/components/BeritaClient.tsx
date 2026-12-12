"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { BeritaItem } from "@/data/osisData";

const kategoriList: ("Semua" | BeritaItem["kategori"])[] = [
  "Semua",
  "Kegiatan",
  "Pengumuman",
  "Prestasi",
  "Edukasi",
];

export default function BeritaClient({
  initialBerita,
}: {
  initialBerita: BeritaItem[];
}) {
  const [query, setQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState<
    "Semua" | BeritaItem["kategori"]
  >("Semua");

  const filteredBerita = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialBerita.filter((item) => {
      const matchKategori =
        selectedKategori === "Semua" || item.kategori === selectedKategori;
      const matchQuery =
        !q ||
        item.judul.toLowerCase().includes(q) ||
        item.ringkasan.toLowerCase().includes(q);
      return matchKategori && matchQuery;
    });
  }, [initialBerita, query, selectedKategori]);

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setSelectedKategori(kat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedKategori === kat
                  ? "bg-[#0F294A] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita atau pengumuman..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium text-slate-800 focus:border-[#0F294A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filteredBerita.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-600">
            Tidak ada berita yang sesuai dengan kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredBerita.map((item) => (
            <Link
              key={item.slug}
              href={`/berita/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="relative h-40 overflow-hidden">
                {item.imageUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.judul}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold backdrop-blur">
                          {item.kategori}
                        </span>
                        <span className="text-xs text-white/90">{item.tanggal}</span>
                      </div>
                      <p className="text-xs font-medium text-white/90">
                        Oleh {item.penulis}
                      </p>
                    </div>
                  </>
                ) : (
                  <div
                    className={`flex h-full flex-col justify-between bg-gradient-to-br ${item.accentColor} p-6 text-white transition-transform duration-500 group-hover:scale-105`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold backdrop-blur">
                        {item.kategori}
                      </span>
                      <span className="text-xs text-white/85">{item.tanggal}</span>
                    </div>
                    <p className="text-xs font-medium text-white/90">
                      Oleh {item.penulis}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="text-lg font-bold leading-snug text-[#0F294A] group-hover:text-blue-700">
                    {item.judul}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.ringkasan}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A]">
                  Baca artikel lengkap
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

