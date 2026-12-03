// Katalog desa dan toko dari Supabase (hanya dipakai di server).
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Village, Womanpreneur } from "./data";

export const fetchVillages = cache(async (): Promise<Village[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("villages")
    .select(
      "slug, name, location, description, clusters, facilities, badge, elevation, families, water_source"
    )
    .eq("is_approved", true)
    .order("name", { ascending: true });

  if (error) throw new Error(`Gagal memuat desa: ${error.message}`);

  return (data ?? []).map((r): Village => ({
    slug: r.slug,
    name: r.name,
    location: r.location,
    description: r.description,
    clusters: r.clusters,
    facilities: r.facilities ?? "",
    badge: r.badge ?? "",
    elevation: r.elevation ?? undefined,
    families: r.families ?? undefined,
    waterSource: r.water_source ?? undefined,
  }));
});

export const fetchStores = cache(async (): Promise<Womanpreneur[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stores")
    .select(
      "slug, owner_name, business_name, category, quote, description, photo_url, since_year, verified, villages!inner(slug)"
    )
    .eq("verified", true)
    .eq("is_active", true)
    .eq("villages.is_approved", true);

  if (error) throw new Error(`Gagal memuat toko: ${error.message}`);

  return (data ?? []).map((r): Womanpreneur => {
    const v = Array.isArray(r.villages) ? r.villages[0] : r.villages;
    return {
      slug: r.slug,
      name: r.owner_name,
      businessName: r.business_name,
      category: r.category,
      villageSlug: v?.slug ?? "",
      quote: r.quote ?? "",
      description: r.description,
      photo: r.photo_url ?? "",
      since: r.since_year ?? 0,
      verified: r.verified,
    };
  });
});
