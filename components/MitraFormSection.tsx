"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock } from "lucide-react";
import { useSession } from "@/components/AuthProvider";

export default function MitraFormSection() {
  const { session } = useSession();
  const [form, setForm] = useState({
    organisasi: "",
    jenisMitra: "",
    pic: "",
    email: "",
    telepon: "",
    lokasi: "",
    kolaborasi: "",
    pesan: "",
  });
  const [validationError, setValidationError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (validationError) setValidationError(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session) return;

    const requiredFilled =
      form.organisasi.trim() &&
      form.jenisMitra.trim() &&
      form.pic.trim() &&
      form.email.trim() &&
      form.telepon.trim() &&
      form.lokasi.trim() &&
      form.kolaborasi.trim();

    if (!requiredFilled) {
      setValidationError(true);
      setSubmitted(false);
      return;
    }

    setValidationError(false);
    setSubmitted(true);
  }

  return (
    <section id="form-kemitraan" className="bg-cream/65 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_0.9fr]">
        {/* Form Card */}
        <div className="rounded-3xl bg-white p-7 shadow-xs ring-1 ring-sand/30 md:p-9">
          <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
            05 / Pengajuan Kemitraan
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink">
            Formulir Pengajuan Kemitraan
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-ink/65">
            Pengajuan kemitraan memerlukan akun WaniKarya yang aktif. Pastikan seluruh kolom wajib
            terisi dengan benar.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Nama Organisasi / Desa <span className="text-terracotta">*</span>
                </label>
                <input
                  name="organisasi"
                  value={form.organisasi}
                  onChange={handleChange}
                  placeholder="Contoh: Desa Wisata Gabugan"
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Jenis Mitra <span className="text-terracotta">*</span>
                </label>
                <select
                  name="jenisMitra"
                  value={form.jenisMitra}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                >
                  <option value="">Pilih jenis mitra</option>
                  <option value="Desa Wisata">Desa Wisata</option>
                  <option value="Pemerintah / Pengelola Desa">Pemerintah / Pengelola Desa</option>
                  <option value="Institusi Pendidikan">Institusi Pendidikan</option>
                  <option value="Organisasi / Komunitas">Organisasi / Komunitas</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Nama PIC <span className="text-terracotta">*</span>
                </label>
                <input
                  name="pic"
                  value={form.pic}
                  onChange={handleChange}
                  placeholder="Nama lengkap penanggung jawab"
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Email <span className="text-terracotta">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="nama@organisasi.id"
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Nomor Telepon / WhatsApp <span className="text-terracotta">*</span>
                </label>
                <input
                  name="telepon"
                  value={form.telepon}
                  onChange={handleChange}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                  Lokasi <span className="text-terracotta">*</span>
                </label>
                <input
                  name="lokasi"
                  value={form.lokasi}
                  onChange={handleChange}
                  placeholder="Kabupaten / Kota, Provinsi"
                  className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Bentuk Kolaborasi yang Diharapkan <span className="text-terracotta">*</span>
              </label>
              <textarea
                name="kolaborasi"
                rows={3}
                value={form.kolaborasi}
                onChange={handleChange}
                placeholder="Jelaskan program atau bentuk sinergi yang ingin dijalankan bersama WaniKarya"
                className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink/80">
                Pesan Tambahan <span className="font-normal text-ink/50">(Opsional)</span>
              </label>
              <textarea
                name="pesan"
                rows={2}
                value={form.pesan}
                onChange={handleChange}
                placeholder="Informasi tambahan atau jadwal diskusi yang diinginkan"
                className="w-full rounded-xl bg-cream/60 px-3.5 py-2.5 text-xs text-ink placeholder:text-ink/40 ring-1 ring-sand/30 outline-none focus:ring-terracotta"
              />
            </div>

            <button
              type="submit"
              disabled={!session}
              className="rounded-xl bg-terracotta px-6 py-3 text-xs font-semibold text-white transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Ajukan Kemitraan
            </button>
          </form>
        </div>

        {/* Status Summary */}
        <div>
          <span className="text-[11px] font-bold tracking-widest text-terracotta uppercase">
            Ringkasan Status Formulir
          </span>
          <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
            3 Keadaan Formulir Kemitraan
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink/65">
            Panduan visual respons sistem berdasarkan status autentikasi dan kelengkapan data
            pengajuan.
          </p>

          <div className="mt-6 space-y-4">
            <div
              className={`rounded-2xl bg-white p-5 ring-1 transition ${
                !session
                  ? "ring-sand shadow-xs"
                  : "opacity-65 ring-sand/30"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cream text-terracotta">
                  <Lock size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-ink">(a) Belum Login</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/70">
                    Silakan masuk ke akun WaniKarya terlebih dahulu untuk mengirimkan pengajuan
                    kemitraan.
                  </p>
                  {!session && (
                    <Link
                      href="/login"
                      className="mt-2 inline-block text-xs font-semibold text-terracotta hover:underline"
                    >
                      Masuk ke Akun →
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl bg-red-50/90 p-5 ring-1 transition ${
                validationError
                  ? "ring-red-400 shadow-xs"
                  : "ring-red-200/70"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                  <AlertCircle size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-red-900">(b) Kesalahan Validasi</p>
                  <p className="mt-1 text-xs leading-relaxed text-red-800/80">
                    Mohon lengkapi seluruh kolom wajib bertanda (*) termasuk Bentuk Kolaborasi yang
                    diharapkan sebelum mengirim.
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl bg-sage/15 p-5 ring-1 transition ${
                submitted
                  ? "ring-forest shadow-xs"
                  : "ring-sage/30"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                  <CheckCircle2 size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest">(c) Formulir Terkirim</p>
                  <p className="mt-1 text-xs leading-relaxed text-forest/80">
                    Pengajuan kemitraan Anda telah diterima. Tim WaniKarya akan menghubungi PIC
                    melalui email atau WhatsApp dalam 3–5 hari kerja.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
