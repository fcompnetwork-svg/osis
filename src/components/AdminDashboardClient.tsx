"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  ClipboardList,
  ExternalLink,
  LogOut,
  MessageSquare,
  Newspaper,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  UserCog,
  Users,
  X,
} from "lucide-react";
import type {
  BeritaItem,
  GaleriItem,
  PengurusInti,
  ProgramKerja,
  ProkerStatus,
  Sekbid,
} from "@/data/osisData";
import type {
  AgendaTerdekat,
  AspirasiRecord,
  AspirasiStatus,
  HeroCollageCard,
  OsisDatabase,
  OsisInfoData,
  PublicAdminUser,
  RunningTextConfig,
  StatistikTambahan,
  UserRole,
} from "@/lib/db";
import StatusBadge from "@/components/StatusBadge";

type TabType =
  | "aspirasi"
  | "berita"
  | "proker"
  | "galeri"
  | "identitas"
  | "pengurus"
  | "pengguna";

export default function AdminDashboardClient({
  username,
  initialData,
  initialUsers,
}: {
  username: string;
  initialData: OsisDatabase;
  initialUsers: PublicAdminUser[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("aspirasi");
  const [aspirasi, setAspirasi] = useState<AspirasiRecord[]>(
    initialData.aspirasi
  );
  const [berita, setBerita] = useState<BeritaItem[]>(initialData.berita);
  const [proker, setProker] = useState<ProgramKerja[]>(initialData.proker);
  const [galeri, setGaleri] = useState<GaleriItem[]>(initialData.galeri);
  const [info, setInfo] = useState<OsisInfoData>(initialData.info);
  const [misiText, setMisiText] = useState<string>(
    initialData.info.misi.join("\n")
  );
  const [statistik, setStatistik] = useState<StatistikTambahan>(
    initialData.statistik
  );
  const [heroCards, setHeroCards] = useState<HeroCollageCard[]>(
    initialData.heroCards
  );
  const [agendaTerdekat, setAgendaTerdekat] = useState<AgendaTerdekat>(
    initialData.agendaTerdekat
  );
  const [runningText, setRunningText] = useState<RunningTextConfig>(
    initialData.runningText
  );
  const [pengurusInti, setPengurusInti] = useState<PengurusInti[]>(
    initialData.pengurusInti
  );
  const [sekbid, setSekbid] = useState<Sekbid[]>(initialData.sekbid);
  const [users, setUsers] = useState<PublicAdminUser[]>(initialUsers);
  const [notice, setNotice] = useState<string | null>(null);

  // Form Pengguna
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userUsername, setUserUsername] = useState("");
  const [userNama, setUserNama] = useState("");
  const [userRole, setUserRole] = useState<UserRole>("Pengurus OSIS");
  const [userPassword, setUserPassword] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);

  // Form Berita
  const [editingBeritaSlug, setEditingBeritaSlug] = useState<string | null>(null);
  const [judulBerita, setJudulBerita] = useState("");
  const [kategoriBerita, setKategoriBerita] =
    useState<BeritaItem["kategori"]>("Kegiatan");
  const [penulisBerita, setPenulisBerita] = useState(
    "Sekbid 9 • Tim Publikasi OSIS"
  );
  const [ringkasanBerita, setRingkasanBerita] = useState("");
  const [kontenBerita, setKontenBerita] = useState("");
  const [fileBerita, setFileBerita] = useState<File | null>(null);
  const [uploadingBerita, setUploadingBerita] = useState(false);

  // Form Proker
  const [editingProkerId, setEditingProkerId] = useState<string | null>(null);
  const [judulProker, setJudulProker] = useState("");
  const [sekbidNomor, setSekbidNomor] = useState(1);
  const [statusProker, setStatusProker] =
    useState<ProkerStatus>("Direncanakan");
  const [jadwalProker, setJadwalProker] = useState("");
  const [targetProker, setTargetProker] = useState("Seluruh Siswa");
  const [deskripsiProker, setDeskripsiProker] = useState("");
  const [fileProker, setFileProker] = useState<File | null>(null);
  const [uploadingProker, setUploadingProker] = useState(false);

  // Form Galeri
  const [editingGaleriId, setEditingGaleriId] = useState<string | null>(null);
  const [judulGaleri, setJudulGaleri] = useState("");
  const [kategoriGaleri, setKategoriGaleri] =
    useState<GaleriItem["kategori"]>("Classmeeting");
  const [tanggalGaleri, setTanggalGaleri] = useState("");
  const [deskripsiGaleri, setDeskripsiGaleri] = useState("");
  const [fileGaleri, setFileGaleri] = useState<File | null>(null);
  const [uploadingGaleri, setUploadingGaleri] = useState(false);

  const baruCount = aspirasi.filter((a) => a.status === "Baru").length;
  const terlaksanaCount = proker.filter((p) => p.status === "Terlaksana").length;
  const berjalanCount = proker.filter((p) => p.status === "Berjalan").length;
  const rencanaCount = proker.filter((p) => p.status === "Direncanakan").length;
  const totalProkerSafe = proker.length || 1;
  const pctTerlaksana = Math.round((terlaksanaCount / totalProkerSafe) * 100);
  const pctBerjalan = Math.round((berjalanCount / totalProkerSafe) * 100);
  const pctRencana = Math.max(0, 100 - pctTerlaksana - pctBerjalan);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleUpdateAspirasiStatus(
    id: string,
    status: AspirasiStatus
  ) {
    const res = await fetch(`/api/aspirasi/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setAspirasi(data.aspirasi);
      setNotice("Status aspirasi berhasil diperbarui.");
    }
  }

  async function handleDeleteAspirasi(id: string) {
    const res = await fetch(`/api/aspirasi/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setAspirasi(data.aspirasi);
      setNotice("Aspirasi dihapus.");
    }
  }

  async function uploadPhoto(file: File): Promise<string | null> {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.error ?? "Gagal mengunggah foto.");
      return null;
    }
    return data.url as string;
  }

  function resetBeritaForm() {
    setEditingBeritaSlug(null);
    setJudulBerita("");
    setKategoriBerita("Kegiatan");
    setPenulisBerita("Sekbid 9 • Tim Publikasi OSIS");
    setRingkasanBerita("");
    setKontenBerita("");
    setFileBerita(null);
  }

  function startEditBerita(item: BeritaItem) {
    setEditingBeritaSlug(item.slug);
    setJudulBerita(item.judul);
    setKategoriBerita(item.kategori);
    setPenulisBerita(item.penulis);
    setRingkasanBerita(item.ringkasan);
    setKontenBerita(item.konten.join("\n\n"));
    setFileBerita(null);
  }

  async function handleSubmitBerita(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploadingBerita(true);
    try {
      let imageUrl: string | undefined;
      if (fileBerita) {
        const uploaded = await uploadPhoto(fileBerita);
        if (!uploaded) return;
        imageUrl = uploaded;
      }

      const isEdit = Boolean(editingBeritaSlug);
      const url = isEdit
        ? `/api/berita/${editingBeritaSlug}`
        : "/api/berita";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: judulBerita,
          kategori: kategoriBerita,
          penulis: penulisBerita,
          ringkasan: ringkasanBerita,
          konten: kontenBerita,
          ...(imageUrl ? { imageUrl } : {}),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setBerita(data.berita);
        resetBeritaForm();
        setNotice(
          isEdit
            ? "Berita berhasil diperbarui."
            : "Berita baru berhasil dipublikasikan."
        );
      }
    } finally {
      setUploadingBerita(false);
    }
  }

  async function handleDeleteBerita(slug: string) {
    const res = await fetch(`/api/berita/${slug}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setBerita(data.berita);
      if (editingBeritaSlug === slug) resetBeritaForm();
      setNotice("Berita berhasil dihapus.");
    }
  }

  function resetProkerForm() {
    setEditingProkerId(null);
    setJudulProker("");
    setSekbidNomor(1);
    setStatusProker("Direncanakan");
    setJadwalProker("");
    setTargetProker("Seluruh Siswa");
    setDeskripsiProker("");
    setFileProker(null);
  }

  function startEditProker(item: ProgramKerja) {
    setEditingProkerId(item.id);
    setJudulProker(item.judul);
    setSekbidNomor(item.sekbidNomor);
    setStatusProker(item.status);
    setJadwalProker(item.jadwal);
    setTargetProker(item.targetPeserta);
    setDeskripsiProker(item.deskripsi);
    setFileProker(null);
  }

  async function handleSubmitProker(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploadingProker(true);
    try {
      let imageUrl: string | undefined;
      if (fileProker) {
        const uploaded = await uploadPhoto(fileProker);
        if (!uploaded) return;
        imageUrl = uploaded;
      }

      const isEdit = Boolean(editingProkerId);
      const url = isEdit ? `/api/proker/${editingProkerId}` : "/api/proker";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: judulProker,
          sekbidNomor,
          status: statusProker,
          jadwal: jadwalProker,
          targetPeserta: targetProker,
          deskripsi: deskripsiProker,
          ...(imageUrl ? { imageUrl } : {}),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setProker(data.proker);
        resetProkerForm();
        setNotice(
          isEdit
            ? "Program kerja berhasil diperbarui."
            : "Program kerja baru berhasil ditambahkan."
        );
      }
    } finally {
      setUploadingProker(false);
    }
  }

  async function handleUpdateProkerStatus(id: string, status: ProkerStatus) {
    const res = await fetch(`/api/proker/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setProker(data.proker);
      setNotice("Status program kerja diperbarui.");
    }
  }

  async function handleDeleteProker(id: string) {
    const res = await fetch(`/api/proker/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setProker(data.proker);
      if (editingProkerId === id) resetProkerForm();
      setNotice("Program kerja dihapus.");
    }
  }

  function resetGaleriForm() {
    setEditingGaleriId(null);
    setJudulGaleri("");
    setKategoriGaleri("Classmeeting");
    setTanggalGaleri("");
    setDeskripsiGaleri("");
    setFileGaleri(null);
  }

  function startEditGaleri(item: GaleriItem) {
    setEditingGaleriId(item.id);
    setJudulGaleri(item.judul);
    setKategoriGaleri(item.kategori);
    setTanggalGaleri(item.tanggal);
    setDeskripsiGaleri(item.deskripsi);
    setFileGaleri(null);
  }

  async function handleSubmitGaleri(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploadingGaleri(true);
    try {
      let imageUrl: string | undefined;
      if (fileGaleri) {
        const formData = new FormData();
        formData.append("file", fileGaleri);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          setNotice(uploadData.error ?? "Gagal mengunggah foto.");
          return;
        }
        imageUrl = uploadData.url as string;
      }

      const isEdit = Boolean(editingGaleriId);
      const url = isEdit ? `/api/galeri/${editingGaleriId}` : "/api/galeri";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: judulGaleri,
          kategori: kategoriGaleri,
          tanggal: tanggalGaleri,
          deskripsi: deskripsiGaleri,
          ...(imageUrl ? { imageUrl } : {}),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setGaleri(data.galeri);
        resetGaleriForm();
        setNotice(
          isEdit
            ? "Data galeri berhasil diperbarui."
            : "Foto & item galeri baru berhasil ditambahkan."
        );
      }
    } finally {
      setUploadingGaleri(false);
    }
  }

  async function handleDeleteGaleri(id: string) {
    const res = await fetch(`/api/galeri/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setGaleri(data.galeri);
      setNotice("Item galeri dihapus.");
    }
  }

  async function handleUploadHeroImage(file: File | null) {
    if (!file) return;
    setUploadingHero(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error ?? "Gagal mengunggah gambar latar beranda.");
        return;
      }
      const nextInfo = { ...info, heroImageUrl: data.url as string };
      setInfo(nextInfo);
      const saveRes = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ info: nextInfo }),
      });
      if (saveRes.ok) {
        setNotice("Gambar latar beranda berhasil diunggah dan diterapkan.");
      }
    } finally {
      setUploadingHero(false);
    }
  }

  async function handleUploadHeroCardImage(index: number, file: File | null) {
    if (!file) return;
    setUploadingHero(true);
    try {
      const url = await uploadPhoto(file);
      if (!url) return;
      const nextCards = heroCards.map((c, idx) =>
        idx === index ? { ...c, imageUrl: url } : c
      );
      setHeroCards(nextCards);
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ heroCards: nextCards }),
      });
      if (res.ok) {
        setNotice("Foto kartu kolase beranda berhasil diunggah dan disimpan.");
      }
    } finally {
      setUploadingHero(false);
    }
  }

  async function handleSaveIdentitas(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSavingSettings(true);
    const misiLines = misiText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          info: { ...info, misi: misiLines },
          statistik,
          heroCards,
          agendaTerdekat,
          runningText,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setInfo(data.info);
        setStatistik(data.statistik);
        setHeroCards(data.heroCards);
        setAgendaTerdekat(data.agendaTerdekat);
        setRunningText(data.runningText);
        setNotice(
          "Identitas sekolah, running text, kolase beranda, visi-misi, dan statistik berhasil disimpan."
        );
      }
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleUploadPengurusPhoto(index: number, file: File | null) {
    if (!file) return;
    setSavingSettings(true);
    try {
      const url = await uploadPhoto(file);
      if (!url) return;
      const next = pengurusInti.map((item, idx) =>
        idx === index ? { ...item, imageUrl: url } : item
      );
      setPengurusInti(next);
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pengurusInti: next }),
      });
      if (res.ok) {
        setNotice("Foto pengurus inti berhasil diunggah dan disimpan.");
      }
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleUploadSekbidPhoto(index: number, file: File | null) {
    if (!file) return;
    setSavingSettings(true);
    try {
      const url = await uploadPhoto(file);
      if (!url) return;
      const next = sekbid.map((item, idx) =>
        idx === index ? { ...item, imageUrl: url } : item
      );
      setSekbid(next);
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sekbid: next }),
      });
      if (res.ok) {
        setNotice("Foto koordinator sekbid berhasil diunggah dan disimpan.");
      }
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSavePengurus(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pengurusInti,
          sekbid,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPengurusInti(data.pengurusInti);
        setSekbid(data.sekbid);
        setNotice("Data Pengurus Inti dan 10 Sekbid berhasil disimpan.");
      }
    } finally {
      setSavingSettings(false);
    }
  }

  function resetUserForm() {
    setEditingUserId(null);
    setUserUsername("");
    setUserNama("");
    setUserRole("Pengurus OSIS");
    setUserPassword("");
  }

  function startEditUser(u: PublicAdminUser) {
    setEditingUserId(u.id);
    setUserUsername(u.username);
    setUserNama(u.nama);
    setUserRole(u.role);
    setUserPassword("");
  }

  async function handleSubmitUser(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const isEdit = Boolean(editingUserId);
    const url = isEdit ? `/api/users/${editingUserId}` : "/api/users";
    const res = await fetch(url, {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(isEdit ? {} : { username: userUsername }),
        nama: userNama,
        role: userRole,
        ...(userPassword ? { password: userPassword } : {}),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.error ?? "Gagal menyimpan data pengguna.");
      return;
    }
    setUsers(data.users);
    resetUserForm();
    setNotice(
      isEdit
        ? "Data pengguna / password berhasil diperbarui."
        : "Pengguna baru berhasil ditambahkan."
    );
  }

  async function handleDeleteUser(id: string) {
    const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.error ?? "Gagal menghapus pengguna.");
      return;
    }
    setUsers(data.users);
    if (editingUserId === id) resetUserForm();
    setNotice("Pengguna berhasil dihapus.");
  }

  const navGroups: {
    group: string;
    items: {
      id: TabType;
      label: string;
      icon: typeof MessageSquare;
      badge?: number;
      highlight?: boolean;
    }[];
  }[] = [
    {
      group: "Konten & Layanan",
      items: [
        {
          id: "aspirasi",
          label: "Aspirasi Masuk",
          icon: MessageSquare,
          badge: baruCount > 0 ? baruCount : aspirasi.length,
          highlight: baruCount > 0,
        },
        { id: "berita", label: "Berita & Pengumuman", icon: Newspaper, badge: berita.length },
        { id: "proker", label: "Program Kerja", icon: ClipboardList, badge: proker.length },
        { id: "galeri", label: "Galeri Foto", icon: Camera, badge: galeri.length },
      ],
    },
    {
      group: "Pengaturan Web",
      items: [
        { id: "identitas", label: "Identitas & Visi Misi", icon: Settings },
        { id: "pengurus", label: "Pengurus & Sekbid", icon: Users },
        {
          id: "pengguna",
          label: "Pengguna & Akses",
          icon: UserCog,
          badge: users.length,
        },
      ],
    },
  ];

  const allTabs = navGroups.flatMap((g) => g.items);

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header Glass White-Blue */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white/70 p-6 shadow-[0_8px_32px_rgba(30,58,138,0.08)] backdrop-blur-xl sm:flex-row sm:items-center sm:p-7">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
            Portal Pengurus OSIS
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Dashboard Admin Spensa Keren
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Kelola seluruh data website • Masuk sebagai{" "}
            <span className="font-bold text-[#1E3A8A]">{username}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-2xl border border-blue-200/80 bg-white/80 px-4 py-2.5 text-xs font-bold text-[#1E3A8A] shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            Lihat Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-2.5 text-xs font-bold text-rose-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-100"
          >
            <LogOut className="h-4 w-4" />
            Keluar
          </button>
        </div>
      </div>

      {/* Ringkasan Glass Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="group rounded-2xl border border-blue-200/70 bg-gradient-to-br from-blue-50/80 via-white/75 to-indigo-50/70 p-4 shadow-[0_4px_24px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:from-blue-600 hover:to-[#1E3A8A] hover:shadow-xl">
          <p className="text-xs font-semibold text-slate-500 transition-colors group-hover:text-white/85">
            Total Aspirasi
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0F172A] transition-colors group-hover:text-white">
            {aspirasi.length}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-blue-600 transition-colors group-hover:text-white/85">
            Masukan siswa
          </p>
        </div>
        <div className="group rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white/75 to-orange-50/70 p-4 shadow-[0_4px_24px_rgba(245,158,11,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:from-amber-500 hover:to-orange-600 hover:shadow-xl">
          <p className="text-xs font-semibold text-amber-800 transition-colors group-hover:text-white/85">
            Aspirasi Baru
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-900 transition-colors group-hover:text-white">
            {baruCount}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-amber-700 transition-colors group-hover:text-white/85">
            Menunggu ditinjau
          </p>
        </div>
        <div className="group rounded-2xl border border-sky-200/70 bg-gradient-to-br from-sky-50/80 via-white/75 to-cyan-50/70 p-4 shadow-[0_4px_24px_rgba(14,165,233,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:from-sky-500 hover:to-blue-600 hover:shadow-xl">
          <p className="text-xs font-semibold text-sky-800 transition-colors group-hover:text-white/85">
            Total Berita
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0F172A] transition-colors group-hover:text-white">
            {berita.length}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-sky-600 transition-colors group-hover:text-white/85">
            Artikel terbit
          </p>
        </div>
        <div className="group rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/80 via-white/75 to-teal-50/70 p-4 shadow-[0_4px_24px_rgba(16,185,129,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:from-emerald-500 hover:to-teal-700 hover:shadow-xl">
          <p className="text-xs font-semibold text-emerald-800 transition-colors group-hover:text-white/85">
            Total Proker
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0F172A] transition-colors group-hover:text-white">
            {proker.length}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-emerald-600 transition-colors group-hover:text-white/85">
            {terlaksanaCount} terlaksana
          </p>
        </div>
      </div>

      {/* Grafik Mulus & Ringkasan Visual */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        {/* Smooth Area Chart */}
        <div className="rounded-3xl border border-white/80 bg-white/65 p-6 shadow-[0_8px_32px_rgba(30,58,138,0.06)] backdrop-blur-xl lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-[#0F172A]">
                Grafik Aktivitas &amp; Partisipasi Siswa
              </h2>
              <p className="text-xs text-slate-500">
                Tren aspirasi, publikasi berita, dan kegiatan 6 bulan terakhir
              </p>
            </div>
            <span className="rounded-full bg-blue-100/80 px-3 py-1 text-[11px] font-bold text-[#1E3A8A]">
              Semester Ganjil
            </span>
          </div>

          <div className="mt-4">
            <svg
              viewBox="0 0 520 150"
              className="h-36 w-full overflow-visible"
              aria-label="Grafik tren aktivitas OSIS"
            >
              <defs>
                <linearGradient id="blueGlassArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="30" x2="520" y2="30" stroke="#CBD5E1" strokeDasharray="4 4" strokeOpacity="0.6" />
              <line x1="0" y1="75" x2="520" y2="75" stroke="#CBD5E1" strokeDasharray="4 4" strokeOpacity="0.6" />
              <line x1="0" y1="120" x2="520" y2="120" stroke="#CBD5E1" strokeDasharray="4 4" strokeOpacity="0.6" />

              {/* Smooth Area */}
              <path
                d="M 10 105 C 70 105, 85 68, 120 68 C 155 68, 175 84, 215 58 C 255 32, 285 48, 320 42 C 360 35, 390 18, 425 24 C 460 30, 485 16, 510 14 L 510 125 L 10 125 Z"
                fill="url(#blueGlassArea)"
              />
              {/* Smooth Line */}
              <path
                d="M 10 105 C 70 105, 85 68, 120 68 C 155 68, 175 84, 215 58 C 255 32, 285 48, 320 42 C 360 35, 390 18, 425 24 C 460 30, 485 16, 510 14"
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Data Points */}
              {[
                { x: 10, y: 105, label: "Jul" },
                { x: 120, y: 68, label: "Agu" },
                { x: 215, y: 58, label: "Sep" },
                { x: 320, y: 42, label: "Okt" },
                { x: 425, y: 24, label: "Nov" },
                { x: 510, y: 14, label: "Des" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="5"
                    fill="#FFFFFF"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y="144"
                    textAnchor="middle"
                    className="fill-slate-500 text-[11px] font-semibold"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Smooth Donut Progress Chart */}
        <div className="flex flex-col justify-between rounded-3xl border border-white/80 bg-white/65 p-6 shadow-[0_8px_32px_rgba(30,58,138,0.06)] backdrop-blur-xl lg:col-span-5">
          <div>
            <h2 className="text-sm font-extrabold text-[#0F172A]">
              Realisasi Program Kerja
            </h2>
            <p className="text-xs text-slate-500">
              Distribusi status {proker.length} program kerja aktif
            </p>
          </div>

          <div className="mt-4 flex items-center gap-6">
            <div className="relative h-28 w-28 shrink-0">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="11"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={`${(pctTerlaksana + pctBerjalan) * 2.51} 251.2`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-extrabold text-[#0F172A]">
                  {pctTerlaksana + pctBerjalan}%
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  Aktif/Selesai
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Terlaksana
                </span>
                <span className="font-bold text-[#0F172A]">
                  {terlaksanaCount} ({pctTerlaksana}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  Berjalan
                </span>
                <span className="font-bold text-[#0F172A]">
                  {berjalanCount} ({pctBerjalan}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-slate-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  Direncanakan
                </span>
                <span className="font-bold text-[#0F172A]">
                  {rencanaCount} ({pctRencana}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {notice && (
        <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Mobile Navigation */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {allTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                activeTab === tab.id
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              {tab.badge !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    tab.highlight
                      ? "bg-[#F59E0B] text-[#0F172A]"
                      : activeTab === tab.id
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop Layout: Sidebar Menu + Main Content */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Menu Navigasi Admin"
            className="sticky top-24 space-y-6 rounded-3xl border border-white/80 bg-white/65 p-4 shadow-[0_8px_32px_rgba(30,58,138,0.06)] backdrop-blur-xl"
          >
            {navGroups.map((group) => (
              <div key={group.group}>
                <p className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  {group.group}
                </p>
                <div className="mt-2 space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white shadow-md shadow-blue-900/15"
                            : "text-slate-600 hover:bg-white/80 hover:text-[#1E3A8A]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              active ? "text-amber-300" : "text-slate-400"
                            }`}
                          />
                          {item.label}
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              item.highlight
                                ? "bg-[#F59E0B] text-[#0F172A]"
                                : active
                                  ? "bg-white/20 text-white"
                                  : "bg-blue-50 text-[#1E3A8A]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9">

      {/* Tab: Aspirasi */}
      {activeTab === "aspirasi" && (
        <div className="mt-6 space-y-4">
          {aspirasi.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Belum ada aspirasi masuk.
            </p>
          ) : (
            aspirasi.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#0F172A]">
                      {item.kategori}
                    </span>
                    <span className="ml-2 text-xs font-semibold text-slate-700">
                      {item.anonim
                        ? "Pengirim Anonim"
                        : `${item.nama} (${item.kelas})`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleUpdateAspirasiStatus(
                          item.id,
                          e.target.value as AspirasiStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800"
                    >
                      <option value="Baru">Baru</option>
                      <option value="Dibaca">Dibaca</option>
                      <option value="Ditindaklanjuti">Ditindaklanjuti</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDeleteAspirasi(item.id)}
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                      aria-label="Hapus aspirasi"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {item.pesan}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab: Berita */}
      {activeTab === "berita" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitBerita}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                {editingBeritaSlug ? (
                  <Pencil className="h-4 w-4 text-[#F59E0B]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#F59E0B]" />
                )}
                {editingBeritaSlug ? "Edit Berita" : "Tambah Berita Baru"}
              </h2>
              {editingBeritaSlug && (
                <button
                  type="button"
                  onClick={resetBeritaForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>
            <input
              type="text"
              required
              value={judulBerita}
              onChange={(e) => setJudulBerita(e.target.value)}
              placeholder="Judul berita atau pengumuman"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={kategoriBerita}
                onChange={(e) =>
                  setKategoriBerita(e.target.value as BeritaItem["kategori"])
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
              >
                <option value="Kegiatan">Kegiatan</option>
                <option value="Pengumuman">Pengumuman</option>
                <option value="Prestasi">Prestasi</option>
                <option value="Edukasi">Edukasi</option>
              </select>
              <input
                type="text"
                value={penulisBerita}
                onChange={(e) => setPenulisBerita(e.target.value)}
                placeholder="Penulis"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              required
              value={ringkasanBerita}
              onChange={(e) => setRingkasanBerita(e.target.value)}
              placeholder="Ringkasan singkat (1-2 kalimat)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Upload Foto Berita (opsional, maks. 5 MB)
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => setFileBerita(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
              />
            </div>
            <textarea
              rows={4}
              required
              value={kontenBerita}
              onChange={(e) => setKontenBerita(e.target.value)}
              placeholder="Isi berita lengkap (pisahkan paragraf dengan Enter)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={uploadingBerita}
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E3A8A] disabled:opacity-60"
            >
              {uploadingBerita
                ? "Mengunggah..."
                : editingBeritaSlug
                  ? "Simpan Perubahan Berita"
                  : "Publikasikan Berita"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {berita.map((item) => (
              <div
                key={item.slug}
                className={`flex items-start justify-between gap-4 rounded-2xl border bg-white p-4 shadow-sm ${
                  editingBeritaSlug === item.slug
                    ? "border-[#F59E0B] ring-1 ring-[#F59E0B]"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  {item.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.judul}
                      className="h-14 w-20 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <span className="text-xs font-bold text-amber-700">
                      {item.kategori} • {item.tanggal}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
                      {item.judul}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {item.ringkasan}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEditBerita(item)}
                    className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
                    aria-label="Edit berita"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBerita(item.slug)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    aria-label="Hapus berita"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Proker */}
      {activeTab === "proker" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitProker}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                {editingProkerId ? (
                  <Pencil className="h-4 w-4 text-[#F59E0B]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#F59E0B]" />
                )}
                {editingProkerId ? "Edit Program Kerja" : "Tambah Program Kerja"}
              </h2>
              {editingProkerId && (
                <button
                  type="button"
                  onClick={resetProkerForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>
            <input
              type="text"
              required
              value={judulProker}
              onChange={(e) => setJudulProker(e.target.value)}
              placeholder="Nama program kerja"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={sekbidNomor}
                onChange={(e) => setSekbidNomor(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
              >
                {sekbid.map((s) => (
                  <option key={s.nomor} value={s.nomor}>
                    {s.singkatan}
                  </option>
                ))}
              </select>
              <select
                value={statusProker}
                onChange={(e) =>
                  setStatusProker(e.target.value as ProkerStatus)
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
              >
                <option value="Direncanakan">Direncanakan</option>
                <option value="Berjalan">Berjalan</option>
                <option value="Terlaksana">Terlaksana</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={jadwalProker}
                onChange={(e) => setJadwalProker(e.target.value)}
                placeholder="Jadwal (mis. Mei 2027)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={targetProker}
                onChange={(e) => setTargetProker(e.target.value)}
                placeholder="Target peserta"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Upload Foto Program Kerja (opsional, maks. 5 MB)
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => setFileProker(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
              />
            </div>
            <textarea
              rows={3}
              required
              value={deskripsiProker}
              onChange={(e) => setDeskripsiProker(e.target.value)}
              placeholder="Deskripsi singkat program kerja"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={uploadingProker}
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E3A8A] disabled:opacity-60"
            >
              {uploadingProker
                ? "Mengunggah..."
                : editingProkerId
                  ? "Simpan Perubahan Proker"
                  : "Simpan Program Kerja"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {proker.map((item) => (
              <div
                key={item.id}
                className={`flex flex-wrap items-start justify-between gap-4 rounded-2xl border bg-white p-4 shadow-sm ${
                  editingProkerId === item.id
                    ? "border-[#F59E0B] ring-1 ring-[#F59E0B]"
                    : "border-slate-200"
                }`}
              >
                <div className="flex max-w-md items-start gap-3">
                  {item.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.judul}
                      className="h-14 w-20 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-700">
                        {item.sekbidNama}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
                      {item.judul}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{item.jadwal}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleUpdateProkerStatus(
                        item.id,
                        e.target.value as ProkerStatus
                      )
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold"
                  >
                    <option value="Direncanakan">Direncanakan</option>
                    <option value="Berjalan">Berjalan</option>
                    <option value="Terlaksana">Terlaksana</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => startEditProker(item)}
                    className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
                    aria-label="Edit proker"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProker(item.id)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    aria-label="Hapus proker"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Galeri */}
      {activeTab === "galeri" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitGaleri}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                {editingGaleriId ? (
                  <Pencil className="h-4 w-4 text-[#F59E0B]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#F59E0B]" />
                )}
                {editingGaleriId
                  ? "Edit Dokumentasi Galeri"
                  : "Tambah Dokumentasi Galeri"}
              </h2>
              {editingGaleriId && (
                <button
                  type="button"
                  onClick={resetGaleriForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>
            <input
              type="text"
              required
              value={judulGaleri}
              onChange={(e) => setJudulGaleri(e.target.value)}
              placeholder="Judul kegiatan"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={kategoriGaleri}
                onChange={(e) =>
                  setKategoriGaleri(e.target.value as GaleriItem["kategori"])
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
              >
                <option value="MPLS">MPLS</option>
                <option value="LDKS">LDKS</option>
                <option value="Classmeeting">Classmeeting</option>
                <option value="Adiwiyata">Adiwiyata</option>
                <option value="Peringatan Hari Besar">
                  Peringatan Hari Besar
                </option>
              </select>
              <input
                type="text"
                required
                value={tanggalGaleri}
                onChange={(e) => setTanggalGaleri(e.target.value)}
                placeholder="Tanggal (mis. 12 Des 2026)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {editingGaleriId
                  ? "Ganti Foto Kegiatan (opsional, maks. 5 MB)"
                  : "Upload Foto Kegiatan (JPG/PNG/WebP, maks. 5 MB)"}
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => setFileGaleri(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
              />
            </div>
            <textarea
              rows={3}
              required
              value={deskripsiGaleri}
              onChange={(e) => setDeskripsiGaleri(e.target.value)}
              placeholder="Deskripsi singkat kegiatan"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={uploadingGaleri}
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E3A8A] disabled:opacity-60"
            >
              {uploadingGaleri
                ? "Mengunggah..."
                : editingGaleriId
                  ? "Simpan Perubahan Galeri"
                  : "Simpan ke Galeri"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {galeri.map((item) => (
              <div
                key={item.id}
                className={`flex items-start justify-between gap-4 rounded-2xl border bg-white p-4 shadow-sm ${
                  editingGaleriId === item.id
                    ? "border-[#F59E0B] ring-1 ring-[#F59E0B]"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  {item.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.judul}
                      className="h-14 w-20 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <span className="text-xs font-bold text-blue-700">
                      {item.kategori} • {item.tanggal}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
                      {item.judul}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {item.deskripsi}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEditGaleri(item)}
                    className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
                    aria-label="Edit galeri"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGaleri(item.id)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    aria-label="Hapus galeri"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Identitas & Visi Misi */}
      {activeTab === "identitas" && (
        <form
          onSubmit={handleSaveIdentitas}
          className="mt-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Pengaturan Identitas Sekolah, Visi Misi &amp; Statistik
            </h2>
            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] shadow-sm hover:bg-amber-400 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingSettings ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Nama Sekolah
              </label>
              <input
                type="text"
                value={info.sekolah}
                onChange={(e) => setInfo({ ...info, sekolah: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                NPSN
              </label>
              <input
                type="text"
                value={info.npsn}
                onChange={(e) => setInfo({ ...info, npsn: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Periode Kepengurusan
              </label>
              <input
                type="text"
                value={info.periode}
                onChange={(e) => setInfo({ ...info, periode: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Nama Kabinet
              </label>
              <input
                type="text"
                value={info.kabinet}
                onChange={(e) => setInfo({ ...info, kabinet: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700">
                Tagline / Slogan
              </label>
              <input
                type="text"
                value={info.tagline}
                onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700">
                Alamat Sekolah
              </label>
              <input
                type="text"
                value={info.alamat}
                onChange={(e) => setInfo({ ...info, alamat: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Email Resmi OSIS
              </label>
              <input
                type="email"
                value={info.email}
                onChange={(e) => setInfo({ ...info, email: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Instagram OSIS
              </label>
              <input
                type="text"
                value={info.instagram}
                onChange={(e) =>
                  setInfo({ ...info, instagram: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Jam Sekretariat
              </label>
              <input
                type="text"
                value={info.jamSekretariat}
                onChange={(e) =>
                  setInfo({ ...info, jamSekretariat: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Statistik Ekstrakurikuler
              </label>
              <input
                type="text"
                value={statistik.ekstrakurikuler}
                onChange={(e) =>
                  setStatistik({
                    ...statistik,
                    ekstrakurikuler: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Statistik Prestasi Sekolah
              </label>
              <input
                type="text"
                value={statistik.prestasi}
                onChange={(e) =>
                  setStatistik({ ...statistik, prestasi: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Gambar Latar Belakang Beranda (Hero Transparan Kebiruan)
                </h3>
                <p className="text-xs text-slate-500">
                  Foto akan tampil transparan di belakang lapisan warna biru navy beranda.
                </p>
              </div>
              {info.heroImageUrl && (
                <button
                  type="button"
                  onClick={() => setInfo({ ...info, heroImageUrl: "" })}
                  className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Hapus Gambar
                </button>
              )}
            </div>
            {info.heroImageUrl && (
              <div className="space-y-2">
                <div className="relative h-32 overflow-hidden rounded-xl bg-[#0F172A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={info.heroImageUrl}
                    alt="Preview latar beranda"
                    style={{ objectPosition: info.heroImagePosition || "center" }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/75 via-[#172554]/70 to-[#1E3A8A]/65"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2 left-3 z-10 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Preview efek transparan kebiruan
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-bold text-slate-600">
                    Posisi Foto:
                  </label>
                  <select
                    value={info.heroImagePosition || "center"}
                    onChange={(e) =>
                      setInfo({ ...info, heroImagePosition: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <option value="center top">Atas (Fokus Wajah/Atas)</option>
                    <option value="center center">Tengah</option>
                    <option value="center bottom">Bawah</option>
                    <option value="left center">Kiri</option>
                    <option value="right center">Kanan</option>
                  </select>
                </div>
              </div>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={uploadingHero}
              onChange={(e) =>
                handleUploadHeroImage(e.target.files?.[0] ?? null)
              }
              className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Running Text Beranda (Teks Berjalan di Bawah Gambar)
                </h3>
                <p className="text-xs text-slate-500">
                  Teks berjalan untuk pengumuman singkat atau ucapan selamat datang.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={runningText.enabled}
                  onChange={(e) =>
                    setRunningText({
                      ...runningText,
                      enabled: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#1E3A8A]"
                />
                Aktifkan Running Text
              </label>
            </div>
            <input
              type="text"
              value={runningText.text}
              onChange={(e) =>
                setRunningText({ ...runningText, text: e.target.value })
              }
              placeholder="Tuliskan teks pengumuman berjalan..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                Kolase 3 Kartu Kegiatan Beranda &amp; Agenda Terdekat
              </h3>
              <p className="text-xs text-slate-500">
                Ubah teks atau unggah foto latar untuk 3 kartu kolase di sisi kanan beranda.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {heroCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                      Kartu {idx + 1}
                    </span>
                    {card.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imageUrl: "" };
                          setHeroCards(next);
                        }}
                        className="text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        Hapus Foto
                      </button>
                    )}
                  </div>
                  {card.imageUrl && (
                    <div className="space-y-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.imageUrl}
                        alt={card.judul}
                        style={{ objectPosition: card.imagePosition || "center" }}
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <select
                        value={card.imagePosition || "center"}
                        onChange={(e) => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imagePosition: e.target.value };
                          setHeroCards(next);
                        }}
                        aria-label={`Posisi foto kartu ${idx + 1}`}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        <option value="center top">Posisi: Atas (Fokus Wajah)</option>
                        <option value="center center">Posisi: Tengah</option>
                        <option value="center bottom">Posisi: Bawah</option>
                        <option value="left center">Posisi: Kiri</option>
                        <option value="right center">Posisi: Kanan</option>
                      </select>
                    </div>
                  )}
                  <input
                    type="text"
                    value={card.badge}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, badge: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Label badge (mis. MPLS 2026)"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={card.judul}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, judul: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Judul kartu"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                  />
                  {idx === 0 && (
                    <input
                      type="text"
                      value={card.subjudul ?? ""}
                      onChange={(e) => {
                        const next = [...heroCards];
                        next[idx] = { ...card, subjudul: e.target.value };
                        setHeroCards(next);
                      }}
                      placeholder="Subjudul singkat"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingHero}
                    onChange={(e) =>
                      handleUploadHeroCardImage(idx, e.target.files?.[0] ?? null)
                    }
                    className="block w-full text-[11px] text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-[#0F172A] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-3 border-t border-slate-200 pt-3 sm:grid-cols-3">
              <input
                type="text"
                value={agendaTerdekat.label}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    label: e.target.value,
                  })
                }
                placeholder="Label (mis. Agenda Terdekat)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold"
              />
              <input
                type="text"
                value={agendaTerdekat.judul}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    judul: e.target.value,
                  })
                }
                placeholder="Judul agenda terdekat"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={agendaTerdekat.keterangan}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    keterangan: e.target.value,
                  })
                }
                placeholder="Waktu & lokasi agenda"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Visi OSIS
              </label>
              <textarea
                rows={4}
                value={info.visi}
                onChange={(e) => setInfo({ ...info, visi: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Misi OSIS (1 baris per poin)
              </label>
              <textarea
                rows={4}
                value={misiText}
                onChange={(e) => setMisiText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <h3 className="text-sm font-bold text-[#0F172A]">
              Sambutan Ketua OSIS
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={info.sambutanKetua.nama}
                onChange={(e) =>
                  setInfo({
                    ...info,
                    sambutanKetua: {
                      ...info.sambutanKetua,
                      nama: e.target.value,
                    },
                  })
                }
                placeholder="Nama Ketua OSIS"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={info.sambutanKetua.jabatan}
                onChange={(e) =>
                  setInfo({
                    ...info,
                    sambutanKetua: {
                      ...info.sambutanKetua,
                      jabatan: e.target.value,
                    },
                  })
                }
                placeholder="Jabatan"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={info.sambutanKetua.kelas}
                onChange={(e) =>
                  setInfo({
                    ...info,
                    sambutanKetua: {
                      ...info.sambutanKetua,
                      kelas: e.target.value,
                    },
                  })
                }
                placeholder="Kelas"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
            <textarea
              rows={3}
              value={info.sambutanKetua.pesan}
              onChange={(e) =>
                setInfo({
                  ...info,
                  sambutanKetua: {
                    ...info.sambutanKetua,
                    pesan: e.target.value,
                  },
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
        </form>
      )}

      {/* Tab: Pengurus & Sekbid */}
      {activeTab === "pengurus" && (
        <form onSubmit={handleSavePengurus} className="mt-6 space-y-8">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                Kelola Pengurus Inti &amp; 10 Sekbid
              </h2>
              <p className="text-xs text-slate-500">
                Ubah nama, kelas, motto pengurus inti, maupun koordinator sekbid.
              </p>
            </div>
            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] shadow-sm hover:bg-amber-400 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingSettings ? "Menyimpan..." : "Simpan Semua"}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Gambar Latar Belakang Beranda (Hero Transparan Kebiruan)
                </h3>
                <p className="text-xs text-slate-500">
                  Foto akan tampil transparan di belakang lapisan warna biru navy beranda.
                </p>
              </div>
              {info.heroImageUrl && (
                <button
                  type="button"
                  onClick={() => setInfo({ ...info, heroImageUrl: "" })}
                  className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Hapus Gambar
                </button>
              )}
            </div>
            {info.heroImageUrl && (
              <div className="space-y-2">
                <div className="relative h-32 overflow-hidden rounded-xl bg-[#0F172A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={info.heroImageUrl}
                    alt="Preview latar beranda"
                    style={{ objectPosition: info.heroImagePosition || "center" }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/75 via-[#172554]/70 to-[#1E3A8A]/65"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2 left-3 z-10 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Preview efek transparan kebiruan
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-bold text-slate-600">
                    Posisi Foto:
                  </label>
                  <select
                    value={info.heroImagePosition || "center"}
                    onChange={(e) =>
                      setInfo({ ...info, heroImagePosition: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <option value="center top">Atas (Fokus Wajah/Atas)</option>
                    <option value="center center">Tengah</option>
                    <option value="center bottom">Bawah</option>
                    <option value="left center">Kiri</option>
                    <option value="right center">Kanan</option>
                  </select>
                </div>
              </div>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={uploadingHero}
              onChange={(e) =>
                handleUploadHeroImage(e.target.files?.[0] ?? null)
              }
              className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Running Text Beranda (Teks Berjalan di Bawah Gambar)
                </h3>
                <p className="text-xs text-slate-500">
                  Teks berjalan untuk pengumuman singkat atau ucapan selamat datang.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={runningText.enabled}
                  onChange={(e) =>
                    setRunningText({
                      ...runningText,
                      enabled: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#1E3A8A]"
                />
                Aktifkan Running Text
              </label>
            </div>
            <input
              type="text"
              value={runningText.text}
              onChange={(e) =>
                setRunningText({ ...runningText, text: e.target.value })
              }
              placeholder="Tuliskan teks pengumuman berjalan..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                Kolase 3 Kartu Kegiatan Beranda &amp; Agenda Terdekat
              </h3>
              <p className="text-xs text-slate-500">
                Ubah teks atau unggah foto latar untuk 3 kartu kolase di sisi kanan beranda.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {heroCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                      Kartu {idx + 1}
                    </span>
                    {card.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imageUrl: "" };
                          setHeroCards(next);
                        }}
                        className="text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        Hapus Foto
                      </button>
                    )}
                  </div>
                  {card.imageUrl && (
                    <div className="space-y-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.imageUrl}
                        alt={card.judul}
                        style={{ objectPosition: card.imagePosition || "center" }}
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <select
                        value={card.imagePosition || "center"}
                        onChange={(e) => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imagePosition: e.target.value };
                          setHeroCards(next);
                        }}
                        aria-label={`Posisi foto kartu ${idx + 1}`}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        <option value="center top">Posisi: Atas (Fokus Wajah)</option>
                        <option value="center center">Posisi: Tengah</option>
                        <option value="center bottom">Posisi: Bawah</option>
                        <option value="left center">Posisi: Kiri</option>
                        <option value="right center">Posisi: Kanan</option>
                      </select>
                    </div>
                  )}
                  <input
                    type="text"
                    value={card.badge}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, badge: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Label badge (mis. MPLS 2026)"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={card.judul}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, judul: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Judul kartu"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                  />
                  {idx === 0 && (
                    <input
                      type="text"
                      value={card.subjudul ?? ""}
                      onChange={(e) => {
                        const next = [...heroCards];
                        next[idx] = { ...card, subjudul: e.target.value };
                        setHeroCards(next);
                      }}
                      placeholder="Subjudul singkat"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingHero}
                    onChange={(e) =>
                      handleUploadHeroCardImage(idx, e.target.files?.[0] ?? null)
                    }
                    className="block w-full text-[11px] text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-[#0F172A] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-3 border-t border-slate-200 pt-3 sm:grid-cols-3">
              <input
                type="text"
                value={agendaTerdekat.label}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    label: e.target.value,
                  })
                }
                placeholder="Label (mis. Agenda Terdekat)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold"
              />
              <input
                type="text"
                value={agendaTerdekat.judul}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    judul: e.target.value,
                  })
                }
                placeholder="Judul agenda terdekat"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={agendaTerdekat.keterangan}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    keterangan: e.target.value,
                  })
                }
                placeholder="Waktu & lokasi agenda"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {pengurusInti.map((p, idx) => (
              <div
                key={p.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {p.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.imageUrl}
                        alt={p.nama}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
                      />
                    )}
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      {p.jabatan}
                    </p>
                  </div>
                  {p.imageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...pengurusInti];
                        next[idx] = { ...p, imageUrl: "" };
                        setPengurusInti(next);
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={p.nama}
                    onChange={(e) => {
                      const next = [...pengurusInti];
                      next[idx] = { ...p, nama: e.target.value };
                      setPengurusInti(next);
                    }}
                    placeholder="Nama"
                    className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={p.kelas}
                    onChange={(e) => {
                      const next = [...pengurusInti];
                      next[idx] = { ...p, kelas: e.target.value };
                      setPengurusInti(next);
                    }}
                    placeholder="Kelas"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={p.motto}
                  onChange={(e) => {
                    const next = [...pengurusInti];
                    next[idx] = { ...p, motto: e.target.value };
                    setPengurusInti(next);
                  }}
                  placeholder="Motto"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={savingSettings}
                  onChange={(e) =>
                    handleUploadPengurusPhoto(idx, e.target.files?.[0] ?? null)
                  }
                  className="block w-full text-[11px] text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-[#0F172A] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                />
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Gambar Latar Belakang Beranda (Hero Transparan Kebiruan)
                </h3>
                <p className="text-xs text-slate-500">
                  Foto akan tampil transparan di belakang lapisan warna biru navy beranda.
                </p>
              </div>
              {info.heroImageUrl && (
                <button
                  type="button"
                  onClick={() => setInfo({ ...info, heroImageUrl: "" })}
                  className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  Hapus Gambar
                </button>
              )}
            </div>
            {info.heroImageUrl && (
              <div className="space-y-2">
                <div className="relative h-32 overflow-hidden rounded-xl bg-[#0F172A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={info.heroImageUrl}
                    alt="Preview latar beranda"
                    style={{ objectPosition: info.heroImagePosition || "center" }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/75 via-[#172554]/70 to-[#1E3A8A]/65"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2 left-3 z-10 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Preview efek transparan kebiruan
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-bold text-slate-600">
                    Posisi Foto:
                  </label>
                  <select
                    value={info.heroImagePosition || "center"}
                    onChange={(e) =>
                      setInfo({ ...info, heroImagePosition: e.target.value })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <option value="center top">Atas (Fokus Wajah/Atas)</option>
                    <option value="center center">Tengah</option>
                    <option value="center bottom">Bawah</option>
                    <option value="left center">Kiri</option>
                    <option value="right center">Kanan</option>
                  </select>
                </div>
              </div>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={uploadingHero}
              onChange={(e) =>
                handleUploadHeroImage(e.target.files?.[0] ?? null)
              }
              className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-[#0F172A] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E3A8A]"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Running Text Beranda (Teks Berjalan di Bawah Gambar)
                </h3>
                <p className="text-xs text-slate-500">
                  Teks berjalan untuk pengumuman singkat atau ucapan selamat datang.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={runningText.enabled}
                  onChange={(e) =>
                    setRunningText({
                      ...runningText,
                      enabled: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#1E3A8A]"
                />
                Aktifkan Running Text
              </label>
            </div>
            <input
              type="text"
              value={runningText.text}
              onChange={(e) =>
                setRunningText({ ...runningText, text: e.target.value })
              }
              placeholder="Tuliskan teks pengumuman berjalan..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                Kolase 3 Kartu Kegiatan Beranda &amp; Agenda Terdekat
              </h3>
              <p className="text-xs text-slate-500">
                Ubah teks atau unggah foto latar untuk 3 kartu kolase di sisi kanan beranda.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {heroCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                      Kartu {idx + 1}
                    </span>
                    {card.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imageUrl: "" };
                          setHeroCards(next);
                        }}
                        className="text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        Hapus Foto
                      </button>
                    )}
                  </div>
                  {card.imageUrl && (
                    <div className="space-y-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.imageUrl}
                        alt={card.judul}
                        style={{ objectPosition: card.imagePosition || "center" }}
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <select
                        value={card.imagePosition || "center"}
                        onChange={(e) => {
                          const next = [...heroCards];
                          next[idx] = { ...card, imagePosition: e.target.value };
                          setHeroCards(next);
                        }}
                        aria-label={`Posisi foto kartu ${idx + 1}`}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        <option value="center top">Posisi: Atas (Fokus Wajah)</option>
                        <option value="center center">Posisi: Tengah</option>
                        <option value="center bottom">Posisi: Bawah</option>
                        <option value="left center">Posisi: Kiri</option>
                        <option value="right center">Posisi: Kanan</option>
                      </select>
                    </div>
                  )}
                  <input
                    type="text"
                    value={card.badge}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, badge: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Label badge (mis. MPLS 2026)"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={card.judul}
                    onChange={(e) => {
                      const next = [...heroCards];
                      next[idx] = { ...card, judul: e.target.value };
                      setHeroCards(next);
                    }}
                    placeholder="Judul kartu"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                  />
                  {idx === 0 && (
                    <input
                      type="text"
                      value={card.subjudul ?? ""}
                      onChange={(e) => {
                        const next = [...heroCards];
                        next[idx] = { ...card, subjudul: e.target.value };
                        setHeroCards(next);
                      }}
                      placeholder="Subjudul singkat"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingHero}
                    onChange={(e) =>
                      handleUploadHeroCardImage(idx, e.target.files?.[0] ?? null)
                    }
                    className="block w-full text-[11px] text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-[#0F172A] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-3 border-t border-slate-200 pt-3 sm:grid-cols-3">
              <input
                type="text"
                value={agendaTerdekat.label}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    label: e.target.value,
                  })
                }
                placeholder="Label (mis. Agenda Terdekat)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold"
              />
              <input
                type="text"
                value={agendaTerdekat.judul}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    judul: e.target.value,
                  })
                }
                placeholder="Judul agenda terdekat"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={agendaTerdekat.keterangan}
                onChange={(e) =>
                  setAgendaTerdekat({
                    ...agendaTerdekat,
                    keterangan: e.target.value,
                  })
                }
                placeholder="Waktu & lokasi agenda"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {sekbid.map((s, idx) => (
              <div
                key={s.nomor}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {s.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={s.imageUrl}
                        alt={s.koordinator}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
                      />
                    )}
                    <p className="text-xs font-bold text-[#1E3A8A]">
                      {s.singkatan}
                    </p>
                  </div>
                  {s.imageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...sekbid];
                        next[idx] = { ...s, imageUrl: "" };
                        setSekbid(next);
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={s.koordinator}
                    onChange={(e) => {
                      const next = [...sekbid];
                      next[idx] = { ...s, koordinator: e.target.value };
                      setSekbid(next);
                    }}
                    placeholder="Koordinator"
                    className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={s.kelas}
                    onChange={(e) => {
                      const next = [...sekbid];
                      next[idx] = { ...s, kelas: e.target.value };
                      setSekbid(next);
                    }}
                    placeholder="Kelas"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={s.deskripsi}
                  onChange={(e) => {
                    const next = [...sekbid];
                    next[idx] = { ...s, deskripsi: e.target.value };
                    setSekbid(next);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={savingSettings}
                  onChange={(e) =>
                    handleUploadSekbidPhoto(idx, e.target.files?.[0] ?? null)
                  }
                  className="block w-full text-[11px] text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-[#0F172A] file:px-2.5 file:py-1 file:text-[11px] file:font-bold file:text-white"
                />
              </div>
            ))}
          </div>
        </form>
      )}

      {/* Tab: Pengguna & Akses */}
      {activeTab === "pengguna" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitUser}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                {editingUserId ? (
                  <Pencil className="h-4 w-4 text-[#F59E0B]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#F59E0B]" />
                )}
                {editingUserId ? "Edit Pengguna" : "Tambah Pengguna Baru"}
              </h2>
              {editingUserId && (
                <button
                  type="button"
                  onClick={resetUserForm}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Username Login
              </label>
              <input
                type="text"
                required
                disabled={Boolean(editingUserId)}
                value={userUsername}
                onChange={(e) => setUserUsername(e.target.value)}
                placeholder="Contoh: sekretaris_osis"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={userNama}
                onChange={(e) => setUserNama(e.target.value)}
                placeholder="Contoh: Dinda Kirana Sari"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Peran / Hak Akses
              </label>
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as UserRole)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold"
              >
                <option value="Pengurus OSIS">Pengurus OSIS</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                {editingUserId
                  ? "Password Baru (kosongkan jika tidak diubah)"
                  : "Password (minimal 6 karakter)"}
              </label>
              <input
                type="password"
                required={!editingUserId}
                minLength={editingUserId ? undefined : 6}
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E3A8A]"
            >
              {editingUserId ? "Simpan Perubahan Pengguna" : "Tambah Pengguna"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {users.map((u) => {
              const isSelf = u.username.toLowerCase() === username.toLowerCase();
              return (
                <div
                  key={u.id}
                  className={`flex items-center justify-between gap-4 rounded-2xl border bg-white p-4 shadow-sm ${
                    editingUserId === u.id
                      ? "border-[#F59E0B] ring-1 ring-[#F59E0B]"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                        {u.role}
                      </span>
                      {isSelf && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                          Akun Anda
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
                      {u.nama}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Username: <span className="font-semibold">{u.username}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEditUser(u)}
                      className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
                      aria-label="Edit pengguna"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {!isSelf && (
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(u.id)}
                        className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                        aria-label="Hapus pengguna"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
}
