import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { GaleriItem } from "@/data/osisData";

const gradients = [
  "from-blue-700 via-blue-800 to-slate-900",
  "from-amber-500 via-orange-600 to-rose-700",
  "from-emerald-600 via-teal-700 to-slate-800",
  "from-indigo-600 via-blue-700 to-slate-800",
  "from-sky-500 via-cyan-600 to-blue-800",
];

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ galeri: db.galeri });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      judul?: string;
      kategori?: GaleriItem["kategori"];
      tanggal?: string;
      deskripsi?: string;
      imageUrl?: string;
    };

    if (!body.judul?.trim() || !body.tanggal?.trim() || !body.deskripsi?.trim()) {
      return NextResponse.json(
        { error: "Judul, tanggal, dan deskripsi galeri wajib diisi." },
        { status: 400 }
      );
    }

    const item: GaleriItem = {
      id: `gal-${crypto.randomUUID().slice(0, 8)}`,
      judul: body.judul.trim(),
      kategori: body.kategori || "Classmeeting",
      tanggal: body.tanggal.trim(),
      deskripsi: body.deskripsi.trim(),
      gradient: gradients[Math.floor(Math.random() * gradients.length)],
      ...(body.imageUrl?.trim() ? { imageUrl: body.imageUrl.trim() } : {}),
    };

    const updated = await updateDb((current) => ({
      ...current,
      galeri: [item, ...current.galeri],
    }));

    return NextResponse.json(
      { ok: true, item, galeri: updated.galeri },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan item galeri." },
      { status: 400 }
    );
  }
}

