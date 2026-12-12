import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { CheckCircle2, Shield, UserCheck } from "lucide-react";
import { readDb } from "@/lib/db";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Profil OSIS",
  description:
    "Visi, misi, struktur pengurus inti, dan daftar 10 Seksi Bidang OSIS SMP Negeri 1 Sampang.",
};

async function ProfilContent() {
  await connection();
  const db = await readDb();
  const { info, pengurusInti, sekbid } = db;

  return (
    <>
      <div className="flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E3A8A] p-8 text-white sm:flex-row sm:items-center sm:p-12">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-md sm:h-24 sm:w-24">
          <Image
            src="/logo-smpn1-sampang.png"
            alt="Logo SMP Negeri 1 Sampang"
            width={88}
            height={88}
            className="h-full w-full object-contain"
          />
        </div>
        <div>
          <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            Profil Organisasi • NPSN {info.npsn}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            OSIS {info.sekolah}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {info.kabinet} Periode {info.periode} hadir sebagai motor penggerak
            kreativitas, kepemimpinan, dan karakter siswa {info.sekolah} (
            {info.tagline}).
          </p>
        </div>
      </div>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 text-[#0F172A]">
            <Shield className="h-5 w-5 text-[#F59E0B]" />
            <h2 className="text-xl font-extrabold">Visi Kepengurusan</h2>
          </div>
          <p className="mt-4 rounded-xl border-l-4 border-[#1E3A8A] bg-slate-50 p-4 text-sm font-medium leading-relaxed text-slate-700">
            “{info.visi}”
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-extrabold text-[#0F172A]">
            Misi Kepengurusan
          </h2>
          <ul className="mt-4 space-y-3">
            {info.misi.map((misi, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{misi}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <SectionHeader
          eyebrow="Pengurus Inti"
          title="Badan Pengurus Harian (BPH)"
          description="Pengurus inti yang mengoordinasikan jalannya seluruh program kerja dan administrasi OSIS."
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pengurusInti.map((pengurus, idx) => {
            const cardThemes = [
              "border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/70 hover:border-blue-400 hover:shadow-blue-500/15",
              "border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 hover:border-amber-400 hover:shadow-amber-500/15",
              "border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 hover:border-sky-400 hover:shadow-sky-500/15",
              "border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 hover:border-emerald-400 hover:shadow-emerald-500/15",
            ];
            return (
              <div
                key={pengurus.id}
                className={`group rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl ${
                  cardThemes[idx % cardThemes.length]
                }`}
              >
                {pengurus.imageUrl ? (
                  <div className="h-20 w-20 overflow-hidden rounded-2xl border border-white bg-slate-100 shadow-sm transition-transform duration-300 group-hover:scale-105">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pengurus.imageUrl}
                      alt={pengurus.nama}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F172A] text-[#F59E0B] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <UserCheck className="h-7 w-7" />
                  </div>
                )}
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-600">
                  {pengurus.jabatan}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#0F172A]">
                  {pengurus.nama}
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  Kelas {pengurus.kelas}
                </p>
                <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs italic text-slate-600">
                  “{pengurus.motto}”
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeader
          eyebrow="Seksi Bidang"
          title="10 Seksi Bidang (Sekbid) OSIS"
          description="Struktur pembagian bidang kerja OSIS SMP Negeri 1 Sampang sesuai standar pembinaan kesiswaan."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {sekbid.map((item, idx) => {
            const sekbidAccents = [
              "border-blue-200/70 hover:border-blue-400 hover:bg-blue-50/40",
              "border-amber-200/70 hover:border-amber-400 hover:bg-amber-50/40",
              "border-sky-200/70 hover:border-sky-400 hover:bg-sky-50/40",
              "border-emerald-200/70 hover:border-emerald-400 hover:bg-emerald-50/40",
              "border-indigo-200/70 hover:border-indigo-400 hover:bg-indigo-50/40",
            ];
            return (
              <div
                key={item.nomor}
                className={`group rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                  sekbidAccents[idx % sekbidAccents.length]
                }`}
              >
                <div className="flex items-start gap-4">
                  {item.imageUrl && (
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.koordinator}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div>
                    <span className="inline-block rounded-lg bg-[#1E3A8A]/10 px-2.5 py-1 text-xs font-bold text-[#1E3A8A]">
                      {item.singkatan}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-slate-900">
                      {item.nama}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.deskripsi}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.fokus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  Koordinator:{" "}
                  <span className="font-semibold text-slate-800">
                    {item.koordinator}
                  </span>{" "}
                  ({item.kelas})
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Suspense
        fallback={
          <div className="h-80 animate-pulse rounded-3xl bg-slate-200/70" />
        }
      >
        <ProfilContent />
      </Suspense>
    </div>
  );
}
