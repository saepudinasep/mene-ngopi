"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal">{children}</div>;
}

export default function TestimoniSection() {
  const [idx, setIdx] = useState(0);
  const perPage = typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 3;
  const total = Math.ceil(TESTIMONIALS.length / perPage);

  const next = useCallback(() => setIdx((v) => (v + 1) % total), [total]);
  const prev = useCallback(() => setIdx((v) => (v - 1 + total) % total), [total]);

  useEffect(() => {
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next]);

  const visible = TESTIMONIALS.slice(idx * perPage, idx * perPage + perPage);

  return (
    <section id="testimoni" className="py-24 px-6 overflow-hidden bg-white dark:bg-[#0d1520]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              💬 Testimoni
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Kata <span className="text-[#D4A373]">Pelanggan</span> Kami
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Lebih dari 100 ulasan bintang 5 dari pelanggan setia Mene Ngopi.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {visible.map((t) => (
              <div
                key={t.id}
                className="bg-white dark:bg-[#1a2332] border border-black/[0.06] dark:border-white/[0.08] rounded-[28px] p-8 shadow-sm"
              >
                <div className="font-display text-5xl text-[#D4A373] leading-none mb-3">&ldquo;</div>
                <div className="text-yellow-400 mb-3 text-sm tracking-wide">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#388E3C] flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-xl bg-[#F8F9FA] dark:bg-[#1a2332] border border-black/10 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-[#1B5E20] hover:text-white hover:border-[#1B5E20] transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-7 bg-[#1B5E20]" : "w-2 bg-black/15 dark:bg-white/20"}`}
              />
            ))}
            <button
              onClick={next}
              className="w-11 h-11 rounded-xl bg-[#F8F9FA] dark:bg-[#1a2332] border border-black/10 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-[#1B5E20] hover:text-white hover:border-[#1B5E20] transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
