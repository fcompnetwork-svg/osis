import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  readDb,
  updateDb,
  type AgendaTerdekat,
  type HeroCollageCard,
  type OsisInfoData,
  type RunningTextConfig,
  type StatistikTambahan,
} from "@/lib/db";
import type { PengurusInti, Sekbid } from "@/data/osisData";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    info: db.info,
    statistik: db.statistik,
    heroCards: db.heroCards,
    agendaTerdekat: db.agendaTerdekat,
    runningText: db.runningText,
    pengurusInti: db.pengurusInti,
    sekbid: db.sekbid,
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      info?: Partial<OsisInfoData>;
      statistik?: Partial<StatistikTambahan>;
      heroCards?: HeroCollageCard[];
      agendaTerdekat?: Partial<AgendaTerdekat>;
      runningText?: Partial<RunningTextConfig>;
      pengurusInti?: PengurusInti[];
      sekbid?: Sekbid[];
    };

    const updated = await updateDb((current) => ({
      ...current,
      info: body.info
        ? {
            ...current.info,
            ...body.info,
            sambutanKetua: body.info.sambutanKetua
              ? { ...current.info.sambutanKetua, ...body.info.sambutanKetua }
              : current.info.sambutanKetua,
            misi: Array.isArray(body.info.misi)
              ? body.info.misi
              : current.info.misi,
          }
        : current.info,
      statistik: body.statistik
        ? { ...current.statistik, ...body.statistik }
        : current.statistik,
      heroCards: Array.isArray(body.heroCards)
        ? body.heroCards
        : current.heroCards,
      agendaTerdekat: body.agendaTerdekat
        ? { ...current.agendaTerdekat, ...body.agendaTerdekat }
        : current.agendaTerdekat,
      runningText: body.runningText
        ? { ...current.runningText, ...body.runningText }
        : current.runningText,
      pengurusInti: Array.isArray(body.pengurusInti)
        ? body.pengurusInti
        : current.pengurusInti,
      sekbid: Array.isArray(body.sekbid) ? body.sekbid : current.sekbid,
    }));

    return NextResponse.json({
      ok: true,
      info: updated.info,
      statistik: updated.statistik,
      heroCards: updated.heroCards,
      agendaTerdekat: updated.agendaTerdekat,
      runningText: updated.runningText,
      pengurusInti: updated.pengurusInti,
      sekbid: updated.sekbid,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan pengaturan." },
      { status: 400 }
    );
  }
}

