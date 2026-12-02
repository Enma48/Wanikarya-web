import Link from "next/link";
import { Camera, Clock, Mail, MapPin, MessageCircle, Play } from "lucide-react";
import ImageBox from "@/components/ImageBox";
import { FaqAccordion, KontakForm } from "@/components/KontakInteractive";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — WaniKarya",
  description:
    "Hubungi tim WaniKarya dan Sekretariat Komunitas Desa Wisata Gabugan, Sleman untuk informasi produk, wisata edukasi, dan kemitraan.",
};

export default function KontakPage() {
  return (
    <div className="bg-paper text-ink">
      {/* 01 / HUBUNGI KAMI */}
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
                01 / Hubungi Kami
              </span>
              <span className="h-px w-10 bg-sand/70" />
              <span className="text-[11px] font-medium text-ink/60">
                Desa Wisata Gabugan, Sleman
              </span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-5xl">
              Mari Terhubung &amp;{" "}
              <span className="text-terracotta">Tumbuh Bersama</span> Perempuan Desa.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Punya pertanyaan seputar produk kriya, paket wisata edukasi, atau ingin menjalin
              kolaborasi pemberdayaan womanpreneur? Tim kami siap mendengarkan dan membantu Anda.
            </p>
          </div>

          <div className="flex items-center gap-3.5 self-start rounded-2xl bg-cream/75 px-5 py-4 ring-1 ring-sand/30 lg:self-end">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta text-white">
              <Clock size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider text-ink/55 uppercase">
                Jam Operasional Layanan
              </p>
              <p className="text-sm font-bold text-ink">Senin – Sabtu</p>
              <p className="text-[11px] text-ink/65">08.00 – 17.00 WIB</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-column section */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.35fr]">
          {/* Left column */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30">
              <p className="text-[11px] font-bold tracking-widest text-ink/50 uppercase">
                Kanal Resmi
              </p>

              <div className="mt-5 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] text-ink/55">Email Resmi</p>
                    <a
                      href="mailto:halo@wanikarya.id"
                      className="text-sm font-bold text-ink hover:text-terracotta"
                    >
                      halo@wanikarya.id
                    </a>
                    <p className="text-[11px] text-ink/60">Balasan maksimal 1x24 jam kerja</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage/20 text-forest">
                    <MessageCircle size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] text-ink/55">WhatsApp Center</p>
                    <a
                      href="https://wa.me/6281227894510"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-ink hover:text-terracotta"
                    >
                      +62 812-2789-4510
                    </a>
                    <p className="text-[11px] text-ink/60">Layanan cepat pemesanan &amp; wisata</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand/30 text-ink">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] text-ink/55">Sekretariat Komunitas</p>
                    <p className="text-sm font-bold text-ink">Desa Wisata Gabugan</p>
                    <p className="text-[11px] leading-relaxed text-ink/60">
                      Donokerto, Kec. Turi, Kab. Sleman, DI Yogyakarta 55551
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-sand/25 pt-5">
                <p className="text-xs font-semibold text-ink/70">Ikuti Perjalanan Kami</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cream/70 px-3 py-2 text-xs font-medium text-ink ring-1 ring-sand/30 hover:bg-cream"
                  >
                    <Camera size={13} className="text-terracotta" />
                    Instagram @wanikarya.id
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cream/70 px-3 py-2 text-xs font-medium text-ink ring-1 ring-sand/30 hover:bg-cream"
                  >
                    <Play size={13} className="text-terracotta" />
                    YouTube WaniKarya
                  </a>
                </div>
              </div>
            </div>

            {/* Location card */}
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-sand/30">
              <ImageBox
                src="/images/desa-gabugan.jpg"
                alt="Lokasi Desa Wisata Gabugan, Sleman"
                className="h-52 w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p className="text-[10px] font-bold tracking-widest text-sand uppercase">
                  Lokasi Kami
                </p>
                <p className="font-serif text-lg font-bold">Desa Wisata Gabugan, Sleman</p>
              </div>
            </div>
          </div>

          {/* Right column: Form */}
          <KontakForm />
        </div>
      </section>

      {/* 03 / BANTUAN CEPAT (FAQ) */}
      <section id="faq" className="bg-cream/65 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
              03 / Bantuan Cepat
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-snug">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-ink/70">
              Temukan jawaban ringkas seputar layanan marketplace, wisata desa, dan cara terhubung
              dengan pengrajin kami.
            </p>
            <Link
              href="/her-market"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
            >
              Jelajahi Katalog Produk →
            </Link>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 04 / KOLABORASI STRATEGIS */}
      <section className="bg-forest py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold tracking-widest text-sand uppercase">
              04 / Kolaborasi Strategis
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-snug">
              Ingin Berkolaborasi Memberdayakan Perempuan Desa?
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-white/75 md:text-sm">
              Jadilah bagian dari ekosistem yang mendukung kemandirian ekonomi womanpreneur di Desa
              Wisata Gabugan melalui program kemitraan berkelanjutan.
            </p>
          </div>
          <Link
            href="/mitra"
            className="shrink-0 self-start rounded-xl bg-white px-6 py-3 text-xs font-semibold text-ink transition hover:bg-cream md:self-center"
          >
            Jelajahi Halaman Mitra Kami →
          </Link>
        </div>
      </section>
    </div>
  );
}
