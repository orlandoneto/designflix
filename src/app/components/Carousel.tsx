"use client";
import { useRef } from "react";

export default function Carousel({ title = "Artes de Carnaval" }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollBy = (delta: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const items = Array.from({ length: 6 });
  return (
    <section className="px-6 py-12 bg-[#111] text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{title}</h2>
        <div className="relative">
          <button
            aria-label="Anterior"
            onClick={() => scrollBy(-340)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20"
          >
            ◀
          </button>
          <div
            ref={ref}
            className="flex gap-4 overflow-x-auto scroll-smooth px-12 pb-2"
          >
            {items.map((_, i) => (
              <div
                key={i}
                className="min-w-[300px] aspect-[3/4] rounded-xl bg-gradient-to-br from-pink-600 to-orange-600 border border-white/10"
              >
                <div className="h-full w-full flex items-center justify-center text-white/80">
                  Carnaval {i + 1}
                </div>
              </div>
            ))}
          </div>
          <button
            aria-label="Próximo"
            onClick={() => scrollBy(340)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20"
          >
            ▶
          </button>
        </div>
      </div>
    </section>
  );
}