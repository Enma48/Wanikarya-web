"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  User,
  ShoppingCart,
  LogIn,
  LogOut,
  UserPlus,
  Store,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSession } from "@/components/AuthProvider";
import { logoutAction } from "@/app/actions/auth";

const links = [
  { href: "/", label: "Homepage" },
  { href: "/her-market", label: "HerMarket" },
  { href: "/her-experience", label: "HerExperience" },
  { href: "/her-story", label: "HerStory" },
  { href: "/her-village", label: "HerVillage" },
  { href: "/about", label: "About Us" },
  { href: "/mitra", label: "Mitra Kami" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, setIsCartOpen } = useCart();
  const { session, refreshSession } = useSession();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  async function handleLogout() {
    setProfileOpen(false);
    await logoutAction();
    await refreshSession();
    router.push("/login");
    router.refresh();
  }

  useEffect(() => {
    setProfileOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

  if (
    pathname.startsWith("/usaha") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/daftar")
  ) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cream bg-paper/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-sm sm:px-6">
        <Link href="/" className="mr-2 flex shrink-0 items-center gap-2.5 font-serif text-xl font-semibold text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/wanikarya-logo.png"
            alt="Logo WaniKarya"
            className="h-20 w-auto object-contain"
          />
          <span>WaniKarya</span>
        </Link>
        <div className="hidden items-center gap-x-5 lg:flex">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={active ? "font-medium text-terracotta" : "text-ink/80 hover:text-terracotta"}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          {/* Tombol Keranjang Belanja */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink/80 transition-colors hover:bg-sand/40 hover:text-terracotta"
            aria-label="Keranjang Belanja"
          >
            <ShoppingCart size={17} />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white shadow-xs">
                {totalItems}
              </span>
            )}
          </button>

          {session ? (
            <>
              <Link
                href="/pesanan"
                className={
                  pathname.startsWith("/pesanan")
                    ? "font-medium text-terracotta"
                    : "text-ink/80 hover:text-terracotta"
                }
              >
                Pembelian Saya
              </Link>
              {session.role === "womanpreneur" && (
                <Link
                  href="/usaha/dashboard"
                  className="rounded-lg bg-sage/20 px-4 py-2 font-medium text-forest hover:bg-sage/30"
                >
                  Mode Usaha
                </Link>
              )}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-label="Menu Akun & Login"
                  aria-expanded={profileOpen}
                  title={session.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-white transition hover:bg-terracotta-dark"
                >
                  <User size={16} aria-hidden />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 z-50 mt-2 w-60 rounded-2xl bg-white p-2 shadow-lg ring-1 ring-sand/30">
                    <div className="border-b border-cream px-3 py-2.5">
                      <p className="text-xs font-bold text-ink">{session.name}</p>
                      <p className="text-[11px] text-ink/55">
                        {session.role === "womanpreneur"
                          ? `Womanpreneur • ${session.storeName ?? "Toko Saya"}`
                          : "Pembeli Terdaftar"}
                      </p>
                    </div>
                    <div className="py-1.5 space-y-0.5 text-xs">
                      <Link
                        href="/pesanan"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-ink/80 transition hover:bg-cream hover:text-terracotta"
                      >
                        <ShoppingBag size={14} />
                        Pembelian Saya
                      </Link>
                      {session.role === "womanpreneur" && (
                        <Link
                          href="/usaha/dashboard"
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-ink/80 transition hover:bg-cream hover:text-terracotta"
                        >
                          <Store size={14} />
                          Mode Usaha
                        </Link>
                      )}
                      <div className="my-1 border-t border-cream" />
                      <Link
                        href="/login"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-terracotta transition hover:bg-cream"
                      >
                        <LogIn size={14} />
                        Masuk / Ganti Akun
                      </Link>
                      <Link
                        href="/daftar"
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-ink/80 transition hover:bg-cream hover:text-terracotta"
                      >
                        <UserPlus size={14} />
                        Daftar Akun Baru
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-red-700 transition hover:bg-red-50"
                      >
                        <LogOut size={14} />
                        Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-terracotta px-4 py-2 text-xs font-medium text-white hover:bg-terracotta-dark sm:px-5 sm:text-sm"
            >
              Login
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream text-ink transition hover:bg-sand/40 lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-cream bg-paper px-4 pb-5 pt-3 shadow-md lg:hidden sm:px-6">
          <div className="grid gap-1 sm:grid-cols-2">
            {links.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-terracotta/10 text-terracotta"
                      : "text-ink/80 hover:bg-cream hover:text-terracotta"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/kontak"
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                pathname.startsWith("/kontak")
                  ? "bg-terracotta/10 text-terracotta"
                  : "text-ink/80 hover:bg-cream hover:text-terracotta"
              }`}
            >
              Contact Us
            </Link>
            <Link
              href="/daftar-penjual"
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-forest hover:bg-sage/15"
            >
              Daftar Penjual (Womanpreneur)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
