"use client";
import { useEffect, useRef } from "react";
import { FEATURES } from "@/lib/data";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-24 px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg,#1B5E20 0%,#0d3b12 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 50%,rgba(212,163,115,0.14),transparent 55%), radial-gradient(ellipse at 80% 20%,rgba(255,255,255,0.04),transparent 50%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(212,163,115,0.12)] border border-[rgba(212,163,115,0.3)] rounded-full px-4 py-1.5 text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              ✨ Keunggulan
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Kenapa Pilih <span className="text-[#D4A373]">Mene Ngopi?</span>
            </h2>
            <p className="text-white/55 max-w-xl mx-auto">
              Kami hadir dengan standar terbaik untuk memastikan pengalaman ngopi yang tak terlupakan.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group relative bg-white/[0.06] backdrop-blur border border-white/[0.12] rounded-[28px] p-10 text-center hover:bg-white/[0.11] hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.3)] transition-all overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A373] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[rgba(212,163,115,0.12)] border border-[rgba(212,163,115,0.25)] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-3">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
