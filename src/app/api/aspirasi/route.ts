import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb, updateDb, type AspirasiRecord } from "@/lib/db";

export interface AspirasiPayload {
  anonim: boolean;
  nama?: string;
  kelas?: string;
  kategori: string;
  pesan: string;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDb();
  return NextResponse.json({ aspirasi: db.aspirasi });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AspirasiPayload>;

    if (!body.pesan || body.pesan.trim().length < 10) {
      return NextResponse.json(
        { error: "Pesan aspirasi minimal 10 karakter." },
        { status: 400 }
      );
    }

    if (!body.anonim && (!body.nama?.trim() || !body.kelas?.trim())) {
      return NextResponse.json(
        { error: "Nama dan kelas wajib diisi jika tidak memilih mode anonim." },
        { status: 400 }
      );
    }

    const record: AspirasiRecord = {
      id: `asp-${crypto.randomUUID().slice(0, 8)}`,
      anonim: Boolean(body.anonim),
      nama: body.anonim ? "Anonim" : body.nama!.trim(),
      kelas: body.anonim ? "-" : body.kelas!.trim(),
      kategori: body.kategori?.trim() || "Lainnya",
      pesan: body.pesan.trim(),
      status: "Baru",
      createdAt: new Date().toISOString(),
    };

    await updateDb((current) => ({
      ...current,
      aspirasi: [record, ...current.aspirasi],
    }));

    return NextResponse.json(
      {
        ok: true,
        message: "Aspirasi berhasil diterima oleh tim OSIS SMPN 1 Sampang.",
        id: record.id,
        receivedAt: record.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Format data tidak valid." },
      { status: 400 }
    );
  }
}
