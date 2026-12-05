"use client";

import { useState, useEffect } from "react";

type ServiceGalleryProps = {
  mainImage: string;
  gallery?: string[];
  title: string;
};

export default function ServiceGallery({
  mainImage,
  gallery = [],
  title,
}: ServiceGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Semua foto unik selain mainImage tetap masuk ke lightbox
  const allExtraPhotos = Array.from(
    new Set(gallery.filter((url) => url && url !== mainImage))
  );
  const allPhotos = [mainImage, ...allExtraPhotos];

  // Yang ditampilin di grid halaman cuma maksimal 2 foto tambahan
  const visibleExtraPhotos = allExtraPhotos.slice(0, 2);
  const remainingCount = allExtraPhotos.length - visibleExtraPhotos.length;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % allPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, allPhotos.length]);

  return (
    <>
      {visibleExtraPhotos.length === 0 ? (
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="group relative block h-[260px] w-full cursor-zoom-in overflow-hidden rounded-2xl md:h-[420px]"
        >
          <img
            src={mainImage}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </button>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:h-[420px] md:grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative h-[260px] min-h-0 w-full cursor-zoom-in overflow-hidden rounded-2xl md:col-span-2 md:h-full"
          >
            <img
              src={mainImage}
              alt={title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </button>

          <div className="grid min-h-0 grid-cols-2 gap-4 md:h-full md:grid-cols-1 md:grid-rows-2">
            {visibleExtraPhotos.map((url, idx) => {
              const isLastSlot = idx === 1 && remainingCount > 0;
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveIndex(idx + 1)}
                  className="group relative aspect-[4/3] min-h-0 w-full cursor-zoom-in overflow-hidden rounded-2xl md:aspect-auto md:h-full"
                >
                  <img
                    src={url}
                    alt={`${title} - foto ${idx + 2}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  {isLastSlot && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/55 transition group-hover:bg-black/65">
                      <span className="text-sm font-semibold text-white md:text-base">
                        +{remainingCount} foto lainnya
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox Modal Full Image */}
      {activeIndex !== null && (
        <div
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup pratinjau"
            className="absolute top-4 right-4 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-white/25"
          >
            Tutup ✕
          </button>

          {allPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + allPhotos.length) % allPhotos.length
                  );
                }}
                aria-label="Foto sebelumnya"
                className="absolute left-4 rounded-full bg-white/15 px-3.5 py-2 text-lg text-white hover:bg-white/25"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % allPhotos.length);
                }}
                aria-label="Foto berikutnya"
                className="absolute right-4 rounded-full bg-white/15 px-3.5 py-2 text-lg text-white hover:bg-white/25"
              >
                ›
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
          >
            <img
              src={allPhotos[activeIndex]}
              alt={`${title} - foto ${activeIndex + 1}`}
              className="max-h-[82vh] max-w-full rounded-xl object-contain"
            />
            <span className="text-xs text-white/80">
              {activeIndex + 1} / {allPhotos.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}