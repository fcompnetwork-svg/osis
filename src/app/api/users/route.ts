import crypto from "node:crypto";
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

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ users: toPublicUsers(db.users) });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      username?: string;
      nama?: string;
      role?: UserRole;
      password?: string;
    };

    const username = body.username?.trim().toLowerCase();
    const nama = body.nama?.trim();
    const password = body.password ?? "";
    const role: UserRole =
      body.role === "Super Admin" ? "Super Admin" : "Pengurus OSIS";

    if (!username || !/^[a-z0-9_.-]{3,30}$/.test(username)) {
      return NextResponse.json(
        {
          error:
            "Username minimal 3 karakter (huruf kecil, angka, titik, atau underscore).",
        },
        { status: 400 }
      );
    }

    if (!nama) {
      return NextResponse.json(
        { error: "Nama lengkap pengguna wajib diisi." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const current = await readDb();
    if (current.users.some((u) => u.username.toLowerCase() === username)) {
      return NextResponse.json(
        { error: "Username sudah terdaftar." },
        { status: 409 }
      );
    }

    const newUser: AdminUserRecord = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      username,
      nama,
      role,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    const updated = await updateDb((db) => ({
      ...db,
      users: [...db.users, newUser],
    }));

    return NextResponse.json(
      { ok: true, users: toPublicUsers(updated.users) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan pengguna." },
      { status: 400 }
    );
  }
}

