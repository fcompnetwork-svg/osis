import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateDb, type AspirasiStatus } from "@/lib/db";

const allowedStatuses: AspirasiStatus[] = ["Baru", "Dibaca", "Ditindaklanjuti"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as { status?: AspirasiStatus };

  if (!body.status || !allowedStatuses.includes(body.status)) {
    return NextResponse.json(
      { error: "Status aspirasi tidak valid." },
      { status: 400 }
    );
  }

  let found = false;
  const updated = await updateDb((current) => {
    const nextAspirasi = current.aspirasi.map((item) => {
      if (item.id === id) {
        found = true;
        return { ...item, status: body.status! };
      }
      return item;
    });
    return { ...current, aspirasi: nextAspirasi };
  });

  if (!found) {
    return NextResponse.json(
      { error: "Aspirasi tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, aspirasi: updated.aspirasi });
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
    aspirasi: current.aspirasi.filter((item) => item.id !== id),
  }));

  return NextResponse.json({ ok: true, aspirasi: updated.aspirasi });
}

