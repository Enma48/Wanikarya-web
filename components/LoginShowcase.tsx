"use client";

import { useState, useEffect } from "react";
import type { Womanpreneur } from "@/lib/data";

export default function LoginShowcase({ items }: { items: Womanpreneur[] }) {
  const [slides, setSlides] = useState<Womanpreneur[]>(items);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    setSlides([...items].sort(() => Math.random() - 0.5));
  }, [items]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-sage/20">
      {/* Tumpukan semua slide untuk animasi crossfade */}
      {slides.map((item, idx) => {
        const isActive = idx === index;
        return (
          <div
            key={item.slug}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <img
              src={item.photo}
              alt={item.name}
              className={`h-full w-full object-cover transition-transform duration-[4500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-4 pb-7">
              <div className="mb-1.5 flex items-center gap-2">
                <span className="rounded-md bg-forest/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {item.businessName}
                </span>
                <span className="text-[11px] font-medium text-white/90">
                  {item.name}
                </span>
              </div>
              <p className="line-clamp-2 font-serif text-sm italic leading-snug text-white">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
          </div>
        );
      })}

      {/* Indikator titik di lapisan paling atas */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-4 z-20 flex gap-1">
          {slides.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Lihat profil ${item.name}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === index ? "w-4 bg-sand" : "w-1.5 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}