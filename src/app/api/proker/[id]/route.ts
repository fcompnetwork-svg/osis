import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateDb } from "@/lib/db";
import type { ProkerStatus } from "@/data/osisData";

const allowedStatuses: ProkerStatus[] = [
  "Direncanakan",
  "Berjalan",
  "Terlaksana",
];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as {
    judul?: string;
    sekbidNomor?: number;
    status?: ProkerStatus;
    jadwal?: string;
    targetPeserta?: string;
    deskripsi?: string;
    imageUrl?: string;
  };

  if (body.status && !allowedStatuses.includes(body.status)) {
    return NextResponse.json(
      { error: "Status program kerja tidak valid." },
      { status: 400 }
    );
  }

  let found = false;
  const updated = await updateDb((current) => {
    const nextProker = current.proker.map((item) => {
      if (item.id !== id) return item;
      found = true;
      const sekbidNomor =
        body.sekbidNomor !== undefined ? Number(body.sekbidNomor) : item.sekbidNomor;
      const matchedSekbid = current.sekbid.find((s) => s.nomor === sekbidNomor);

      return {
        ...item,
        judul: body.judul?.trim() || item.judul,
        sekbidNomor,
        sekbidNama: matchedSekbid ? matchedSekbid.singkatan : item.sekbidNama,
        status: body.status || item.status,
        jadwal: body.jadwal?.trim() || item.jadwal,
        targetPeserta: body.targetPeserta?.trim() || item.targetPeserta,
        deskripsi: body.deskripsi?.trim() || item.deskripsi,
        ...(body.imageUrl ? { imageUrl: body.imageUrl } : {}),
      };
    });
    return { ...current, proker: nextProker };
  });

  if (!found) {
    return NextResponse.json(
      { error: "Program kerja tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, proker: updated.proker });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const updated = await updateDb((current) => ({
    ...current,
    proker: current.proker.filter((item) => item.id !== id),
  }));

  return NextResponse.json({ ok: true, proker: updated.proker });
}
