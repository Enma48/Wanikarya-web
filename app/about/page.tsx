import Link from "next/link";
import { Users } from "lucide-react";
import ImageBox from "@/components/ImageBox";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — WaniKarya",
  description:
    "Mengenal WaniKarya, ekosistem digital pemberdayaan womanpreneur Desa Wisata Gabugan, Sleman.",
};

const missions = [
  {
    num: "01",
    title: "Akses Pasar Digital yang Inklusif",
    desc: "Membuka pintu pemasaran digital bagi produk dan jasa perempuan desa tanpa hambatan teknis yang rumit.",
  },
  {
    num: "02",
    title: "Pendampingan Kapasitas Usaha",
    desc: "Mendampingi womanpreneur dalam manajemen usaha, pengemasan produk, dan standar layanan wisata berkualitas.",
  },
  {
    num: "03",
    title: "Kolaborasi Lintas Sektor",
    desc: "Membangun jejaring kemitraan antara desa wisata, komunitas, akademisi, dan pelaku industri untuk pertumbuhan bersama.",
  },
];

const sdgLogos = [
  {
    src: "/images/sdgs-5.png",
    alt: "SDG 5: Kesetaraan Gender",
  },
  {
    src: "/images/sdgs-9.png",
    alt: "SDG 9: Industry, Innovation and Infrastructure",
  },
];

const approaches = [
  {
    num: "01",
    title: "Berkolaborasi dengan Desa",
    desc: "Membangun kemitraan resmi bersama pengelola desa wisata dan pemerintah lokal.",
  },
  {
    num: "02",
    title: "Menghubungkan Womanpreneur",
    desc: "Mengkurasi dan mengintegrasikan perempuan pelaku usaha ke dalam ekosistem digital.",
  },
  {
    num: "03",
    title: "Menampilkan Produk & Layanan",
    desc: "Mengemas cerita, foto, dan katalog produk serta layanan wisata secara profesional.",
  },
  {
    num: "04",
    title: "Menghubungkan dengan Pasar",
    desc: "Mempertemukan karya lokal dengan wisatawan dan pembeli yang mencari keaslian.",
  },
  {
    num: "05",
    title: "Mendukung Pengelolaan Usaha",
    desc: "Memberikan pendampingan berkelanjutan dalam manajemen pesanan dan keuangan.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper text-ink">
      {/* 01 / OUR STORY */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                01 / Our Story
              </span>
              <span className="h-px w-10 bg-sand/70" />
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-5xl">
              Dari Tangan Perempuan Desa, Menggerakkan Ekonomi Lokal.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-ink/75 md:text-base">
              Di balik pesona desa wisata seperti Gabugan di Sleman, terdapat denyut kehidupan yang
              digerakkan oleh para perempuan. Mereka adalah perajin tenun dan batik, peracik kuliner
              tradisional, pengelola homestay yang hangat, hingga pemandu wisata alam yang mengenal
              setiap sudut desanya.
            </p>
          </div>

          <div className="relative pb-6">
            <ImageBox
              src="/images/hero.jpg"
              alt="Perajin perempuan Desa Wisata Gabugan"
              className="h-72 w-full rounded-3xl shadow-md md:h-80"
            />
            <div className="absolute bottom-0 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-md ring-1 ring-sand/30">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream text-terracotta">
                <Users size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-ink">Desa Wisata Gabugan</p>
                <p className="text-[11px] text-ink/60">Sleman, Yogyakarta</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
          <ImageBox
            src="/images/desa-gabugan.jpg"
            alt="Pendampingan digital womanpreneur Desa Wisata Gabugan"
            className="h-64 w-full rounded-3xl shadow-sm md:h-72"
          />
          <div>
            <h2 className="font-serif text-2xl font-bold leading-snug md:text-3xl">
              Menjembatani Karya Autentik dengan Dunia Digital
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Meski memiliki kualitas produk dan keramahtamahan yang luar biasa, banyak pelaku usaha
              perempuan di desa wisata menghadapi tantangan nyata: keterbatasan akses pemasaran
              digital, kurangnya visibilitas di mata wisatawan luas, serta pengelolaan usaha yang
              masih dilakukan secara manual.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              <strong className="font-semibold text-ink">WaniKarya</strong> hadir sebagai jawaban.
              Kami membangun ekosistem digital yang ramah dan terintegrasi untuk memastikan setiap
              karya, layanan wisata, dan cerita perempuan desa dapat ditemukan, dihargai, dan
              diakses langsung oleh pasar yang lebih luas.
            </p>
          </div>
        </div>
      </section>

      {/* 02 / WHAT IS WANIKARYA? */}
      <section className="bg-cream/65 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-[0.9fr_1.3fr]">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
              02 / What Is WaniKarya?
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-4xl">
              Ekosistem Digital Pemberdayaan Womanpreneur Desa
            </h2>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-xs ring-1 ring-sand/30 md:p-9">
            <p className="text-sm font-semibold leading-relaxed text-ink md:text-base">
              WaniKarya adalah platform digital kolaboratif yang dirancang khusus untuk
              memberdayakan perempuan pelaku usaha mikro, kecil, dan menengah (womanpreneur) di desa
              wisata.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Melalui satu wadah terpadu, kami menghubungkan produk kerajinan lokal, kuliner khas,
              serta layanan wisata berbasis komunitas—seperti homestay dan tur edukasi—langsung
              kepada wisatawan dan pembeli yang menghargai keaslian serta dampak sosial.
            </p>
          </div>
        </div>
      </section>

      {/* 03 / VISION & MISSION */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
            03 / Vision &amp; Mission
          </span>
          <span className="h-px w-10 bg-sand/70" />
        </div>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-cream/70 p-8 ring-1 ring-sand/30">
            <p className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
              Visi Kami
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-ink">
              Perempuan Berdaya, Desa Wisata Sejahtera.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Menjadi platform digital terdepan yang mewujudkan kemandirian ekonomi perempuan desa
              wisata di Indonesia melalui inovasi, pelestarian budaya lokal, dan pariwisata
              berkelanjutan.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-bold tracking-widest text-ink/50 uppercase">
              Misi Kami
            </p>
            <div className="mt-5 space-y-6">
              {missions.map((m) => (
                <div key={m.num} className="flex items-start gap-4">
                  <span className="font-serif text-lg font-bold text-terracotta/80">{m.num}</span>
                  <div>
                    <h3 className="text-sm font-bold text-ink">{m.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink/70">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / OUR VALUES */}
      <section className="bg-cream/65 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                04 / Our Values
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                Nilai yang Kami Pegang
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-ink/70">
              Lima prinsip dasar yang menuntun setiap langkah WaniKarya dalam mendampingi perempuan
              desa.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="relative rounded-3xl bg-white p-7 ring-1 ring-sand/30">
              <span className="absolute top-6 right-7 font-serif text-3xl font-bold text-cream">
                01
              </span>
              <p className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                Nilai 01
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-ink">Wani – Berani</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                Keberanian perempuan desa untuk melangkah keluar dari batasan tradisi yang
                menghambat, mengambil peluang di era digital, dan menyuarakan nilai karyanya dengan
                percaya diri.
              </p>
            </div>

            <div className="relative rounded-3xl bg-terracotta p-7 text-white shadow-sm">
              <span className="absolute top-6 right-7 font-serif text-3xl font-bold text-white/20">
                02
              </span>
              <p className="text-[11px] font-bold tracking-widest text-white/75 uppercase">
                Nilai 02
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold">Mandiri</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/85">
                Mendorong kemandirian ekonomi dan pengambilan keputusan usaha secara berdaulat oleh
                para perempuan pelaku usaha.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 ring-1 ring-sand/30">
              <p className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                Nilai 03
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">Kolaboratif</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                Menumbuhkan semangat gotong royong antar-womanpreneur, pengelola desa wisata, dan
                mitra strategis.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 ring-1 ring-sand/30">
              <p className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                Nilai 04
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">Inklusif</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">
                Merangkul setiap perempuan dari berbagai latar belakang keterampilan dan usia untuk
                bertumbuh tanpa diskriminasi.
              </p>
            </div>

            <div className="rounded-3xl bg-sage/20 p-6 ring-1 ring-sage/30">
              <p className="text-[11px] font-bold tracking-widest text-forest uppercase">
                Nilai 05
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">Berkembang Bersama</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/75">
                Kemajuan satu pelaku usaha adalah kemajuan seluruh ekosistem desa wisata yang
                berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / OUR IMPACT */}
      <section className="bg-forest py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-sand uppercase">
              05 / Our Impact
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug md:text-4xl">
              Kontribusi Nyata untuk Tujuan Pembangunan Berkelanjutan
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-white/75 md:text-sm">
              Setiap transaksi dan kunjungan wisata melalui WaniKarya berkontribusi langsung pada
              pencapaian Sustainable Development Goals (SDGs) di tingkat desa.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-6 lg:justify-end">
            {sdgLogos.map((logo) => (
              <div
                key={logo.src}
                className="overflow-hidden rounded-2xl shadow-md ring-1 ring-white/15"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-36 w-36 object-cover sm:h-40 sm:w-40"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / OUR APPROACH */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
          06 / Our Approach
        </span>
        <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
          Lima Langkah Pendampingan Terpadu
        </h2>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink/70 md:text-sm">
          Pendekatan kami dirancang agar berkelanjutan, mulai dari pemetaan potensi desa hingga
          kemandirian pengelolaan usaha.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {approaches.map((a) => (
            <div
              key={a.num}
              className="rounded-2xl bg-white p-5 ring-1 ring-sand/30 transition hover:shadow-sm"
            >
              <p className="font-serif text-2xl font-bold text-terracotta">{a.num}</p>
              <h3 className="mt-3 text-sm font-bold leading-snug text-ink">{a.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink/65">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream/70 py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Jadilah Bagian dari Perubahan di Desa Wisata
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-ink/70 md:text-sm">
            Dukung kemandirian perempuan desa dengan menjelajahi karya autentik mereka atau
            bergabung sebagai mitra strategis WaniKarya.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/her-market"
              className="rounded-xl bg-terracotta px-6 py-3 text-xs font-semibold text-white transition hover:bg-terracotta-dark"
            >
              Jelajahi Karya Lokal
            </Link>
            <Link
              href="/mitra"
              className="rounded-xl bg-white px-6 py-3 text-xs font-semibold text-ink ring-1 ring-sand/40 transition hover:bg-cream"
            >
              Jadi Mitra WaniKarya
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
