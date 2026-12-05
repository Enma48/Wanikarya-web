"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, CheckCircle2, MessageCircle } from "lucide-react";
import { createServiceAction } from "@/app/actions/services";
import ImageBox from "@/components/ImageBox";
import { serviceCategories } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";

const AVAILABLE_CATEGORIES = serviceCategories.filter((c) => c.slug !== "semua");

const PRESET_IMAGES = [
  { label: "Kebun Salak", src: "/images/bersalak.jpg" },
  { label: "Batik Tulis", src: "/images/batik_1.jpg" },
  { label: "Homestay Joglo", src: "/images/homestay_1.jpg" },
  { label: "Tur Sepeda", src: "/images/sepeda_1.jpg" },
  { label: "Racik Jamu", src: "/images/Jamu_1.jpg" },
  { label: "Live-In Desa", src: "/images/live_in_1.jpg" },
];

const DURATION_SUGGESTIONS = ["2 Jam", "3 Jam", "4 Jam", "Per Malam", "2 Hari 1 Malam"];

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export default function TambahJasaWisataPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [categorySlug, setCategorySlug] = useState<string>(
    AVAILABLE_CATEGORIES[0]?.slug ?? "agrowisata"
  );
  const [priceFrom, setPriceFrom] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].src);
  const [isActive, setIsActive] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setUploadError("Format foto harus JPG, PNG, atau WebP.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError("Ukuran foto maksimal 5 MB.");
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setUploadError("Sesi login berakhir. Silakan login ulang.");
        return;
      }

      const { data: store } = await supabase
        .from("stores")
        .select("id")
        .eq("owner_id", user.id)
        .maybeSingle();

      if (!store?.id) {
        setUploadError("Toko tidak ditemukan untuk akun ini.");
        return;
      }

      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${store.id}/services/${Date.now()}.${ext}`;

      const { error } = await supabase.storage
        .from("product-images")
        .upload(filePath, file, { contentType: file.type, upsert: false });

      if (error) {
        setUploadError(`Gagal mengunggah foto: ${error.message}`);
        return;
      }

      const { data: pub } = supabase.storage.from("product-images").getPublicUrl(filePath);
      setImageUrl(pub.publicUrl);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    setSaving(true);

    const trimmedPrice = priceFrom.trim();
    const parsedPrice = trimmedPrice === "" ? null : Number(trimmedPrice);

    const res = await createServiceAction({
      name,
      description,
      price_from: parsedPrice,
      category_slug: categorySlug,
      duration,
      image_url: imageUrl,
      is_active: isActive,
    });

    if (!res.ok) {
      setSubmitError(res.error ?? "Gagal menyimpan layanan wisata.");
      setSaving(false);
      return;
    }

    router.push("/usaha/jasa-promo");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/usaha/jasa-promo"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-dark transition mb-3"
        >
          <ArrowLeft size={14} /> Kembali ke Jasa Wisata
        </Link>

        <div className="flex items-center gap-2 text-xs text-ink/60 mb-2">
          <span className="rounded-full bg-sage/20 px-2.5 py-0.5 font-bold text-forest">
            MODUL WPA-05
          </span>
          <span>• Tambah Layanan Wisata</span>
        </div>

        <h1 className="font-serif text-3xl font-bold text-ink">
          Tambah Jasa Wisata Baru
        </h1>
        <p className="mt-1 text-sm text-ink/65">
          Buat paket pengalaman agrowisata, workshop, atau akomodasi desa yang terhubung langsung ke
          pemesanan WhatsApp Anda.
        </p>
      </div>

      {/* Info WhatsApp */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-cream shadow-sm flex items-start gap-3">
        <div className="rounded-xl bg-emerald-100 p-2 shrink-0">
          <MessageCircle size={18} className="text-emerald-700" />
        </div>
        <p className="text-xs text-ink/70 leading-relaxed">
          Layanan wisata akan tampil di halaman publik <strong>HerExperience</strong>. Wisatawan
          menghubungi Anda langsung via WhatsApp untuk menyepakati jadwal, jumlah peserta, dan
          kebutuhan khusus.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 ring-1 ring-cream shadow-sm space-y-6"
      >
        {submitError && (
          <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
            ⚠ {submitError}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          {/* Kolom Kiri: Detail Layanan */}
          <div className="space-y-4">
            <div>
              <label htmlFor="service-name" className="block text-xs font-semibold text-ink mb-1.5">
                Nama Layanan Wisata <span className="text-red-600">*</span>
              </label>
              <input
                id="service-name"
                type="text"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Jelajahi Kebun Salak & Kelas Olahan Dapur Desa"
                className="w-full rounded-xl bg-cream/40 px-3.5 py-2.5 text-sm text-ink ring-1 ring-cream focus:ring-2 focus:ring-terracotta outline-none"
              />
              <p className="mt-1 text-[11px] text-ink/50">{name.length}/120 karakter</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="service-category"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Kategori Layanan <span className="text-red-600">*</span>
                </label>
                <select
                  id="service-category"
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="w-full rounded-xl bg-cream/40 px-3.5 py-2.5 text-sm text-ink ring-1 ring-cream focus:ring-2 focus:ring-terracotta outline-none"
                >
                  {AVAILABLE_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="service-price"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Tarif Partisipasi (Rp / orang)
                </label>
                <input
                  id="service-price"
                  type="number"
                  min={0}
                  step={1000}
                  value={priceFrom}
                  onChange={(e) => setPriceFrom(e.target.value)}
                  placeholder="Contoh: 85000"
                  className="w-full rounded-xl bg-cream/40 px-3.5 py-2.5 text-sm text-ink ring-1 ring-cream focus:ring-2 focus:ring-terracotta outline-none"
                />
                <p className="mt-1 text-[11px] text-ink/50">
                  Kosongkan bila tarif menyesuaikan kesepakatan WA.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="service-duration"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Durasi Pengalaman <span className="text-red-600">*</span>
              </label>
              <input
                id="service-duration"
                type="text"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Contoh: 3 Jam, Per Malam, atau 2 Hari 1 Malam"
                className="w-full rounded-xl bg-cream/40 px-3.5 py-2.5 text-sm text-ink ring-1 ring-cream focus:ring-2 focus:ring-terracotta outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {DURATION_SUGGESTIONS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDuration(preset)}
                    className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-medium text-ink/70 hover:bg-sand/50 transition"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="service-description"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Deskripsi &amp; Ringkasan Pengalaman <span className="text-red-600">*</span>
              </label>
              <textarea
                id="service-description"
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan alur kegiatan, fasilitas yang didapat peserta, titik kumpul, dan catatan persiapan..."
                className="w-full rounded-xl bg-cream/40 px-3.5 py-2.5 text-sm text-ink ring-1 ring-cream focus:ring-2 focus:ring-terracotta outline-none resize-y"
              />
            </div>

            <label className="flex items-center gap-2.5 rounded-xl bg-cream/40 px-3.5 py-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded accent-terracotta"
              />
              <span className="text-sm font-medium text-ink">
                Langsung aktifkan dan tampilkan di halaman HerExperience
              </span>
            </label>
          </div>

          {/* Kolom Kanan: Foto Sampul */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-ink">Foto Sampul Layanan</p>
            <div className="overflow-hidden rounded-2xl ring-1 ring-cream bg-cream/40">
              <ImageBox
                src={imageUrl}
                alt={name || "Pratinjau layanan wisata"}
                className="h-48 w-full object-cover"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-terracotta/50 bg-terracotta/5 px-3 py-2.5 text-xs font-semibold text-terracotta hover:bg-terracotta/10 transition">
              <Upload size={14} />
              {uploading ? "Mengunggah foto..." : "Unggah Foto Sendiri (maks. 5 MB)"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>

            {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}

            <div>
              <p className="text-[11px] font-semibold text-ink/60 mb-1.5">
                Atau pilih foto contoh desa:
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PRESET_IMAGES.map((img) => {
                  const selected = imageUrl === img.src;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImageUrl(img.src)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                        selected
                          ? "bg-terracotta text-white"
                          : "bg-cream/60 text-ink/75 hover:bg-cream"
                      }`}
                    >
                      <span className="truncate">{img.label}</span>
                      {selected && <CheckCircle2 size={12} className="shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-cream pt-4">
          <Link
            href="/usaha/jasa-promo"
            className="rounded-xl bg-cream px-4 py-2.5 text-sm font-semibold text-ink/75 hover:bg-sand/50 transition"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={saving || uploading}
            className="rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-dark disabled:opacity-50 transition"
          >
            {saving ? "Menyimpan..." : "Simpan Layanan Wisata"}
          </button>
        </div>
      </form>
    </div>
  );
}
