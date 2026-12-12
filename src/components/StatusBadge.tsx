import type { ProkerStatus } from "@/data/osisData";

const statusStyles: Record<ProkerStatus, string> = {
  Terlaksana: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
  Berjalan: "bg-sky-50 text-sky-700 ring-1 ring-sky-600/20",
  Direncanakan: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
};

export default function StatusBadge({ status }: { status: ProkerStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

