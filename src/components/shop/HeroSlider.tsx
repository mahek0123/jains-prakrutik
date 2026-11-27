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
    <section className="relative h-[70vh] min-h-[460px] overflow-hidden">
      {heroSlides.map((s, idx) => (
        <div key={s.to} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <img src={s.image} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-hero-fade" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 md:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">{s.eyebrow}</p>
            <h1 className="mt-4 max-w-xl whitespace-pre-line font-display text-5xl font-medium leading-[1.05] md:text-7xl">{s.title}</h1>
            <div className="mt-8">
              <Button asChild variant="hero" size="lg">
                <Link to="/collection/$slug" params={{ slug: s.to }}>{s.cta}</Link>
              </Button>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((s, idx) => (
          <button key={s.to} aria-label={`Slide ${idx + 1}`} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-3 bg-foreground/30"}`} />
        ))}
      </div>
    </section>
  );
}
