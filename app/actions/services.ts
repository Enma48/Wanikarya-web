"use server";

import { revalidatePath } from "next/cache";
import { serviceCategories } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export type SellerService = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price_from: number | null;
  category: string;
  category_slug: string;
  duration: string;
  image_url: string;
  is_active: boolean;
  created_at: string;
};

export type ServiceInput = {
  name: string;
  description: string;
  price_from?: number | null;
  category_slug: string;
  duration: string;
  image_url?: string;
  is_active?: boolean;
};

export type ServiceActionResult<T = SellerService[]> = {
  ok: boolean;
  data?: T;
  error?: string;
};

async function getMyStoreId(
  supabase: Awaited<ReturnType<typeof createClient>>
): Promise<string | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("stores")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();

  return data?.id ?? null;
}

export async function getMyServicesAction(): Promise<ServiceActionResult> {
  const supabase = await createClient();
  const storeId = await getMyStoreId(supabase);
  if (!storeId) {
    return { ok: false, error: "Toko tidak ditemukan. Silakan login ulang." };
  }

  const { data, error } = await supabase
    .from("services")
    .select(
      "id, slug, name, description, price_from, category, category_slug, duration, image_url, is_active, created_at"
    )
    .eq("store_id", storeId)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    return { ok: false, error: `Gagal memuat layanan wisata: ${error.message}` };
  }

  return { ok: true, data: (data ?? []) as SellerService[] };
}

function toBaseSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "jasa-wisata"
  );
}

async function generateUniqueSlug(
  supabase: Awaited<ReturnType<typeof createClient>>,
  name: string
): Promise<string> {
  const base = toBaseSlug(name);

  const { data: existing } = await supabase
    .from("services")
    .select("slug")
    .or(`slug.eq.${base},slug.like.${base}-_%`);

  const taken = new Set((existing ?? []).map((r) => r.slug));
  if (!taken.has(base)) return base;

  let i = 2;
  while (taken.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

export async function createServiceAction(
  input: ServiceInput
): Promise<ServiceActionResult<SellerService>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Silakan login terlebih dahulu." };
  }

  const storeId = await getMyStoreId(supabase);
  if (!storeId) {
    return { ok: false, error: "Toko tidak ditemukan. Silakan login ulang." };
  }

  const name = input.name.trim();
  if (!name) return { ok: false, error: "Nama layanan wisata wajib diisi." };
  if (name.length > 120) {
    return { ok: false, error: "Nama layanan wisata maksimal 120 karakter." };
  }

  const description = input.description.trim();
  if (!description) {
    return { ok: false, error: "Deskripsi pengalaman wajib diisi." };
  }

  const duration = input.duration.trim();
  if (!duration) {
    return { ok: false, error: "Durasi pengalaman wajib diisi." };
  }

  const matchedCategory = serviceCategories.find(
    (c) => c.slug !== "semua" && c.slug === input.category_slug
  );
  if (!matchedCategory) {
    return { ok: false, error: "Kategori layanan wajib dipilih." };
  }

  let priceFrom: number | null = null;
  if (input.price_from !== undefined && input.price_from !== null) {
    if (!Number.isFinite(input.price_from) || input.price_from < 0) {
      return { ok: false, error: "Tarif partisipasi tidak boleh negatif." };
    }
    priceFrom = Math.round(input.price_from);
  }

  const imageUrl = input.image_url?.trim() || "/images/bersalak.jpg";
  const slug = await generateUniqueSlug(supabase, name);

  const { data, error } = await supabase
    .from("services")
    .insert({
      store_id: storeId,
      slug,
      name,
      description,
      price_from: priceFrom,
      category: matchedCategory.name,
      category_slug: matchedCategory.slug,
      duration,
      image_url: imageUrl,
      is_active: input.is_active ?? true,
    })
    .select(
      "id, slug, name, description, price_from, category, category_slug, duration, image_url, is_active, created_at"
    )
    .single();

  if (error || !data) {
    return {
      ok: false,
      error: `Gagal menyimpan layanan wisata: ${error?.message ?? "kesalahan tidak diketahui"}.`,
    };
  }

  revalidatePath("/her-experience");
  revalidatePath("/usaha/jasa-promo");
  revalidatePath("/cari");
  return { ok: true, data: data as SellerService };
}
