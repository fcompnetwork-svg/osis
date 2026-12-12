import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowRight,
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardList,
  Compass,
  Megaphone,
  MessageSquarePlus,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { readDb } from "@/lib/db";
import SectionHeader from "@/components/SectionHeader";
import StatusBadge from "@/components/StatusBadge";

async function HomeDynamicContent() {
  await connection();
  const db = await readDb();
  const osisInfo = db.info;
  const daftarSekbid = db.sekbid;
  const [heroCard1, heroCard2, heroCard3] = db.heroCards;
  const agendaTerdekat = db.agendaTerdekat;
  const runningText = db.runningText;
  const prokerBento = db.proker.slice(0, 4);
  const beritaTerbaru = db.berita.slice(0, 3);
  const jumlahTerlaksana = db.proker.filter(
    (p) => p.status === "Terlaksana"
  ).length;

  const stats = [
    {
      label: "Program Kerja",
      value: `${db.proker.length}+`,
      note: `${jumlahTerlaksana} terlaksana`,
      icon: ClipboardList,
      cardClass:
        "border-blue-200/80 bg-gradient-to-br from-blue-50/95 via-white to-indigo-50/80 hover:border-blue-500 hover:from-blue-600 hover:via-blue-700 hover:to-[#1E3A8A] hover:shadow-blue-600/25",
      iconClass:
        "text-[#1E3A8A] bg-blue-100 group-hover:bg-white/20 group-hover:text-white",
    },
    {
      label: "Seksi Bidang",
      value: `${daftarSekbid.length}`,
      note: "Aktif berkolaborasi",
      icon: Users,
      cardClass:
        "border-amber-200/80 bg-gradient-to-br from-amber-50/95 via-white to-orange-50/80 hover:border-amber-500 hover:from-amber-500 hover:via-orange-500 hover:to-orange-600 hover:shadow-amber-500/25",
      iconClass:
        "text-amber-700 bg-amber-100 group-hover:bg-white/20 group-hover:text-white",
    },
    {
      label: "Ekstrakurikuler",
      value: db.statistik.ekstrakurikuler,
      note: "Minat & bakat siswa",
      icon: Compass,
      cardClass:
        "border-sky-200/80 bg-gradient-to-br from-sky-50/95 via-white to-cyan-50/80 hover:border-sky-500 hover:from-sky-500 hover:via-cyan-600 hover:to-blue-600 hover:shadow-sky-500/25",
      iconClass:
        "text-sky-700 bg-sky-100 group-hover:bg-white/20 group-hover:text-white",
    },
    {
      label: "Prestasi Sekolah",
      value: db.statistik.prestasi,
      note: "Tingkat Kab. & Provinsi",
      icon: Trophy,
      cardClass:
        "border-emerald-200/80 bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/80 hover:border-emerald-500 hover:from-emerald-500 hover:via-emerald-600 hover:to-teal-700 hover:shadow-emerald-500/25",
      iconClass:
        "text-emerald-700 bg-emerald-100 group-hover:bg-white/20 group-hover:text-white",
    },
  ];

  const bentoSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section: Asimetris 2 Kolom */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E3A8A] text-white">
        {osisInfo.heroImageUrl && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={osisInfo.heroImageUrl}
              alt="Latar Belakang Beranda OSIS SMP Negeri 1 Sampang"
              style={{ objectPosition: osisInfo.heroImagePosition || "center" }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0F172A]/78 via-[#172554]/72 to-[#1E3A8A]/68"
              aria-hidden="true"
            />
          </>
        )}
        <div
          className="pointer-events-none absolute -top-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-[#F59E0B]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
              Periode {osisInfo.periode} • {osisInfo.kabinet}
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
              Bersama Wujudkan{" "}
              <span className="text-[#F59E0B]">Spensa Keren</span> &amp;
              Berprestasi
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Website resmi OSIS {osisInfo.sekolah} (NPSN {osisInfo.npsn}).
              Ruang kolaborasi pelajar untuk berkarya, bergerak aktif dalam
              program kerja, dan menyuarakan aspirasi positif.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/proker"
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-extrabold text-[#0F172A] shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-400"
              >
                Lihat Program Kerja
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/aspirasi"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <MessageSquarePlus className="h-4 w-4 text-[#F59E0B]" />
                Kirim Aspirasi
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Kolase Kegiatan OSIS */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Kolase Utama Kiri */}
              {heroCard1 && (
                <div className="group relative flex h-60 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-blue-600/90 via-indigo-700/90 to-slate-900 p-5 shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {heroCard1.imageUrl && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={heroCard1.imageUrl}
                        alt={heroCard1.judul}
                        style={{ objectPosition: heroCard1.imagePosition || "center" }}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-blue-950/45 to-blue-900/40"
                        aria-hidden="true"
                      />
                    </>
                  )}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-md">
                      {heroCard1.badge}
                    </span>
                    <Camera className="h-4 w-4 text-white/75" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-base font-extrabold leading-snug">
                      {heroCard1.judul}
                    </p>
                    {heroCard1.subjudul && (
                      <p className="mt-1 text-xs text-slate-200">
                        {heroCard1.subjudul}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Kolase Kanan Atas */}
              <div className="space-y-4">
                {heroCard2 && (
                  <div className="group relative flex h-28 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-amber-500 to-orange-600 p-4 shadow-lg transition-all duration-300 hover:-translate-y-1">
                    {heroCard2.imageUrl && (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={heroCard2.imageUrl}
                          alt={heroCard2.judul}
                          style={{ objectPosition: heroCard2.imagePosition || "center" }}
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-amber-900/40 to-amber-800/35"
                          aria-hidden="true"
                        />
                      </>
                    )}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {heroCard2.badge}
                      </span>
                      <Trophy className="h-4 w-4 text-white/90" />
                    </div>
                    <p className="relative z-10 text-sm font-extrabold leading-tight text-white">
                      {heroCard2.judul}
                    </p>
                  </div>
                )}

                {heroCard3 && (
                  <div className="group relative flex h-28 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-emerald-500 to-teal-700 p-4 shadow-lg transition-all duration-300 hover:-translate-y-1">
                    {heroCard3.imageUrl && (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={heroCard3.imageUrl}
                          alt={heroCard3.judul}
                          style={{ objectPosition: heroCard3.imagePosition || "center" }}
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-emerald-950/40 to-teal-900/35"
                          aria-hidden="true"
                        />
                      </>
                    )}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {heroCard3.badge}
                      </span>
                      <Award className="h-4 w-4 text-white/90" />
                    </div>
                    <p className="relative z-10 text-sm font-extrabold leading-tight text-white">
                      {heroCard3.judul}
                    </p>
                  </div>
                )}
              </div>

              {/* Kolase Bawah Full Width */}
              <div className="col-span-2 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-lg backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                    {agendaTerdekat.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {agendaTerdekat.judul}
                  </p>
                  <p className="text-xs text-slate-300">
                    {agendaTerdekat.keterangan}
                  </p>
                </div>
                <Link
                  href="/galeri"
                  className="shrink-0 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/25"
                >
                  Lihat Galeri
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Running Text di bawah gambar transparan Hero */}
      {runningText.enabled && runningText.text.trim() && (
        <div className="border-b border-blue-900/15 bg-[#0F172A] text-white">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F172A]">
              <Megaphone className="h-3.5 w-3.5" />
              Info Terkini
            </span>
            <div className="relative flex-1 overflow-hidden">
              <div className="animate-osis-marquee items-center gap-12 text-xs font-semibold text-slate-100 sm:text-sm">
                <span className="whitespace-nowrap">{runningText.text}</span>
                <span className="whitespace-nowrap" aria-hidden="true">
                  {runningText.text}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistik Singkat: 4 Kartu Minimalis */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`group rounded-2xl border p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl ${stat.cardClass}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${stat.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 transition-colors duration-300 group-hover:text-white/80">
                    {osisInfo.periode}
                  </span>
                </div>
                <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] transition-colors duration-300 group-hover:text-white">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-800 transition-colors duration-300 group-hover:text-white">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-500 transition-colors duration-300 group-hover:text-white/85">
                  {stat.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Program Kerja Unggulan: Bento Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Program Kerja Unggulan"
            title={`Aksi Nyata ${osisInfo.kabinet}`}
            description="Rangkaian program kerja prioritas OSIS SMP Negeri 1 Sampang yang dirancang untuk membangun karakter, prestasi, dan kepedulian siswa."
          />
          <Link
            href="/proker"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] transition hover:text-[#0F172A]"
          >
            Semua Program Kerja
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {prokerBento.map((proker, index) => (
            <article
              key={proker.id}
              className={`${
                bentoSpans[index] || "lg:col-span-6"
              } group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A8A]/25 hover:shadow-lg`}
            >
              {proker.imageUrl && (
                <div className="relative h-40 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proker.imageUrl}
                    alt={proker.judul}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1E3A8A]/8 px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                      {proker.sekbidNama}
                    </span>
                    <StatusBadge status={proker.status} />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#1E3A8A] sm:text-xl">
                    {proker.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {proker.deskripsi}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {proker.jadwal}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    {proker.targetPeserta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visi & Sambutan Ketua OSIS */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <SectionHeader
              eyebrow="Visi & Misi"
              title="Komitmen Pelajar Spensa Keren"
            />
            <p className="mt-4 rounded-2xl border-l-4 border-[#F59E0B] bg-slate-50 p-4 text-sm font-medium leading-relaxed text-slate-700">
              “{osisInfo.visi}”
            </p>
            <ul className="mt-5 space-y-2.5">
              {osisInfo.misi.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/profil"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#0F172A]"
            >
              Kenali Pengurus &amp; 10 Sekbid
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-6 text-white shadow-md sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                Sambutan Ketua OSIS
              </span>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                “{osisInfo.sambutanKetua.pesan}”
              </p>
            </div>
            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="font-bold text-white">
                {osisInfo.sambutanKetua.nama}
              </p>
              <p className="text-xs text-[#F59E0B]">
                {osisInfo.sambutanKetua.jabatan} • Kelas{" "}
                {osisInfo.sambutanKetua.kelas}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Berita & Dokumentasi Terbaru */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Berita & Dokumentasi Terbaru"
            title="Kabar Terbaru Spensa"
            description="Liputan kegiatan OSIS, pengumuman resmi, dan catatan prestasi siswa SMP Negeri 1 Sampang."
          />
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#0F172A]"
          >
            Semua Berita
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {beritaTerbaru.map((item) => (
            <Link
              key={item.slug}
              href={`/berita/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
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
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                      <span className="w-fit rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold backdrop-blur-md">
                        {item.kategori}
                      </span>
                      <p className="text-xs font-medium text-white/90">
                        {item.tanggal}
                      </p>
                    </div>
                  </>
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${item.accentColor} p-5 text-white transition-transform duration-500 group-hover:scale-105`}
                  >
                    <span className="w-fit rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold backdrop-blur-md">
                      {item.kategori}
                    </span>
                    <p className="text-xs font-medium text-white/90">
                      {item.tanggal}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-extrabold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1E3A8A]">
                    {item.judul}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {item.ringkasan}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                  Baca selengkapnya
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Ruang Aspirasi */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#1E3A8A] p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Ruang Aspirasi Siswa
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Punya Ide atau Masukan untuk Sekolah?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              Sampaikan aspirasi, kritik membangun, atau usulan acara melalui
              Ruang Aspirasi OSIS. Kamu bisa mengirim secara anonim maupun
              mencantumkan identitas.
            </p>
          </div>
          <Link
            href="/aspirasi"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-400"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Buka Ruang Aspirasi
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="h-80 animate-pulse rounded-3xl bg-slate-200/70" />
        </div>
      }
    >
      <HomeDynamicContent />
    </Suspense>
  );
}
