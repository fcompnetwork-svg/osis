import { promises as fs } from "node:fs";
import path from "node:path";
import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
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
  type ProkerStatus,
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

const JSON_BACKUP_PATH = path.join(process.cwd(), "data", "osis-db.json");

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

let pool: Pool | null = null;
let initializedPromise: Promise<void> | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function getPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "osis_app",
      password: process.env.DB_PASSWORD || "SpensaOsisDB#2026",
      database: process.env.DB_NAME || "web_osis",
      waitForConnections: true,
      connectionLimit: 10,
      charset: "utf8mb4",
    });
  }
  return pool;
}

async function readLegacyJsonIfExists(): Promise<OsisDatabase | null> {
  try {
    const raw = await fs.readFile(JSON_BACKUP_PATH, "utf-8");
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
      statistik: { ...initialSeed.statistik, ...(parsed.statistik ?? {}) },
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
  } catch {
    return null;
  }
}

async function writeFullDbToMysql(data: OsisDatabase): Promise<void> {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();

    const settingsEntries: [string, unknown][] = [
      ["info", data.info],
      ["statistik", data.statistik],
      ["heroCards", data.heroCards],
      ["agendaTerdekat", data.agendaTerdekat],
      ["runningText", data.runningText],
    ];
    for (const [key, val] of settingsEntries) {
      await conn.query(
        "INSERT INTO osis_settings (key_name, json_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE json_value = VALUES(json_value)",
        [key, JSON.stringify(val)]
      );
    }

    await conn.query("DELETE FROM pengurus_inti");
    for (let i = 0; i < data.pengurusInti.length; i++) {
      const p = data.pengurusInti[i];
      await conn.query(
        "INSERT INTO pengurus_inti (id, nama, jabatan, kelas, motto, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [p.id, p.nama, p.jabatan, p.kelas, p.motto, p.imageUrl ?? "", i]
      );
    }

    await conn.query("DELETE FROM sekbid");
    for (const s of data.sekbid) {
      await conn.query(
        "INSERT INTO sekbid (nomor, nama, singkatan, koordinator, kelas, deskripsi, fokus_json, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          s.nomor,
          s.nama,
          s.singkatan,
          s.koordinator,
          s.kelas,
          s.deskripsi,
          JSON.stringify(s.fokus),
          s.imageUrl ?? "",
        ]
      );
    }

    await conn.query("DELETE FROM proker");
    for (let i = 0; i < data.proker.length; i++) {
      const pr = data.proker[i];
      await conn.query(
        "INSERT INTO proker (id, judul, sekbid_nomor, sekbid_nama, status, jadwal, deskripsi, target_peserta, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          pr.id,
          pr.judul,
          pr.sekbidNomor,
          pr.sekbidNama,
          pr.status,
          pr.jadwal,
          pr.deskripsi,
          pr.targetPeserta,
          pr.imageUrl ?? "",
          i,
        ]
      );
    }

    await conn.query("DELETE FROM berita");
    for (let i = 0; i < data.berita.length; i++) {
      const b = data.berita[i];
      await conn.query(
        "INSERT INTO berita (slug, judul, kategori, tanggal, penulis, ringkasan, konten_json, accent_color, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          b.slug,
          b.judul,
          b.kategori,
          b.tanggal,
          b.penulis,
          b.ringkasan,
          JSON.stringify(b.konten),
          b.accentColor,
          b.imageUrl ?? "",
          i,
        ]
      );
    }

    await conn.query("DELETE FROM galeri");
    for (let i = 0; i < data.galeri.length; i++) {
      const g = data.galeri[i];
      await conn.query(
        "INSERT INTO galeri (id, judul, kategori, tanggal, deskripsi, gradient, image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          g.id,
          g.judul,
          g.kategori,
          g.tanggal,
          g.deskripsi,
          g.gradient,
          g.imageUrl ?? "",
          i,
        ]
      );
    }

    await conn.query("DELETE FROM aspirasi");
    for (let i = 0; i < data.aspirasi.length; i++) {
      const a = data.aspirasi[i];
      await conn.query(
        "INSERT INTO aspirasi (id, anonim, nama, kelas, kategori, pesan, status, created_at, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          a.id,
          a.anonim ? 1 : 0,
          a.nama,
          a.kelas,
          a.kategori,
          a.pesan,
          a.status,
          a.createdAt,
          i,
        ]
      );
    }

    await conn.query("DELETE FROM users");
    for (const u of data.users) {
      await conn.query(
        "INSERT INTO users (id, username, nama, role, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        [u.id, u.username, u.nama, u.role, u.passwordHash, u.createdAt]
      );
    }

    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function ensureInitialized(): Promise<void> {
  if (!initializedPromise) {
    initializedPromise = (async () => {
      const db = getPool();
      const [rows] = await db.query<RowDataPacket[]>(
        "SELECT COUNT(*) AS cnt FROM osis_settings"
      );
      const count = Number(rows[0]?.cnt ?? 0);
      if (count === 0) {
        const legacy = await readLegacyJsonIfExists();
        const seed: OsisDatabase = legacy ?? {
          ...initialSeed,
          users: getDefaultUsers(),
        };
        await writeFullDbToMysql(seed);
      }
    })().catch((err) => {
      initializedPromise = null;
      throw err;
    });
  }
  await initializedPromise;
}

export async function readDb(): Promise<OsisDatabase> {
  await ensureInitialized();
  const db = getPool();

  const [settingsRows] = await db.query<RowDataPacket[]>(
    "SELECT key_name, json_value FROM osis_settings"
  );
  const settingsMap = new Map<string, unknown>();
  for (const row of settingsRows) {
    settingsMap.set(String(row.key_name), JSON.parse(String(row.json_value)));
  }

  const [pengurusRows] = await db.query<RowDataPacket[]>(
    "SELECT id, nama, jabatan, kelas, motto, image_url FROM pengurus_inti ORDER BY sort_order ASC"
  );
  const [sekbidRows] = await db.query<RowDataPacket[]>(
    "SELECT nomor, nama, singkatan, koordinator, kelas, deskripsi, fokus_json, image_url FROM sekbid ORDER BY nomor ASC"
  );
  const [prokerRows] = await db.query<RowDataPacket[]>(
    "SELECT id, judul, sekbid_nomor, sekbid_nama, status, jadwal, deskripsi, target_peserta, image_url FROM proker ORDER BY sort_order ASC"
  );
  const [beritaRows] = await db.query<RowDataPacket[]>(
    "SELECT slug, judul, kategori, tanggal, penulis, ringkasan, konten_json, accent_color, image_url FROM berita ORDER BY sort_order ASC"
  );
  const [galeriRows] = await db.query<RowDataPacket[]>(
    "SELECT id, judul, kategori, tanggal, deskripsi, gradient, image_url FROM galeri ORDER BY sort_order ASC"
  );
  const [aspirasiRows] = await db.query<RowDataPacket[]>(
    "SELECT id, anonim, nama, kelas, kategori, pesan, status, created_at FROM aspirasi ORDER BY sort_order ASC"
  );
  const [userRows] = await db.query<RowDataPacket[]>(
    "SELECT id, username, nama, role, password_hash, created_at FROM users"
  );

  return {
    info: (settingsMap.get("info") as OsisInfoData) ?? initialSeed.info,
    statistik:
      (settingsMap.get("statistik") as StatistikTambahan) ??
      initialSeed.statistik,
    heroCards:
      (settingsMap.get("heroCards") as HeroCollageCard[]) ??
      initialSeed.heroCards,
    agendaTerdekat:
      (settingsMap.get("agendaTerdekat") as AgendaTerdekat) ??
      initialSeed.agendaTerdekat,
    runningText:
      (settingsMap.get("runningText") as RunningTextConfig) ??
      initialSeed.runningText,
    pengurusInti: pengurusRows.map((r) => ({
      id: String(r.id),
      nama: String(r.nama),
      jabatan: String(r.jabatan),
      kelas: String(r.kelas),
      motto: String(r.motto),
      ...(r.image_url ? { imageUrl: String(r.image_url) } : {}),
    })),
    sekbid: sekbidRows.map((r) => ({
      nomor: Number(r.nomor),
      nama: String(r.nama),
      singkatan: String(r.singkatan),
      koordinator: String(r.koordinator),
      kelas: String(r.kelas),
      deskripsi: String(r.deskripsi),
      fokus: JSON.parse(String(r.fokus_json)) as string[],
      ...(r.image_url ? { imageUrl: String(r.image_url) } : {}),
    })),
    proker: prokerRows.map((r) => ({
      id: String(r.id),
      judul: String(r.judul),
      sekbidNomor: Number(r.sekbid_nomor),
      sekbidNama: String(r.sekbid_nama),
      status: String(r.status) as ProkerStatus,
      jadwal: String(r.jadwal),
      deskripsi: String(r.deskripsi),
      targetPeserta: String(r.target_peserta),
      ...(r.image_url ? { imageUrl: String(r.image_url) } : {}),
    })),
    berita: beritaRows.map((r) => ({
      slug: String(r.slug),
      judul: String(r.judul),
      kategori: String(r.kategori) as BeritaItem["kategori"],
      tanggal: String(r.tanggal),
      penulis: String(r.penulis),
      ringkasan: String(r.ringkasan),
      konten: JSON.parse(String(r.konten_json)) as string[],
      accentColor: String(r.accent_color),
      ...(r.image_url ? { imageUrl: String(r.image_url) } : {}),
    })),
    galeri: galeriRows.map((r) => ({
      id: String(r.id),
      judul: String(r.judul),
      kategori: String(r.kategori) as GaleriItem["kategori"],
      tanggal: String(r.tanggal),
      deskripsi: String(r.deskripsi),
      gradient: String(r.gradient),
      ...(r.image_url ? { imageUrl: String(r.image_url) } : {}),
    })),
    aspirasi: aspirasiRows.map((r) => ({
      id: String(r.id),
      anonim: Boolean(r.anonim),
      nama: String(r.nama),
      kelas: String(r.kelas),
      kategori: String(r.kategori),
      pesan: String(r.pesan),
      status: String(r.status) as AspirasiStatus,
      createdAt: String(r.created_at),
    })),
    users: userRows.map((r) => ({
      id: String(r.id),
      username: String(r.username),
      nama: String(r.nama),
      role: String(r.role) as UserRole,
      passwordHash: String(r.password_hash),
      createdAt: String(r.created_at),
    })),
  };
}

export async function updateDb(
  updater: (current: OsisDatabase) => OsisDatabase
): Promise<OsisDatabase> {
  let result!: OsisDatabase;
  writeQueue = writeQueue.then(async () => {
    const current = await readDb();
    result = updater(current);
    await writeFullDbToMysql(result);
  });
  await writeQueue;
  return result;
}
