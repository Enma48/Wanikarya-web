export type Village = {
  slug: string; name: string; location: string; description: string;
  clusters: number; facilities: string; badge: string;
  elevation?: string; families?: string; waterSource?: string;
};

export type Womanpreneur = {
  slug: string; name: string; businessName: string; category: string;
  villageSlug: string; quote: string; description: string;
  photo: string; since: number; verified: boolean;
};

export type Product = {
  slug: string; name: string; description: string; price: number;
  promoPercent?: number; stock: number;
  categorySlug: string; storeSlug: string; image: string;
  label: string; highlights: [string, string]; featured?: boolean; createdAt: string;
  weight?: string; packaging?: string; pirt?: string; halal?: string;
};

export type Service = {
  slug: string; name: string; description: string; priceFrom?: number;
  category: string; categorySlug: string; duration: string; storeSlug: string; gallery?: string[]; image: string; createdAt: string;
};

export const categories = [
  { slug: "kuliner", name: "Kuliner", sub: "Oleh-oleh & Pawon" },
  { slug: "kerajinan", name: "Kerajinan", sub: "Anyam & Ukir" },
  { slug: "fashion", name: "Fashion & Aksesoris", sub: "Batik & Tenun" },
  { slug: "pertanian", name: "Pertanian & Kebun", sub: "Hasil Tani Alami" },
  { slug: "rumah-tangga", name: "Rumah Tangga", sub: "Perabot & Wadah" },
  { slug: "lainnya", name: "Lainnya", sub: "Herbal & Khusus" },
] as const;

export const serviceCategories = [
  { slug: "semua", name: "Semua Layanan" },
  { slug: "akomodasi", name: "Akomodasi" },
  { slug: "pemanduan-tour", name: "Pemanduan & Tour" },
  { slug: "kuliner", name: "Kuliner" },
  { slug: "workshop-kreativitas", name: "Workshop & Kreativitas" },
  { slug: "agrowisata", name: "Agrowisata" },
  { slug: "aktivitas-alam", name: "Aktivitas Alam" },
  { slug: "budaya-tradisi", name: "Budaya & Tradisi" },
  { slug: "event-paket", name: "Event & Paket" },
] as const;