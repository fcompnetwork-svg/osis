import { NextResponse } from "next/server";
import { getAdminSession, hashPassword } from "@/lib/auth";
import {
  readDb,
  updateDb,
  type AdminUserRecord,
  type PublicAdminUser,
  type UserRole,
} from "@/lib/db";

function toPublicUsers(users: AdminUserRecord[]): PublicAdminUser[] {
  return users.map((u) => ({
    id: u.id,
    username: u.username,
    nama: u.nama,
    role: u.role,
    createdAt: u.createdAt,
  }));
}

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
    nama?: string;
    role?: UserRole;
    password?: string;
  };

  if (body.password && body.password.length < 6) {
    return NextResponse.json(
      { error: "Password baru minimal 6 karakter." },
      { status: 400 }
    );
  }

  let found = false;
  const updated = await updateDb((db) => ({
    ...db,
    users: db.users.map((u) => {
      if (u.id !== id) return u;
      found = true;
      return {
        ...u,
        nama: body.nama?.trim() || u.nama,
        role:
          body.role === "Super Admin" || body.role === "Pengurus OSIS"
            ? body.role
            : u.role,
        ...(body.password ? { passwordHash: hashPassword(body.password) } : {}),
      };
    }),
  }));

  if (!found) {
    return NextResponse.json(
      { error: "Pengguna tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, users: toPublicUsers(updated.users) });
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
  const current = await readDb();
  const target = current.users.find((u) => u.id === id);

  if (!target) {
    return NextResponse.json(
      { error: "Pengguna tidak ditemukan." },
      { status: 404 }
    );
  }

  if (target.username.toLowerCase() === session.username.toLowerCase()) {
    return NextResponse.json(
      { error: "Tidak dapat menghapus akun yang sedang digunakan." },
      { status: 400 }
    );
  }

  if (current.users.length <= 1) {
    return NextResponse.json(
      { error: "Minimal harus ada 1 akun admin aktif." },
      { status: 400 }
    );
  }

  const updated = await updateDb((db) => ({
    ...db,
    users: db.users.filter((u) => u.id !== id),
  }));

  return NextResponse.json({ ok: true, users: toPublicUsers(updated.users) });
}

