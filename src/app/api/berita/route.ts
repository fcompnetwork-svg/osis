import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { BeritaItem } from "@/data/osisData";

const accentColors = [
  "from-blue-600 to-indigo-700",
  "from-amber-500 to-orange-600",
  "from-emerald-600 to-teal-700",
  "from-sky-600 to-blue-700",
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 70);
}

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ berita: db.berita });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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

    const baseSlug = slugify(body.judul);
    const tanggal = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());

    const paragraphs = body.konten
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newItem: BeritaItem = {
      slug: `${baseSlug}-${Date.now().toString(36)}`,
      judul: body.judul.trim(),
      kategori: body.kategori || "Kegiatan",
      tanggal,
      penulis: body.penulis?.trim() || "Admin OSIS Spensa",
      ringkasan: body.ringkasan.trim(),
      konten: paragraphs.length > 0 ? paragraphs : [body.konten.trim()],
      accentColor: accentColors[Math.floor(Math.random() * accentColors.length)],
      ...(body.imageUrl?.trim() ? { imageUrl: body.imageUrl.trim() } : {}),
    };

    const updated = await updateDb((current) => ({
      ...current,
      berita: [newItem, ...current.berita],
    }));

    return NextResponse.json(
      { ok: true, item: newItem, berita: updated.berita },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses data berita." },
      { status: 400 }
    );
  }
}

