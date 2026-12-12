"use client";

import { useMemo, useState } from "react";
import { Calendar, Camera, X } from "lucide-react";
import type { GaleriItem } from "@/data/osisData";

const kategoriGaleri: ("Semua" | GaleriItem["kategori"])[] = [
  "Semua",
  "MPLS",
  "LDKS",
  "Classmeeting",
  "Adiwiyata",
  "Peringatan Hari Besar",
];

export default function GaleriClient({
  initialGaleri,
}: {
  initialGaleri: GaleriItem[];
}) {
  const [selectedKategori, setSelectedKategori] = useState<
    "Semua" | GaleriItem["kategori"]
  >("Semua");
  const [activePhoto, setActivePhoto] = useState<GaleriItem | null>(null);

  const filteredGaleri = useMemo(() => {
    if (selectedKategori === "Semua") return initialGaleri;
    return initialGaleri.filter((item) => item.kategori === selectedKategori);
  }, [initialGaleri, selectedKategori]);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {kategoriGaleri.map((kat) => (
          <button
            key={kat}
            type="button"
            onClick={() => setSelectedKategori(kat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              selectedKategori === kat
                ? "bg-[#0F294A] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {kat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredGaleri.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActivePhoto(item)}
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl"
          >
            <div
              className={`relative flex h-48 flex-col justify-between overflow-hidden ${
                item.imageUrl ? "bg-slate-900" : `bg-gradient-to-br ${item.gradient}`
              } p-5 text-white`}
            >
              {item.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imageUrl}
                  alt={item.judul}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              {item.imageUrl && (
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur">
                  {item.kategori}
                </span>
                <Camera className="h-5 w-5 text-white/80 transition-transform group-hover:scale-110" />
              </div>
              <p className="relative z-10 text-xs font-medium text-white/90">
                Klik untuk perbesar
              </p>
            </div>
            <div className="p-5">
              <h3 className="text-base font-bold text-[#0F294A] group-hover:text-blue-700">
                {item.judul}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                {item.deskripsi}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-amber-600" />
                {item.tanggal}
              </p>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.judul}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative flex h-64 flex-col justify-between overflow-hidden ${
                activePhoto.imageUrl
                  ? "bg-slate-900"
                  : `bg-gradient-to-br ${activePhoto.gradient}`
              } p-6 text-white sm:h-72`}
            >
              {activePhoto.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.judul}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              {activePhoto.imageUrl && (
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
                  {activePhoto.kategori}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
                  aria-label="Tutup modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-xs text-white/90">
                <Camera className="h-4 w-4" />
                <span>Dokumentasi OSIS SMP Negeri 1 Sampang</span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-extrabold text-[#0F294A]">
                {activePhoto.judul}
              </h3>
              <p className="mt-1 text-xs font-medium text-amber-700">
                {activePhoto.tanggal}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activePhoto.deskripsi}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

