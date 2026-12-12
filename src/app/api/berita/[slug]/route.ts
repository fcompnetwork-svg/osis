import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateDb } from "@/lib/db";
import type { BeritaItem } from "@/data/osisData";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const body = (await request.json()) as {
    judul?: string;
    kategori?: BeritaItem["kategori"];
    penulis?: string;
    ringkasan?: string;
    konten?: string;
    imageUrl?: string;
  };

  if (!body.judul?.trim() || !body.ringkasan?.trim() || !body.konten?.trim()) {
    return NextResponse.json(
      { error: "Judul, ringkasan, dan isi berita wajib diisi." },
      { status: 400 }
    );
  }

  const paragraphs = body.konten
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  let found = false;
  const updated = await updateDb((current) => ({
    ...current,
    berita: current.berita.map((item) => {
      if (item.slug !== slug) return item;
      found = true;
      return {
        ...item,
        judul: body.judul!.trim(),
        kategori: body.kategori || item.kategori,
        penulis: body.penulis?.trim() || item.penulis,
        ringkasan: body.ringkasan!.trim(),
        konten: paragraphs.length > 0 ? paragraphs : [body.konten!.trim()],
        ...(body.imageUrl ? { imageUrl: body.imageUrl } : {}),
      };
    }),
  }));

  if (!found) {
    return NextResponse.json(
      { error: "Berita tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, berita: updated.berita });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const updated = await updateDb((current) => ({
    ...current,
    berita: current.berita.filter((item) => item.slug !== slug),
  }));

  return NextResponse.json({ ok: true, berita: updated.berita });
}
