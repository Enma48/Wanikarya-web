// Katalog desa dan toko dari Supabase (hanya dipakai di server).
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Product, Service, Village, Womanpreneur } from "./data";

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

export const fetchProducts = cache(async (): Promise<Product[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, stores!inner(slug)")
    .eq("is_active", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Gagal memuat produk: ${error.message}`);

  return (data ?? []).map((r): Product => {
    const s = Array.isArray(r.stores) ? r.stores[0] : r.stores;
    return {
      slug: r.slug,
      name: r.name,
      description: r.description,
      price: r.price,
      promoPercent: r.promo_percent ?? undefined,
      stock: r.stock,
      categorySlug: r.category_slug,
      storeSlug: s?.slug ?? "",
      image: r.image_url,
      label: r.label ?? "",
      highlights: [r.highlights?.[0] ?? "", r.highlights?.[1] ?? ""],
      featured: r.is_featured,
      createdAt: r.created_at,
      weight: r.weight ?? undefined,
      packaging: r.packaging ?? undefined,
      pirt: r.pirt ?? undefined,
      halal: r.halal ?? undefined,
    };
  });
});

export const fetchServices = cache(async (): Promise<Service[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*, stores!inner(slug)")
    .eq("is_active", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Gagal memuat jasa wisata: ${error.message}`);

  return (data ?? []).map((r): Service => {
    const s = Array.isArray(r.stores) ? r.stores[0] : r.stores;
    return {
      slug: r.slug,
      name: r.name,
      description: r.description,
      priceFrom: r.price_from ?? undefined,
      category: r.category,
      categorySlug: r.category_slug,
      duration: r.duration,
      storeSlug: s?.slug ?? "",
      gallery: r.gallery_urls ?? [],
      image: r.image_url,
      createdAt: r.created_at,
    };
  });
});
