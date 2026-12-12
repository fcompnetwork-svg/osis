import { promises as fs } from "node:fs";
import path from "node:path";
import { getAdminCredentials, hashPassword } from "@/lib/auth";
import {
  daftarBerita,
  daftarGaleri,
  daftarProker,
  daftarSekbid,
  osisInfo,
  pengurusInti,
  type BeritaItem,
  type GaleriItem,
  type PengurusInti,
  type ProgramKerja,
  type Sekbid,
} from "@/data/osisData";

export type AspirasiStatus = "Baru" | "Dibaca" | "Ditindaklanjuti";

export interface AspirasiRecord {
  id: string;
  anonim: boolean;
  nama: string;
  kelas: string;
  kategori: string;
  pesan: string;
  status: AspirasiStatus;
  createdAt: string;
}

export type OsisInfoData = typeof osisInfo;

export interface StatistikTambahan {
  ekstrakurikuler: string;
  prestasi: string;
}

export interface HeroCollageCard {
  id: string;
  badge: string;
  judul: string;
  subjudul?: string;
  imageUrl?: string;
  imagePosition?: string;
}

export interface AgendaTerdekat {
  label: string;
  judul: string;
  keterangan: string;
}

export interface RunningTextConfig {
  enabled: boolean;
  text: string;
}

export type UserRole = "Super Admin" | "Pengurus OSIS";

export interface AdminUserRecord {
  id: string;
  username: string;
  nama: string;
  role: UserRole;
  passwordHash: string;
  createdAt: string;
}

export type PublicAdminUser = Omit<AdminUserRecord, "passwordHash">;

export interface OsisDatabase {
  info: OsisInfoData;
  statistik: StatistikTambahan;
  heroCards: HeroCollageCard[];
  agendaTerdekat: AgendaTerdekat;
  runningText: RunningTextConfig;
  pengurusInti: PengurusInti[];
  sekbid: Sekbid[];
  galeri: GaleriItem[];
  aspirasi: AspirasiRecord[];
  berita: BeritaItem[];
  proker: ProgramKerja[];
  users: AdminUserRecord[];
}

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "osis-db.json");

const initialSeed: OsisDatabase = {
  info: osisInfo,
  statistik: {
    ekstrakurikuler: "16+",
    prestasi: "25+",
  },
  heroCards: [
    {
      id: "hero-card-1",
      badge: "MPLS 2026",
      judul: "Penyambutan Siswa Baru Penuh Semangat",
      subjudul: "Pengenalan budaya disiplin & ramah anak",
    },
    {
      id: "hero-card-2",
      badge: "Classmeeting",
      judul: "Sportivitas & Kekompakan Antarkelas",
    },
    {
      id: "hero-card-3",
      badge: "Adiwiyata",
      judul: "Gerakan Jumat Bersih & Bank Sampah",
    },
  ],
  agendaTerdekat: {
    label: "Agenda Terdekat",
    judul: "Classmeeting Semarak Akhir Semester Ganjil",
    keterangan: "Desember 2026 • Lapangan Utama SMPN 1 Sampang",
  },
  runningText: {
    enabled: true,
    text: "Selamat datang di Website Resmi OSIS SMP Negeri 1 Sampang • Kabinet Spensa Keren Periode 2026/2027 • Sampaikan ide dan aspirasimu melalui Ruang Aspirasi!",
  },
  pengurusInti,
  sekbid: daftarSekbid,
  galeri: daftarGaleri,
  aspirasi: [
    {
      id: "asp-seed-1",
      anonim: false,
      nama: "Salsabila Putri",
      kelas: "VIII-C",
      kategori: "Fasilitas Sekolah",
      pesan: "Mohon penambahan tempat duduk di sekitar taman literasi agar siswa lebih nyaman membaca saat jam istirahat.",
      status: "Dibaca",
      createdAt: "2026-12-08T08:30:00.000Z",
    },
    {
      id: "asp-seed-2",
      anonim: true,
      nama: "Anonim",
      kelas: "-",
      kategori: "Usulan Acara / Lomba",
      pesan: "Usul diadakan lomba fotografi bertema lingkungan sekolah saat peringatan Hari Bumi nanti.",
      status: "Baru",
      createdAt: "2026-12-10T04:15:00.000Z",
    },
  ],
  berita: daftarBerita,
  proker: daftarProker,
  users: [],
};

function getDefaultUsers(): AdminUserRecord[] {
  const creds = getAdminCredentials();
  return [
    {
      id: "usr-default-admin",
      username: creds.username,
      nama: "Administrator OSIS",
      role: "Super Admin",
      passwordHash: hashPassword(creds.password),
      createdAt: "2026-12-11T00:00:00.000Z",
    },
  ];
}

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<void> {
  await fs.mkdir(DB_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(initialSeed, null, 2), "utf-8");
  }
}

export async function readDb(): Promise<OsisDatabase> {
  await ensureDbFile();
  const raw = await fs.readFile(DB_PATH, "utf-8");
  const parsed = JSON.parse(raw) as Partial<OsisDatabase>;
  return {
    info: {
      ...initialSeed.info,
      ...(parsed.info ?? {}),
      sambutanKetua: {
        ...initialSeed.info.sambutanKetua,
        ...(parsed.info?.sambutanKetua ?? {}),
      },
      misi: parsed.info?.misi ?? initialSeed.info.misi,
    },
    statistik: {
      ...initialSeed.statistik,
      ...(parsed.statistik ?? {}),
    },
    heroCards: parsed.heroCards ?? initialSeed.heroCards,
    agendaTerdekat: {
      ...initialSeed.agendaTerdekat,
      ...(parsed.agendaTerdekat ?? {}),
    },
    runningText: {
      ...initialSeed.runningText,
      ...(parsed.runningText ?? {}),
    },
    pengurusInti: parsed.pengurusInti ?? initialSeed.pengurusInti,
    sekbid: parsed.sekbid ?? initialSeed.sekbid,
    galeri: parsed.galeri ?? initialSeed.galeri,
    aspirasi: parsed.aspirasi ?? initialSeed.aspirasi,
    berita: parsed.berita ?? initialSeed.berita,
    proker: parsed.proker ?? initialSeed.proker,
    users:
      Array.isArray(parsed.users) && parsed.users.length > 0
        ? parsed.users
        : getDefaultUsers(),
  };
}

export async function updateDb(
  updater: (current: OsisDatabase) => OsisDatabase
): Promise<OsisDatabase> {
  let result!: OsisDatabase;
  writeQueue = writeQueue.then(async () => {
    const current = await readDb();
    result = updater(current);
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(result, null, 2), "utf-8");
    await fs.rename(tmpPath, DB_PATH);
  });
  await writeQueue;
  return result;
}
