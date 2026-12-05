"use server";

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
