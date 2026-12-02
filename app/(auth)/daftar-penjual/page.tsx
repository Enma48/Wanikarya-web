"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  FileImage,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  UserPlus,
  Users,
} from "lucide-react";
import ImageBox from "@/components/ImageBox";
import { registerAction } from "@/app/actions/auth";

const PRODUCT_CATEGORIES = [
  "Olahan Salak & Buah Lokal",
  "Batik & Pewarna Alami",
  "Anyaman Bambu & Serat",
  "Jamu & Herbal Tradisional",
  "Paket Workshop Membatik/Kriya",
  "Wisata Edukasi Kebun Salak",
  "Homestay Ramah Tamah Desa",
];

const OFFERING_TYPES = [
  { id: "produk", label: "Produk Fisik" },
  { id: "jasa", label: "Jasa Wisata" },
  { id: "kombinasi", label: "Kombinasi Keduanya" },
] as const;

export default function DaftarPenjualPage() {
  const [jalur, setJalur] = useState<"rekomendasi" | "mandiri">("rekomendasi");
  const [kodePaguyuban, setKodePaguyuban] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    nama: "",
    whatsapp: "",
    email: "",
    password: "",
    konfirmasi: "",
    nik: "",
    namaBrand: "",
    tahunBerdiri: "",
    kisah: "",
    desaMitra: "Desa Wisata Gabugan, Donokerto, Turi, Sleman, D.I. Yogyakarta (Utama)",
    alamatWorkshop: "",
    ongkirFlat: "10000",
  });

  const [tipePenawaran, setTipePenawaran] = useState<"produk" | "jasa" | "kombinasi">("produk");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "Olahan Salak & Buah Lokal",
  ]);
  const [sampleFileName, setSampleFileName] = useState("");
  const [commit1, setCommit1] = useState(false);
  const [commit2, setCommit2] = useState(false);
  const [pending, setPending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat],
    );
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (
      !form.nama.trim() ||
      !form.whatsapp.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.namaBrand.trim() ||
      !form.tahunBerdiri.trim() ||
      !form.kisah.trim() ||
      !form.alamatWorkshop.trim()
    ) {
      setErrorMsg("Mohon lengkapi seluruh kolom wajib bertanda (*).");
      return;
    }

    if (selectedCategories.length === 0) {
      setErrorMsg("Pilih minimal satu kategori produk atau aktivitas usaha.");
      return;
    }

    if (form.password.length < 8) {
      setErrorMsg("Kata sandi Mode Usaha minimal 8 karakter.");
      return;
    }

    if (form.password !== form.konfirmasi) {
      setErrorMsg("Kata sandi dan ulangi kata sandi tidak cocok.");
      return;
    }

    if (!commit1 || !commit2) {
      setErrorMsg("Harap centang kedua pernyataan komitmen & etika usaha.");
      return;
    }

    setPending(true);
    try {
      const res = await registerAction({
        nama: form.nama,
        whatsapp: `+62${form.whatsapp.replace(/^\+?62/, "")}`,
        email: form.email,
        password: form.password,
        konfirmasi: form.konfirmasi,
        agree: true,
      });

      if (!res.ok && res.error) {
        setErrorMsg(res.error);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-sand/30">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/20 text-forest">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="mt-4 font-serif text-3xl font-bold text-ink">
          Pendaftaran Mitra Usaha Diterima!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          Terima kasih, <strong>{form.nama}</strong>. Pengajuan toko{" "}
          <strong>{form.namaBrand}</strong> melalui jalur{" "}
          <strong>
            {jalur === "rekomendasi" ? "Rekomendasi Desa Mitra" : "Mandiri / Usaha Lokal Baru"}
          </strong>{" "}
          sedang ditinjau oleh Admin WaniKarya dan Pokdarwis Gabugan (estimasi{" "}
          {jalur === "rekomendasi" ? "~6 jam" : "~24 jam"}).
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/usaha/dashboard"
            className="rounded-xl bg-terracotta px-6 py-3 text-xs font-semibold text-white transition hover:bg-terracotta-dark"
          >
            Masuk ke Mode Usaha
          </Link>
          <Link
            href="/"
            className="rounded-xl bg-cream px-6 py-3 text-xs font-semibold text-ink transition hover:bg-sand/40"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white/90 px-6 py-4 ring-1 ring-sand/30 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage/20 text-forest">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-ink">Pendaftaran 100% Bebas Biaya</p>
            <p className="text-[11px] text-ink/65">
              Didedikasikan untuk kemandirian ekonomi perempuan dan pelestarian desa wisata.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-ink/70">
          <span className="flex items-center gap-1.5">
            <Users size={13} className="text-terracotta" /> Dukungan Komunitas
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-terracotta" /> Integrasi HerFinance
          </span>
          <span className="flex items-center gap-1.5">
            <Truck size={13} className="text-terracotta" /> Logistik Terpadu
          </span>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[1.45fr_0.85fr]">
        {/* Left: Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 px-3 py-1 text-[11px] font-semibold text-terracotta">
              <Store size={12} />
              Portal Mitra Womanpreneur Gabugan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-ink md:text-4xl">
              Daftarkan Usaha &amp; Karsa Anda
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink/70 md:text-sm">
              Buka jangkauan wisatawan nusantara untuk produk kerajinan, olahan pangan desa, serta
              atraksi budaya Anda dengan bimbingan berkala.
            </p>
          </div>

          {/* Jalur Pendaftaran */}
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-widest text-ink/60 uppercase">
                Jalur Pendaftaran
              </p>
              <p className="text-[11px] text-ink/55">Pilih jalur yang sesuai profil usaha</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setJalur("rekomendasi")}
                className={`rounded-2xl p-4 text-left transition ring-1 ${
                  jalur === "rekomendasi"
                    ? "bg-cream/60 ring-terracotta"
                    : "bg-cream/25 ring-sand/30 hover:bg-cream/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-terracotta/15 text-terracotta">
                    <Building2 size={15} />
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 ${
                      jalur === "rekomendasi"
                        ? "border-terracotta bg-terracotta"
                        : "border-sand/60 bg-white"
                    }`}
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-ink">Rekomendasi Desa Mitra</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink/65">
                  Untuk anggota paguyuban/koperasi Desa Wisata Gabugan &amp; jejaring desa binaan
                  Sleman yang sudah terverifikasi luring.
                </p>
                <p className="mt-2.5 text-[11px] font-semibold text-terracotta">
                  ⚡ Verifikasi Prioritas (~6 Jam)
                </p>
              </button>

              <button
                type="button"
                onClick={() => setJalur("mandiri")}
                className={`rounded-2xl p-4 text-left transition ring-1 ${
                  jalur === "mandiri"
                    ? "bg-cream/60 ring-terracotta"
                    : "bg-cream/25 ring-sand/30 hover:bg-cream/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage/20 text-forest">
                    <UserPlus size={15} />
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 ${
                      jalur === "mandiri"
                        ? "border-terracotta bg-terracotta"
                        : "border-sand/60 bg-white"
                    }`}
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-ink">Mandiri / Usaha Lokal Baru</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink/65">
                  Untuk perajin mandiri perempuan, perintis olahan rumah tangga, atau penyedia
                  homestay independen di area Sleman.
                </p>
                <p className="mt-2.5 text-[11px] font-semibold text-ink/60">
                  ⏱ Kurasi Reguler (~24 Jam)
                </p>
              </button>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Kode Paguyuban / Nama Pendamping Lapangan{" "}
                <span className="font-normal text-ink/50">(Opsional)</span>
              </label>
              <input
                value={kodePaguyuban}
                onChange={(e) => setKodePaguyuban(e.target.value)}
                placeholder="Misal: POKDARWIS-GBG-2025 atau Bu Endang Dukuh"
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
              <p className="mt-1 text-[10px] text-ink/50">
                Dapat diperoleh dari pengurus Pokdarwis atau Ketua KWT Gabugan.
              </p>
            </div>
          </div>

          {/* 1. Data Pribadi & Kredensial Mitra */}
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
                1
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-ink">
                  Data Pribadi &amp; Kredensial Mitra
                </h3>
                <p className="text-[11px] text-ink/60">
                  Identitas ini digunakan untuk validasi pencairan dana HerFinance serta notifikasi
                  pesanan masuk via WhatsApp.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Nama Lengkap Pemilik Usaha <span className="text-terracotta">*</span>
              </label>
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Contoh: Ibu Siti Rahayu Sunardi"
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Nomor WhatsApp Aktif <span className="text-terracotta">*</span>
                </label>
                <div className="flex items-center rounded-xl bg-cream/55 ring-1 ring-sand/30 focus-within:ring-terracotta">
                  <span className="border-r border-sand/30 px-3 py-2.5 text-xs font-semibold text-ink/70">
                    +62
                  </span>
                  <input
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="812-3456-7890"
                    className="w-full bg-transparent px-3 py-2.5 text-xs text-ink placeholder:text-ink/40 outline-none"
                  />
                </div>
                <p className="mt-1 text-[10px] text-ink/50">
                  Digunakan untuk kirim notifikasi pesanan seketika
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Alamat Email Aktif <span className="text-terracotta">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="pawon.lestari@gmail.com"
                  className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Kata Sandi Mode Usaha <span className="text-terracotta">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimal 8 karakter"
                    className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 pr-9 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-ink/45 hover:text-ink"
                    aria-label="Tampilkan kata sandi"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Ulangi Kata Sandi <span className="text-terracotta">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="konfirmasi"
                    value={form.konfirmasi}
                    onChange={handleChange}
                    placeholder="Ketik ulang sandi"
                    className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 pr-9 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-ink/45 hover:text-ink"
                    aria-label="Tampilkan konfirmasi kata sandi"
                  >
                    {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-ink/80">
                  NIK KTP Penanggung Jawab{" "}
                  <span className="font-normal text-ink/50">(Opsional)</span>
                </label>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-forest">
                  <Lock size={11} /> Data Terenkripsi
                </span>
              </div>
              <input
                name="nik"
                value={form.nik}
                onChange={handleChange}
                placeholder="3404xxxxxxxxxxxx (Opsional, mempercepat persetujuan HerFinance)"
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
            </div>
          </div>

          {/* 2. Profil Usaha & Kisah Karsa (HerStory) */}
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
                2
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-ink">
                  Profil Usaha &amp; Kisah Karsa (HerStory)
                </h3>
                <p className="text-[11px] text-ink/60">
                  Pelancong dan pembeli WaniKarya menghargai keotentikan cerita di balik setiap
                  karya yang mereka beli.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.5fr_0.8fr]">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Nama Brand / Nama Usaha <span className="text-terracotta">*</span>
                </label>
                <input
                  name="namaBrand"
                  value={form.namaBrand}
                  onChange={handleChange}
                  placeholder="Contoh: Pawon Salak Lestari Gabugan"
                  className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Tahun Berdiri <span className="text-terracotta">*</span>
                </label>
                <input
                  name="tahunBerdiri"
                  value={form.tahunBerdiri}
                  onChange={handleChange}
                  placeholder="Contoh: 2021"
                  className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Tipe Penawaran Utama <span className="text-terracotta">*</span>
              </label>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {OFFERING_TYPES.map((t) => {
                  const active = tipePenawaran === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTipePenawaran(t.id)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ring-1 ${
                        active
                          ? "bg-sage/20 text-forest ring-forest"
                          : "bg-cream/55 text-ink/75 ring-sand/30 hover:bg-cream"
                      }`}
                    >
                      <span>{t.label}</span>
                      {active && <CheckCircle2 size={14} />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-ink/80">
                Kategori Produk / Aktivitas (Pilih yang relevan){" "}
                <span className="text-terracotta">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition ring-1 ${
                        active
                          ? "bg-sage/20 text-forest ring-forest/40"
                          : "bg-cream/60 text-ink/70 ring-sand/30 hover:bg-cream"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Kisah Singkat &amp; Nilai Pemberdayaan (HerStory){" "}
                <span className="text-terracotta">*</span>
              </label>
              <textarea
                name="kisah"
                rows={3}
                value={form.kisah}
                onChange={handleChange}
                placeholder="Ceritakan bahan lokal yang Anda pakai, inspirasi keluarga, atau keterlibatan ibu-ibu tetangga dalam proses produksi..."
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
              <p className="mt-1 text-[10px] text-ink/50">
                Kisah ini akan ditinjau tim kurasi untuk ditampilkan pada etalase toko digital Anda.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Foto Sampel Produk / Suasana Rumah Produksi
              </label>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-sand/60 bg-cream/40 px-4 py-6 text-center transition hover:bg-cream/70">
                <FileImage size={22} className="text-terracotta" />
                <span className="mt-2 text-xs font-semibold text-ink">
                  {sampleFileName || "Klik atau seret foto produk terbaik ke sini"}
                </span>
                <span className="mt-1 text-[10px] text-ink/55">
                  Mendukung format JPG, PNG (Maks 5MB per berkas). Foto dapat diganti setelah toko
                  disetujui.
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={(e) => setSampleFileName(e.target.files?.[0]?.name ?? "")}
                />
              </label>
            </div>
          </div>

          {/* 3. Lokasi Produksi & Pengiriman Toko */}
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
                3
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-ink">
                  Lokasi Produksi &amp; Pengiriman Toko
                </h3>
                <p className="text-[11px] text-ink/60">
                  Pengiriman terpusat dari desa wisata memudahkan kurir menjemput paket secara
                  kolektif setiap sore.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Desa Wisata Mitra WaniKarya <span className="text-terracotta">*</span>
              </label>
              <select
                name="desaMitra"
                value={form.desaMitra}
                onChange={handleChange}
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              >
                <option>
                  Desa Wisata Gabugan, Donokerto, Turi, Sleman, D.I. Yogyakarta (Utama)
                </option>
                <option>Desa Wisata Pentingsari, Umbulharjo, Cangkringan, Sleman</option>
                <option>Desa Wisata Nglanggeran, Patuk, Gunungkidul</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Alamat Lengkap Workshop / Rumah Tinggal <span className="text-terracotta">*</span>
              </label>
              <input
                name="alamatWorkshop"
                value={form.alamatWorkshop}
                onChange={handleChange}
                placeholder="Dusun, RT/RW, nomor rumah, atau patokan di desa (misal: Samping Balai RW 02 Gabugan)"
                className="w-full rounded-xl bg-cream/55 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Ongkos Kirim Flat Area Sleman/DIY
                </label>
                <div className="flex items-center rounded-xl bg-cream/55 ring-1 ring-sand/30">
                  <span className="px-3 py-2.5 text-xs font-semibold text-ink/70">Rp</span>
                  <input
                    name="ongkirFlat"
                    value={form.ongkirFlat}
                    onChange={handleChange}
                    className="w-full bg-transparent pr-3 py-2.5 text-xs text-ink outline-none"
                  />
                </div>
                <p className="mt-1 text-[10px] text-ink/50">
                  Tarif kurir motor lokal mitra desa (standar Rp 10.000)
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Jasa Logistik Nasional yang Tersedia
                </label>
                <div className="flex items-center justify-between rounded-xl bg-cream/55 px-3.5 py-2.5 ring-1 ring-sand/30">
                  <div className="flex items-center gap-2">
                    <Truck size={15} className="text-terracotta" />
                    <span className="text-[11px] font-semibold text-ink">
                      J&amp;T Express &amp; Pos Indonesia Gabugan Hub
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-forest">Tersedia Otomatis</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Pernyataan Komitmen & Etika Usaha */}
          <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-sand/30 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-bold text-white">
                4
              </span>
              <h3 className="font-serif text-lg font-bold text-ink">
                Pernyataan Komitmen &amp; Etika Usaha
              </h3>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink/75">
              <input
                type="checkbox"
                checked={commit1}
                onChange={(e) => setCommit1(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-terracotta"
              />
              <span>
                Saya menyatakan bahwa produk kerajinan / olahan kuliner / jasa wisata yang
                didaftarkan merupakan karya orisinal atau bersumber dari komunitas lokal perempuan
                desa, serta siap menjaga standar mutu yang higienis dan bertanggung jawab.
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink/75">
              <input
                type="checkbox"
                checked={commit2}
                onChange={(e) => setCommit2(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-terracotta"
              />
              <span>
                Saya menyetujui{" "}
                <Link href="/terms" className="font-semibold text-terracotta hover:underline">
                  Kode Etik Mitra Usaha, Syarat &amp; Ketentuan
                </Link>
                , serta{" "}
                <Link href="/privacy" className="font-semibold text-terracotta hover:underline">
                  Kebijakan Privasi
                </Link>{" "}
                WaniKarya.
              </span>
            </label>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700 ring-1 ring-red-200">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-terracotta py-3.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark disabled:opacity-60"
          >
            {pending ? "Mengirim Pendaftaran..." : "Kirim Formulir Pendaftaran Mitra Usaha →"}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink/60">
            <Link href="/daftar" className="hover:text-terracotta hover:underline">
              Ingin daftar sebagai pembeli biasa? Daftar Akun Pembeli
            </Link>
            <Link href="/login" className="font-semibold text-ink hover:text-terracotta">
              Sudah punya akun penjual? Masuk ke Mode Usaha
            </Link>
          </div>
        </form>

        {/* Right Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-6">
          {/* Success Story */}
          <div className="overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-sand/30">
            <div className="relative">
              <ImageBox
                src="/images/hero.jpg"
                alt="Bu Nurul dan Pawon Salak Lestari"
                className="h-44 w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-[10px] font-medium text-sand">Kisah Sukses Mitra Gabugan</p>
                <p className="font-serif text-base font-bold">Bu Nurul &amp; Pawon Salak Lestari</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-xs italic leading-relaxed text-ink/75">
                &ldquo;Dulu dodol dan manisan salak kami hanya laku di musim liburan sekolah.
                Melalui WaniKarya, kami sekarang menerima pesanan rutin dari alumni kampus Jogja
                dan pelancong luar pulau tanpa biaya komisi yang rumit.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-terracotta">
                  NN
                </div>
                <div>
                  <p className="text-xs font-bold text-ink">Nurul Ningsih</p>
                  <p className="text-[10px] text-ink/55">Ketua Kelompok Olahan Salak Gabugan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tahapan Setelah Mendaftar */}
          <div className="rounded-3xl bg-white p-5 shadow-xs ring-1 ring-sand/30">
            <h3 className="font-serif text-base font-bold text-ink">Tahapan Setelah Mendaftar</h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta text-[11px] font-bold text-white">
                  1
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">Verifikasi Berkas &amp; Jalur</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink/65">
                    Admin WaniKarya dan Pokdarwis Gabugan meninjau kesesuaian usaha dalam 1x24 jam.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream text-[11px] font-bold text-terracotta">
                  2
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">Pendampingan Foto &amp; Etalase</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink/65">
                    Dapatkan bantuan gratis foto produk dan penataan deskripsi HerStory dari tim
                    relawan.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/20 text-[11px] font-bold text-forest">
                  3
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">Toko Aktif &amp; Mulai Berjualan</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink/65">
                    Akses Mode Usaha, catat transaksi kasir lewat HerFinance, dan terima pesanan
                    daring.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Kesulitan Mengisi Formulir */}
          <div className="rounded-3xl bg-sage/15 p-5 ring-1 ring-sage/30">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-forest">
                <MessageCircle size={15} />
              </div>
              <div>
                <p className="text-xs font-bold text-ink">Kesulitan Mengisi Formulir?</p>
                <p className="text-[10px] text-ink/60">Kader Posko Desa siap membantu langsung</p>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink/70">
              Anda juga dapat mendaftar langsung di Sekretariat Pokdarwis Desa Wisata Gabugan
              (Senin - Sabtu, 08.00 - 15.00 WIB).
            </p>
            <div className="mt-3 rounded-xl bg-white px-3.5 py-2.5 text-center text-xs font-bold text-forest ring-1 ring-sage/30">
              WhatsApp Pendamping: 0812-9876-5432
            </div>
          </div>

          <p className="text-center text-[10px] leading-relaxed text-ink/50">
            Program kolaborasi Program Pengabdian Desa Wisata Sleman bersama Inisiatif Womanpreneur
            WaniKarya.
          </p>
        </aside>
      </div>
    </div>
  );
}
