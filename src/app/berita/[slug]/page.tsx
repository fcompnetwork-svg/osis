import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { readDb } from "@/lib/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const db = await readDb();
  const berita = db.berita.find((b) => b.slug === slug);
  if (!berita) {
    return { title: "Berita Tidak Ditemukan" };
  }
  return {
    title: berita.judul,
    description: berita.ringkasan,
  };
}

async function DetailBeritaContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const db = await readDb();
  const berita = db.berita.find((b) => b.slug === slug);

  if (!berita) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/berita"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0F294A]"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Berita
      </Link>

      <header className="mt-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
          {berita.kategori}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight text-[#0F294A] sm:text-4xl">
          {berita.judul}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-amber-600" />
            {berita.tanggal}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-slate-400" />
            {berita.penulis}
          </span>
        </div>
      </header>

      {berita.imageUrl ? (
        <div className="relative mt-8 h-60 overflow-hidden rounded-3xl shadow-sm sm:h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={berita.imageUrl}
            alt={berita.judul}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            aria-hidden="true"
          />
          <p className="absolute right-6 bottom-6 left-6 max-w-xl text-sm font-medium text-white/95 sm:text-base">
            {berita.ringkasan}
          </p>
        </div>
      ) : (
        <div
          className={`mt-8 flex h-48 items-end rounded-3xl bg-gradient-to-br ${berita.accentColor} p-6 text-white shadow-sm sm:h-60`}
        >
          <p className="max-w-xl text-sm font-medium text-white/95 sm:text-base">
            {berita.ringkasan}
          </p>
        </div>
      )}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
        {berita.konten.map((paragraf, index) => (
          <p key={index}>{paragraf}</p>
        ))}
      </div>
    </article>
  );
}

export default function DetailBeritaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <div className="h-64 animate-pulse rounded-3xl bg-slate-200/70" />
        </div>
      }
    >
      <DetailBeritaContent params={params} />
    </Suspense>
  );
}
