"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CloseIcon } from "./icons";

export function Gallery({
  images,
  altBase,
  captions = [],
}: {
  images: string[];
  altBase: string;
  captions?: string[];
}) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (active !== null && e.key === "ArrowRight")
        setActive((active + 1) % images.length);
      if (active !== null && e.key === "ArrowLeft")
        setActive((active - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-cream"
            aria-label={`Open image: ${captions[i] ?? altBase}`}
          >
            <Image
              src={src}
              alt={`${altBase} - ${captions[i] ?? "gallery image"}`}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {captions[i] && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-2 text-left text-[11px] font-medium text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                {captions[i]}
              </span>
            )}
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-ivory hover:bg-white/20"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
          <div
            className="relative h-[78vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active]}
              alt={`${altBase} - ${captions[active] ?? "gallery image"}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
