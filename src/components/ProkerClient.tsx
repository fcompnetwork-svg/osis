"use client";

import { useMemo, useState } from "react";
import { Calendar, Users } from "lucide-react";
import {
  daftarSekbid,
  type ProgramKerja,
  type ProkerStatus,
} from "@/data/osisData";
import StatusBadge from "@/components/StatusBadge";

const statusFilters: ("Semua" | ProkerStatus)[] = [
  "Semua",
  "Terlaksana",
  "Berjalan",
  "Direncanakan",
];

export default function ProkerClient({
  initialProker,
}: {
  initialProker: ProgramKerja[];
}) {
  const [selectedStatus, setSelectedStatus] = useState<"Semua" | ProkerStatus>(
    "Semua"
  );
  const [selectedSekbid, setSelectedSekbid] = useState<string>("all");

  const filteredProker = useMemo(() => {
    return initialProker.filter((item) => {
      const matchStatus =
        selectedStatus === "Semua" || item.status === selectedStatus;
      const matchSekbid =
        selectedSekbid === "all" ||
        item.sekbidNomor === Number(selectedSekbid);
      return matchStatus && matchSekbid;
    });
  }, [initialProker, selectedStatus, selectedSekbid]);

  const counts = useMemo(() => {
    return {
      total: initialProker.length,
      terlaksana: initialProker.filter((p) => p.status === "Terlaksana").length,
      berjalan: initialProker.filter((p) => p.status === "Berjalan").length,
      direncanakan: initialProker.filter((p) => p.status === "Direncanakan")
        .length,
    };
  }, [initialProker]);

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="group rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-blue-500 hover:from-blue-600 hover:to-[#1E3A8A] hover:shadow-xl">
          <p className="text-xs font-semibold text-slate-600 transition-colors group-hover:text-white/85">
            Total Proker
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0F294A] transition-colors group-hover:text-white">
            {counts.total}
          </p>
        </div>
        <div className="group rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-emerald-500 hover:from-emerald-500 hover:to-teal-700 hover:shadow-xl">
          <p className="text-xs font-semibold text-emerald-700 transition-colors group-hover:text-white/85">
            Terlaksana
          </p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-800 transition-colors group-hover:text-white">
            {counts.terlaksana}
          </p>
        </div>
        <div className="group rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-sky-500 hover:from-sky-500 hover:to-blue-600 hover:shadow-xl">
          <p className="text-xs font-semibold text-sky-700 transition-colors group-hover:text-white/85">
            Sedang Berjalan
          </p>
          <p className="mt-1 text-2xl font-extrabold text-sky-800 transition-colors group-hover:text-white">
            {counts.berjalan}
          </p>
        </div>
        <div className="group rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-amber-500 hover:from-amber-500 hover:to-orange-600 hover:shadow-xl">
          <p className="text-xs font-semibold text-amber-700 transition-colors group-hover:text-white/85">
            Direncanakan
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-800 transition-colors group-hover:text-white">
            {counts.direncanakan}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedStatus === status
                  ? "bg-[#0F294A] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="sekbid-filter"
            className="text-xs font-semibold text-slate-600"
          >
            Sekbid:
          </label>
          <select
            id="sekbid-filter"
            value={selectedSekbid}
            onChange={(e) => setSelectedSekbid(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0F294A] focus:outline-none"
          >
            <option value="all">Semua Sekbid</option>
            {daftarSekbid.map((s) => (
              <option key={s.nomor} value={s.nomor}>
                {s.singkatan}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProker.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-600">
            Belum ada program kerja yang cocok dengan filter yang dipilih.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProker.map((proker) => (
            <article
              key={proker.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl"
            >
              {proker.imageUrl && (
                <div className="relative h-44 overflow-hidden bg-slate-100">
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-700">
                      {proker.sekbidNama}
                    </span>
                    <StatusBadge status={proker.status} />
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0F294A]">
                    {proker.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {proker.deskripsi}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-amber-600" />
                    {proker.jadwal}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    {proker.targetPeserta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

