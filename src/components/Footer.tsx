import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Mail, MapPin, Clock, Share2, PlayCircle } from "lucide-react";
import { readDb } from "@/lib/db";

export default async function Footer() {
  await connection();
  const { info: osisInfo } = await readDb();
  return (
    <footer className="border-t border-slate-200 bg-[#0F294A] text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1">
              <Image
                src="/logo-smpn1-sampang.png"
                alt="Logo SMP Negeri 1 Sampang"
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                OSIS {osisInfo.sekolah}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                NPSN {osisInfo.npsn} • Spensa Keren
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {osisInfo.tagline}. Wadah resmi informasi kegiatan kesiswaan,
            program kerja, dan aspirasi siswa SMP Negeri 1 Sampang.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Navigasi Cepat
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/profil" className="hover:text-amber-400 transition-colors">
                Profil & Struktur Sekbid
              </Link>
            </li>
            <li>
              <Link href="/proker" className="hover:text-amber-400 transition-colors">
                Program Kerja OSIS
              </Link>
            </li>
            <li>
              <Link href="/berita" className="hover:text-amber-400 transition-colors">
                Berita & Pengumuman
              </Link>
            </li>
            <li>
              <Link href="/galeri" className="hover:text-amber-400 transition-colors">
                Galeri Dokumentasi
              </Link>
            </li>
            <li>
              <Link href="/aspirasi" className="hover:text-amber-400 transition-colors">
                Kotak Aspirasi Siswa
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-amber-400 transition-colors">
                Portal Admin OSIS
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Kontak & Sekretariat
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{osisInfo.alamat}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{osisInfo.email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{osisInfo.jamSekretariat}</span>
            </li>
            <li className="flex items-center gap-4 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                <Share2 className="h-4 w-4 text-amber-400" />
                {osisInfo.instagram}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                <PlayCircle className="h-4 w-4 text-amber-400" />
                YouTube OSIS
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0A1D36]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>
            © 2026 OSIS {osisInfo.sekolah}. Hak Cipta Dilindungi.
          </p>
          <p>Dikelola oleh Sekbid 9 (TIK & Publikasi)</p>
        </div>
      </div>
    </footer>
  );
}

