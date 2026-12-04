"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryImage {
  src: string;
  caption: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  aspectClass?: string;
  autoPlayMs?: number; // 0 = no autoplay
}

export default function ImageGallery({
  images,
  aspectClass = "aspect-4/5",
  autoPlayMs = 0,
}: ImageGalleryProps) {
  const [active, setActive] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const goNext = () => setActive((prev) => (prev + 1) % images.length);
  const goPrev = () =>
    setActive((prev) => (prev - 1 + images.length) % images.length);

  // Optional autoplay; clicking anything restarts the timer
  useEffect(() => {
    if (!autoPlayMs || images.length < 2) return;
    const timer = setTimeout(goNext, autoPlayMs);
    return () => clearTimeout(timer);
  }, [active, autoPlayMs, images.length]);

  // Keep the active thumbnail centred in the strip (strip only, not the page)
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[active];
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  // Only mount the current photo and its neighbours, so 20+ photos don't all load at once
  const isNear = (index: number) => {
    const diff = Math.abs(index - active);
    return diff <= 1 || diff >= images.length - 1;
  };

  return (
    <div className="overflow-hidden">
      <div
        className={`relative ${aspectClass} rounded-2xl overflow-hidden bg-background shadow-lg`}
      >
        {images.map(
          (image, index) =>
            isNear(index) && (
              <img
                key={image.src}
                src={image.src}
                alt={image.caption}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              />
            )
        )}

        <button
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-hero-dark" strokeWidth={2} />
        </button>
        <button
          onClick={goNext}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-hero-dark" strokeWidth={2} />
        </button>

        <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full px-3 py-1">
          {active + 1} / {images.length}
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4 md:p-5">
          <p className="text-white font-bold text-sm md:text-base leading-tight">
            {images[active].caption}
          </p>
        </div>
      </div>

      <div
        ref={stripRef}
        className="grid grid-cols-4 md:flex md:flex-nowrap gap-2 md:gap-3 md:overflow-x-auto p-1.5 mt-3 scrollbar-styled"
      >
        {images.map((image, index) => (
          <button
            key={image.src}
            ref={(el) => {
              thumbRefs.current[index] = el;
            }}
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1}: ${image.caption}`}
            className={`relative w-full aspect-square md:shrink-0 md:w-16 md:h-16 rounded-lg overflow-hidden transition-all duration-300 ${
              index === active
                ? "outline outline-2 outline-offset-2 outline-sage opacity-100"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={image.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}