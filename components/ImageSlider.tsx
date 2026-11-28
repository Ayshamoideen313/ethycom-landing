"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Slide {
  src: string;
  tag: string;
}

interface ImageSliderProps {
  slides: Slide[];
  aspectClass?: string;
  intervalMs?: number;
  badge?: string;
}

export default function ImageSlider({
  slides,
  aspectClass = "aspect-4/3",
  intervalMs = 5000,
  badge,
}: ImageSliderProps) {
  const [active, setActive] = useState(0);

  // Auto-advance; clicking an arrow or dot restarts the timer
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearTimeout(timer);
  }, [active, intervalMs, slides.length]);

  const goNext = () => setActive((prev) => (prev + 1) % slides.length);
  const goPrev = () =>
    setActive((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div
      className={`relative ${aspectClass} rounded-2xl overflow-hidden bg-card shadow-lg`}
    >
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.tag}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {badge && (
        <div className="absolute top-4 left-4 bg-white/15 backdrop-blur-md border border-white/30 text-white text-xs font-semibold rounded-full px-3.5 py-1.5">
          {badge}
        </div>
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

      <div
        className={`absolute bottom-5 left-5 px-4 py-2 rounded-full backdrop-blur-sm text-xs md:text-sm font-semibold text-white transition-colors duration-500 ${
          active % 2 === 0 ? "bg-sage/85" : "bg-slate/85"
        }`}
      >
        {slides[active].tag}
      </div>

      <div className="absolute bottom-5 right-5 flex gap-1.5">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === active ? "w-5 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}