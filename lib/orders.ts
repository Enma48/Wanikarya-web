export type OrderStatus = "dibayarkan" | "dikemas" | "dikirim" | "selesai" | "dibatalkan";
export type Actor = "Buyer" | "Womanpreneur" | "Sistem";

export type OrderItem = { name: string; price: number; normalPrice?: number; qty: number; image?: string; categorySlug?: string }; // price = harga satuan SETELAH promo; normalPrice diisi bila ada promo (disalin saat order dibuat)
export type HistoryEntry = { status: OrderStatus; at: string; by: Actor };
export type Order = {
  kode: string; // WK-TTTTBBHH-nnnnn
  storeSlug: string;
  storeName: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  address: string;
  items: OrderItem[];
  shipping: number; // ongkir: informasi, bukan pendapatan
  status: OrderStatus;
  createdAt: string;
  history: HistoryEntry[];
  ekspedisi?: string;
  resi?: string;
  cancelReason?: string;
  cancelledBy?: Actor;
  buyerNote?: string;
  paymentMethod?: "qris" | "va" | "cod";
  paymentStatus?: "paid_demo" | "refunded_demo";
};

export const STATUS_LABEL: Record<OrderStatus, string> = {
  dibayarkan: "Dibayarkan",
  dikemas: "Dikemas",
  dikirim: "Dikirim",
  selesai: "Pesanan Selesai",
  dibatalkan: "Dibatalkan",
};
export const STATUS_STYLE: Record<OrderStatus, string> = {
  dibayarkan: "bg-sand/40 text-ink",
  dikemas: "bg-sage/20 text-forest",
  dikirim: "bg-sky-100 text-sky-800",
  selesai: "bg-emerald-100 text-emerald-800",
  dibatalkan: "bg-red-100 text-red-700",
};
export const PAYMENT_LABEL: Record<"qris" | "va" | "cod", string> = {
  qris: "QRIS (Simulasi)",
  va: "Virtual Account (Simulasi)",
  cod: "Bayar di Tempat / COD (Simulasi)",
};
export const EKSPEDISI = ["J&T Express", "Kurir BUMDes Gabugan"] as const; // daftar tetap sesuai rpc_ship_order
export const RESPONSE_MS = 2 * 24 * 3600 * 1000; // SKN-08
export const AUTO_DONE_MS = 7 * 24 * 3600 * 1000; // SKN-12

export const subtotal = (o: Order) => o.items.reduce((s, i) => s + i.price * i.qty, 0);
export const total = (o: Order) => subtotal(o) + o.shipping;
export const doneAt = (o: Order) => o.history.find((h) => h.status === "selesai")?.at;

export function cancelText(o: Order) {
  if (o.cancelledBy === "Womanpreneur") return `Ditolak penjual: ${o.cancelReason}`; // SKN-09
  if (o.cancelledBy === "Buyer") return "Dibatalkan oleh pembeli.";
  return "Dibatalkan otomatis karena penjual tidak merespons dalam 2×24 jam."; // FR-ORD-15
}

// ---- Helper tampilan ----
export function sisaWaktu(deadlineIso: string) {
  const ms = new Date(deadlineIso).getTime() - Date.now();
  if (ms <= 0) return "batas waktu terlewati";
  const jam = Math.floor(ms / 3600000);
  const menit = Math.floor((ms % 3600000) / 60000);
  return `${jam} jam ${menit} menit`;
}
const dtf = new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta",
});
export const fmtDate = (iso: string) => dtf.format(new Date(iso)) + " WIB";
export const addMs = (iso: string, ms: number) => new Date(new Date(iso).getTime() + ms).toISOString();
export const itemsSummary = (o: Order) =>
  o.items[0].name + (o.items.length > 1 ? ` +${o.items.length - 1} produk lain` : "");
export const monthKey = (iso: string) => iso.slice(0, 7); // "2026-11"
export const monthLabel = (key: string, style: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("id-ID", { month: style, year: style === "long" ? "numeric" : undefined, timeZone: "Asia/Jakarta" })
    .format(new Date(`${key}-15T12:00:00+07:00`));