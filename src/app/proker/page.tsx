import { Suspense } from "react";
import { connection } from "next/server";
import SectionHeader from "@/components/SectionHeader";
import ProkerClient from "@/components/ProkerClient";
import { readDb } from "@/lib/db";

async function ProkerContent() {
  await connection();
  const db = await readDb();
  return <ProkerClient initialProker={db.proker} />;
}

export default function ProkerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeader
        eyebrow="Program Kerja"
        title="Rencana & Realisasi Program Kerja"
        description="Pantau status pelaksanaan program kerja OSIS SMP Negeri 1 Sampang periode 2026/2027 berdasarkan seksi bidang."
      />
      <Suspense
        fallback={
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-slate-200/70" />
        }
      >
        <ProkerContent />
      </Suspense>
    </div>
  );
}
