import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/catalog";

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-[65vh] min-h-[420px] max-h-[720px] overflow-hidden">
      {heroSlides.map((s, idx) => (
        <div key={s.to} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <img src={s.image} alt="" className="absolute inset-0 size-full object-cover object-center" />
          <div className="absolute inset-0 bg-hero-fade" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent sm:hidden" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 md:px-8">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary">{s.eyebrow}</p>
            <h1 className="mt-3 sm:mt-4 max-w-xl whitespace-pre-line font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] text-foreground">
              {s.title}
            </h1>
            <div className="mt-6 sm:mt-8">
              <Button asChild variant="hero" size="lg" className="rounded-full px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold shadow-md active:scale-95 transition">
                <Link to="/collection/$slug" params={{ slug: s.to }}>{s.cta}</Link>
              </Button>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-5 sm:bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1.5 sm:gap-2 z-10">
        {heroSlides.map((s, idx) => (
          <button
            key={s.to}
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className="p-1.5 group cursor-pointer touch-manipulation"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                idx === i ? "w-7 sm:w-8 bg-primary" : "w-2.5 sm:w-3 bg-foreground/35 group-hover:bg-foreground/60"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
