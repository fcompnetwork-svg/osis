"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Lock, Send, ShieldCheck } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const kategoriOptions = [
  "Fasilitas Sekolah",
  "Usulan Acara / Lomba",
  "Program Kerja OSIS",
  "Lingkungan & Kebersihan",
  "Lainnya",
];

export default function AspirasiPage() {
  const [anonim, setAnonim] = useState(false);
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [kategori, setKategori] = useState(kategoriOptions[0]);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);

    try {
      const res = await fetch("/api/aspirasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonim,
          nama: anonim ? undefined : nama,
          kelas: anonim ? undefined : kelas,
          kategori,
          pesan,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Terjadi kesalahan saat mengirim aspirasi.");
      } else {
        setSuccess(true);
        setNama("");
        setKelas("");
        setPesan("");
      }
    } catch {
      setError("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <SectionHeader
        eyebrow="Kotak Aspirasi"
        title="Suarakan Idemu untuk SMPN 1 Sampang"
        description="Punya usulan kegiatan, masukan fasilitas sekolah, atau kritik membangun? Sampaikan secara santun kepada pengurus OSIS."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
        >
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-200">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-[#0F294A]" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Kirim sebagai Anonim
                </p>
                <p className="text-xs text-slate-500">
                  Identitasmu tidak akan dicatat jika opsi ini aktif.
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={anonim}
              onChange={(e) => setAnonim(e.target.checked)}
              className="h-5 w-5 accent-[#0F294A] cursor-pointer"
              aria-label="Kirim sebagai Anonim"
            />
          </div>

          {!anonim && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nama"
                  className="block text-xs font-bold text-slate-700"
                >
                  Nama Lengkap
                </label>
                <input
                  id="nama"
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Ahmad Rizki"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="kelas"
                  className="block text-xs font-bold text-slate-700"
                >
                  Kelas
                </label>
                <input
                  id="kelas"
                  type="text"
                  required
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  placeholder="Contoh: VIII-B"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="mt-5">
            <label
              htmlFor="kategori"
              className="block text-xs font-bold text-slate-700"
            >
              Kategori Aspirasi
            </label>
            <select
              id="kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:bg-white focus:outline-none"
            >
              {kategoriOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5">
            <label
              htmlFor="pesan"
              className="block text-xs font-bold text-slate-700"
            >
              Isi Aspirasi / Masukan
            </label>
            <textarea
              id="pesan"
              rows={5}
              required
              minLength={10}
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Tuliskan aspirasi atau ide kegiatanmu secara jelas dan sopan (minimal 10 karakter)..."
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}

          {success && (
            <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Terima kasih! Aspirasimu telah berhasil dikirim dan akan dibahas
                pada rapat rutin Sekbid 5 OSIS.
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#183b69] disabled:opacity-60"
          >
            <Send className="h-4 w-4 text-amber-400" />
            {loading ? "Mengirim..." : "Kirim Aspirasi"}
          </button>
        </form>

        {/* Info Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl bg-[#0F294A] p-6 text-white">
            <ShieldCheck className="h-6 w-6 text-amber-400" />
            <h3 className="mt-3 text-base font-bold">
              Bagaimana Aspirasi Diproses?
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200">
              <li>1. Aspirasi direkap setiap hari Jumat oleh Sekbid 5.</li>
              <li>
                2. Dibahas dalam rapat koordinasi pengurus & Pembina OSIS.
              </li>
              <li>
                3. Masukan terkait fasilitas akan diteruskan ke pihak sekolah.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

