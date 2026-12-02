import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Home,
  MapPin,
  Users,
} from "lucide-react";
import ImageBox from "@/components/ImageBox";
import MitraFormSection from "@/components/MitraFormSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mitra Kami — WaniKarya",
  description:
    "Jaringan kemitraan strategis WaniKarya bersama Desa Wisata Gabugan, pemerintah daerah, institusi pendidikan, dan komunitas.",
};

const partnerTypes = [
  {
    num: "01",
    icon: Home,
    color: "bg-terracotta/10 text-terracotta",
    title: "Desa Wisata",
    desc: "Integrasi produk kriya, kuliner, dan layanan wisata perempuan desa ke dalam etalase digital WaniKarya.",
  },
  {
    num: "02",
    icon: Building2,
    color: "bg-sage/20 text-forest",
    title: "Pemerintah / Pengelola Desa",
    desc: "Sinergi program pemberdayaan ekonomi lokal, pendataan UMKM perempuan, dan penguatan tata kelola wisata.",
  },
  {
    num: "03",
    icon: GraduationCap,
    color: "bg-sand/30 text-ink",
    title: "Institusi Pendidikan",
    desc: "Riset terapan, pengabdian masyarakat, serta pelatihan literasi keuangan dan pemasaran digital bagi womanpreneur.",
  },
  {
    num: "04",
    icon: Users,
    color: "bg-terracotta/10 text-terracotta",
    title: "Organisasi / Komunitas",
    desc: "Pendampingan komunitas, akses permodalan mikro, dan kampanye bersama untuk produk ramah lingkungan.",
  },
];

const steps = [
  {
    num: "01",
    title: "Masuk & Isi Formulir",
    desc: "Login ke akun WaniKarya Anda, lalu lengkapi profil organisasi serta bentuk kolaborasi yang diharapkan.",
  },
  {
    num: "02",
    title: "Kurasi & Diskusi Awal",
    desc: "Tim kami akan meninjau pengajuan dalam 3–5 hari kerja dan menjadwalkan sesi diskusi pemetaan kebutuhan.",
  },
  {
    num: "03",
    title: "Implementasi Program",
    desc: "Penandatanganan kesepakatan kolaborasi dan peluncuran program pendampingan bersama womanpreneur desa.",
  },
];

export default function MitraPage() {
  return (
    <div className="bg-paper text-ink">
      {/* 01 / MENGAPA BERMITRA */}
      <section className="bg-forest py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-sand uppercase">
              01 / Mengapa Bermitra
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-5xl">
              Merajut Dampak Nyata Bersama Perempuan Desa Wisata
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              WaniKarya percaya bahwa kemandirian ekonomi perempuan adalah fondasi ketahanan desa.
              Melalui kemitraan strategis, kami menghubungkan potensi lokal dengan akses pasar,
              pendampingan digital, dan jaringan pariwisata berkelanjutan.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <p className="font-serif text-2xl font-bold text-white">45+</p>
                <p className="mt-1 text-[11px] text-white/75">Womanpreneur Terdampingi</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <p className="font-serif text-2xl font-bold text-white">12</p>
                <p className="mt-1 text-[11px] text-white/75">Paket Wisata &amp; Kriya</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <p className="font-serif text-2xl font-bold text-white">100%</p>
                <p className="mt-1 text-[11px] text-white/75">Berbasis Komunitas Lokal</p>
              </div>
            </div>
          </div>

          <div className="relative pb-6">
            <ImageBox
              src="/images/desa-gabugan.jpg"
              alt="Kolaborasi perempuan perajin Desa Wisata Gabugan"
              className="h-80 w-full rounded-3xl shadow-lg md:h-96"
            />
            <div className="absolute bottom-0 left-6 right-6 rounded-2xl bg-white p-5 text-ink shadow-md md:right-auto md:max-w-sm">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-terracotta uppercase">
                <Handshake size={14} />
                Kolaborasi Berkelanjutan
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                Setiap mitra berperan langsung dalam memperkuat kapasitas produksi, literasi
                digital, dan daya saing produk perempuan desa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / MITRA KAMI - PILOT PARTNER */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
              02 / Mitra Kami
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Pilot Partner: Desa Wisata Gabugan
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ink/70">
            Model kolaborasi perdana kami di Kabupaten Sleman yang mengintegrasikan wisata edukasi,
            kuliner tradisional, dan kriya perempuan.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.9fr]">
          {/* Left Card */}
          <div className="overflow-hidden rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30">
            <ImageBox
              src="/images/hero.jpg"
              alt="Desa Wisata Gabugan, Sleman"
              className="h-64 w-full rounded-2xl"
            />
            <div className="mt-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/20 px-3 py-1 text-[11px] font-semibold text-forest">
                <CheckCircle2 size={12} />
                Pilot Partner Aktif
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-ink">Desa Wisata Gabugan</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                Terletak di Kapanewon Turi, Sleman, Desa Wisata Gabugan menjadi ruang tumbuh bagi
                puluhan perempuan pengrajin, pengelola homestay, dan pemandu wisata alam yang kini
                terhubung dengan ekosistem digital WaniKarya.
              </p>

              {/* Map card */}
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-cream/70 p-4 ring-1 ring-sand/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta text-white">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink">Donokerto, Turi, Sleman</p>
                    <p className="text-[11px] text-ink/60">D.I. Yogyakarta 55551</p>
                  </div>
                </div>
                <Link
                  href="/her-village/desa-gabugan"
                  className="rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-terracotta ring-1 ring-sand/40 hover:bg-cream"
                >
                  Lihat Profil Desa →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Card - Detail Kemitraan */}
          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30">
            <div>
              <p className="text-[11px] font-bold tracking-widest text-ink/50 uppercase">
                Profil Mitra
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-ink">Detail Kemitraan</h3>

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl bg-cream/65 p-4">
                  <p className="text-[11px] text-ink/55">Nama Mitra</p>
                  <p className="mt-0.5 text-sm font-bold text-ink">Desa Wisata Gabugan</p>
                </div>
                <div className="rounded-2xl bg-cream/65 p-4">
                  <p className="text-[11px] text-ink/55">Jenis Mitra</p>
                  <p className="mt-0.5 text-sm font-bold text-ink">Desa Wisata (Pilot Partner)</p>
                </div>
                <div className="rounded-2xl bg-cream/65 p-4">
                  <p className="text-[11px] text-ink/55">Lokasi</p>
                  <p className="mt-0.5 text-sm font-bold text-ink">Sleman, D.I. Yogyakarta</p>
                </div>
                <div className="rounded-2xl bg-cream/65 p-4">
                  <p className="text-[11px] text-ink/55">Bentuk Kolaborasi</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/80">
                    Digitalisasi katalog produk UMKM perempuan, kurasi paket wisata edukasi
                    berbasis komunitas, serta pelatihan manajemen homestay &amp; pemasaran digital.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#form-kemitraan"
              className="mt-6 block w-full rounded-xl bg-terracotta py-3 text-center text-xs font-semibold text-white transition hover:bg-terracotta-dark"
            >
              Ajukan Kolaborasi Serupa
            </a>
          </div>
        </div>
      </section>

      {/* 03 / PELUANG KEMITRAAN */}
      <section className="bg-cream/65 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
              03 / Peluang Kemitraan
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Siapa yang Dapat Bermitra?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-ink/70 md:text-sm">
              Kami membuka pintu kolaborasi lintas sektor untuk memperluas dampak pemberdayaan
              perempuan di desa wisata Indonesia.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerTypes.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="rounded-2xl bg-white p-6 ring-1 ring-sand/30 transition hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${p.color}`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-bold text-ink/30">{p.num}</span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/65">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 / ALUR KOLABORASI */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="text-center">
          <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
            04 / Alur Kolaborasi
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Cara Bermitra dalam 3 Langkah
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="rounded-3xl bg-cream/65 p-7 ring-1 ring-sand/30">
              <p className="font-serif text-3xl font-bold text-terracotta">{s.num}</p>
              <h3 className="mt-3 text-sm font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 / PENGAJUAN KEMITRAAN */}
      <MitraFormSection />
    </div>
  );
}
