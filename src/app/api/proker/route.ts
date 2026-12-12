import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { daftarSekbid, type ProgramKerja, type ProkerStatus } from "@/data/osisData";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ proker: db.proker });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      judul?: string;
      sekbidNomor?: number;
      status?: ProkerStatus;
      jadwal?: string;
      deskripsi?: string;
      targetPeserta?: string;
      imageUrl?: string;
    };

    if (!body.judul?.trim() || !body.jadwal?.trim() || !body.deskripsi?.trim()) {
      return NextResponse.json(
        { error: "Judul, jadwal, dan deskripsi program kerja wajib diisi." },
        { status: 400 }
      );
    }

    const sekbidNomor = Number(body.sekbidNomor) || 1;
    const sekbid = daftarSekbid.find((s) => s.nomor === sekbidNomor);

    const newProker: ProgramKerja = {
      id: `proker-${crypto.randomUUID().slice(0, 8)}`,
      judul: body.judul.trim(),
      sekbidNomor,
      sekbidNama: sekbid ? sekbid.singkatan : `Sekbid ${sekbidNomor}`,
      status: body.status || "Direncanakan",
      jadwal: body.jadwal.trim(),
      deskripsi: body.deskripsi.trim(),
      targetPeserta: body.targetPeserta?.trim() || "Seluruh Siswa",
      ...(body.imageUrl?.trim() ? { imageUrl: body.imageUrl.trim() } : {}),
    };

    const updated = await updateDb((current) => ({
      ...current,
      proker: [newProker, ...current.proker],
    }));

    return NextResponse.json(
      { ok: true, item: newProker, proker: updated.proker },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan program kerja." },
      { status: 400 }
    );
  }
}

