"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Lock, ShieldCheck } from "lucide-react";
import { useSession } from "@/components/AuthProvider";

const faqs = [
  {
    q: "Bagaimana cara memesan produk karya womanpreneur di WaniKarya?",
    a: "Anda dapat menjelajahi katalog di halaman HerMarket, memilih produk kriya atau kuliner yang diinginkan, lalu melakukan pemesanan setelah masuk ke akun WaniKarya Anda. Pengiriman dilakukan langsung dari Desa Wisata Gabugan.",
  },
  {
    q: "Apakah saya bisa memesan paket wisata untuk rombongan komunitas atau sekolah?",
    a: "Ya, tersedia paket wisata edukasi, membatik, dan tur kebun salak yang dapat disesuaikan untuk rombongan komunitas, sekolah, maupun keluarga. Silakan hubungi tim kami melalui formulir atau WhatsApp Center.",
  },
  {
    q: "Bagaimana cara bergabung menjadi mitra atau pendukung program WaniKarya?",
    a: "Anda dapat mengunjungi halaman Mitra Kami untuk mempelajari skema kolaborasi desa wisata, pemerintah, institusi pendidikan, maupun komunitas, lalu mengisi formulir pengajuan kemitraan.",
  },
];

export function KontakForm() {
  const { session } = useSession();
  const [form, setForm] = useState({
    nama: "",
    email: "",
    topik: "",
    pesan: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session) return;
    if (!form.nama.trim() || !form.email.trim() || !form.topik.trim() || !form.pesan.trim()) {
      setError("Mohon lengkapi nama, email, topik pertanyaan, dan pesan Anda.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <div className="rounded-3xl bg-white p-7 shadow-xs ring-1 ring-sand/30 md:p-9">
      <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
        02 / Formulir Pesan
      </span>
      <h2 className="mt-2 font-serif text-3xl font-bold text-ink">
        Kirim Pesan &amp; Pertanyaan
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-ink/65">
        Sampaikan pertanyaan Anda secara langsung kepada tim pengelola atau womanpreneur kami.
      </p>

      {!session && (
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl bg-cream/80 p-4 ring-1 ring-sand/40 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-terracotta shadow-xs">
              <Lock size={14} />
            </div>
            <div>
              <p className="text-xs font-bold text-ink">Masuk Diperlukan untuk Mengirim Pesan</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-ink/70">
                Untuk menjaga keamanan dan memastikan balasan terkirim ke akun Anda, silakan login
                terlebih dahulu.
              </p>
            </div>
          </div>
          <Link
            href="/login"
            className="shrink-0 rounded-xl bg-terracotta px-4 py-2 text-center text-xs font-semibold text-white transition hover:bg-terracotta-dark"
          >
            Login Sekarang
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-ink/80">Nama Lengkap</label>
            <input
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              placeholder="Contoh: Siti Aminah"
              className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-ink/80">Alamat Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="nama@email.com"
              className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/80">
            Topik Pertanyaan
          </label>
          <select
            value={form.topik}
            onChange={(e) => setForm({ ...form, topik: e.target.value })}
            className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink ring-1 ring-sand/30 outline-none focus:ring-terracotta"
          >
            <option value="">Pilih topik pesan...</option>
            <option value="Pemesanan Produk">Pemesanan Produk</option>
            <option value="Paket Wisata & Homestay">Paket Wisata &amp; Homestay</option>
            <option value="Kemitraan & Kolaborasi">Kemitraan &amp; Kolaborasi</option>
            <option value="Pendaftaran Womanpreneur">Pendaftaran Womanpreneur</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink/80">
            Pesan atau Pertanyaan
          </label>
          <textarea
            rows={4}
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            placeholder="Tuliskan detail pertanyaan atau kebutuhan Anda di sini..."
            className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
          />
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        )}

        {sent && (
          <div className="flex items-center gap-2 rounded-xl bg-sage/20 px-3.5 py-2.5 text-xs font-medium text-forest ring-1 ring-sage/30">
            <CheckCircle2 size={15} />
            Pesan Anda telah terkirim. Tim WaniKarya akan membalas maksimal 1x24 jam kerja.
          </div>
        )}

        <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
          <span className="flex items-center gap-1.5 text-[11px] text-ink/55">
            <ShieldCheck size={14} className="text-forest" />
            Data Anda dilindungi oleh Kebijakan Privasi WaniKarya.
          </span>
          <button
            type="submit"
            disabled={!session}
            className="rounded-xl bg-terracotta px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Kirim Pesan
          </button>
        </div>
      </form>
    </div>
  );
}

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl bg-white ring-1 ring-sand/30 transition hover:ring-sand/60"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="text-sm font-bold text-ink">{item.q}</span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-ink/50 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-sand/20 px-6 py-4 text-xs leading-relaxed text-ink/70">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
