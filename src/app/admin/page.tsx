import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";
import AdminDashboardClient from "@/components/AdminDashboardClient";

async function AdminContent() {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  const db = await readDb();
  const publicUsers = db.users.map((u) => ({
    id: u.id,
    username: u.username,
    nama: u.nama,
    role: u.role,
    createdAt: u.createdAt,
  }));
  return (
    <AdminDashboardClient
      username={session.username}
      initialData={db}
      initialUsers={publicUsers}
    />
  );
}

export default function AdminPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/75 to-sky-100/70">
      <div
        className="pointer-events-none fixed -top-32 -left-32 h-96 w-96 rounded-full bg-blue-300/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-sky-300/25 blur-3xl"
        aria-hidden="true"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="h-80 animate-pulse rounded-3xl bg-white/60 backdrop-blur-xl" />
          </div>
        }
      >
        <AdminContent />
      </Suspense>
    </div>
  );
}

