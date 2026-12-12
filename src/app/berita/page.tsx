import { Suspense } from "react";
import { connection } from "next/server";
import SectionHeader from "@/components/SectionHeader";
import BeritaClient from "@/components/BeritaClient";
import { readDb } from "@/lib/db";

async function BeritaContent() {
  await connection();
  const db = await readDb();
  return <BeritaClient initialBerita={db.berita} />;
}

export default function BeritaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        eyebrow="Berita & Pengumuman"
        title="Informasi Terkini SMP Negeri 1 Sampang"
        description="Ikuti liputan kegiatan OSIS, pengumuman resmi, prestasi siswa, dan artikel edukatif."
      />
      <Suspense
        fallback={
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-slate-200/70" />
        }
      >
        <BeritaContent />
      </Suspense>
    </div>
  );
}
