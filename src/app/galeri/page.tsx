import { Suspense } from "react";
import { connection } from "next/server";
import SectionHeader from "@/components/SectionHeader";
import GaleriClient from "@/components/GaleriClient";
import { readDb } from "@/lib/db";

async function GaleriContent() {
  await connection();
  const db = await readDb();
  return <GaleriClient initialGaleri={db.galeri} />;
}

export default function GaleriPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        eyebrow="Galeri Dokumentasi"
        title="Momen Kegiatan OSIS Spensa"
        description="Kumpulan dokumentasi kegiatan siswa SMP Negeri 1 Sampang. Klik kartu foto untuk melihat detail."
      />
      <Suspense
        fallback={
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-slate-200/70" />
        }
      >
        <GaleriContent />
      </Suspense>
    </div>
  );
}
