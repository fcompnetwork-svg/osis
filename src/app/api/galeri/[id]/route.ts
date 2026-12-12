import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateDb } from "@/lib/db";
import type { GaleriItem } from "@/data/osisData";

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

  let found = false;
  const updated = await updateDb((current) => ({
    ...current,
    galeri: current.galeri.map((item) => {
      if (item.id !== id) return item;
      found = true;
      return {
        ...item,
        judul: body.judul!.trim(),
        kategori: body.kategori || item.kategori,
        tanggal: body.tanggal!.trim(),
        deskripsi: body.deskripsi!.trim(),
        ...(body.imageUrl ? { imageUrl: body.imageUrl } : {}),
      };
    }),
  }));

  if (!found) {
    return NextResponse.json(
      { error: "Item galeri tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, galeri: updated.galeri });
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
    galeri: current.galeri.filter((item) => item.id !== id),
  }));

  return NextResponse.json({ ok: true, galeri: updated.galeri });
}
