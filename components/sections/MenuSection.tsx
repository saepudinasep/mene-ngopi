"use client";
import { useState, useEffect, useRef } from "react";
import { MENU_ITEMS, MENU_TABS, wa } from "@/lib/data";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.cat === active);

  return (
    <section
      id="menu"
      className="py-24 px-6"
      style={{ background: "linear-gradient(180deg,#F8F9FA,#fff)" }}
    >
      <div className="dark:hidden absolute inset-0" style={{ background: "linear-gradient(180deg,#F8F9FA,#fff)" }} />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              🍽️ Menu Favorit
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Pilihan <span className="text-[#D4A373]">Terbaik</span> Kami
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Dari specialty coffee hingga non-coffee dan makanan lezat, semua ada di Mene Ngopi.
            </p>
          </div>
        </Reveal>

        {/* Tabs */}
        <Reveal>
          <div className="flex justify-center gap-2 flex-wrap mb-12">
            {MENU_TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${
                  active === t.id
                    ? "bg-gradient-to-r from-[#1B5E20] to-[#388E3C] text-white border-transparent shadow-[0_4px_20px_rgba(27,94,32,0.3)]"
                    : "border-black/10 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-[#1B5E20] hover:text-[#1B5E20] dark:hover:text-[#D4A373]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={i * 40}>
              <div className="bg-white dark:bg-[#1a2332] rounded-[28px] overflow-hidden border border-black/[0.05] dark:border-white/[0.06] shadow-sm menu-card-hover group">
                {/* Image */}
                <div
                  className="h-44 flex items-center justify-center text-[56px] relative overflow-hidden"
                  style={{ background: item.bg }}
                >
                  <span className="relative z-10 group-hover:scale-110 transition-transform duration-500">{item.emoji}</span>
                  {item.tag && (
                    <span className="absolute top-3 right-3 bg-[rgba(212,163,115,0.92)] text-[#111827] text-[10px] font-bold px-2.5 py-1 rounded-full z-10">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">{item.name}</h3>
                    <span className="text-yellow-400 text-xs font-semibold flex items-center gap-0.5">⭐ {item.rating}</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-[#1B5E20] dark:text-[#D4A373] text-base">{item.price}</span>
                    <a
                      href={wa(`Halo Mene Ngopi! Saya ingin pesan ${item.name} (${item.price}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1B5E20] to-[#388E3C] text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(27,94,32,0.4)] transition-all"
                    >
                      Pesan →
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
