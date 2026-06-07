"use client";
import { useEffect, useRef } from "react";
import { BUSINESS, wa } from "@/lib/data";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const contacts = [
  {
    icon: "💬",
    title: "WhatsApp",
    value: BUSINESS.waDisplay,
    href: wa("Halo Mene Ngopi! Saya ingin bertanya."),
    btnLabel: "Hubungi Kami",
    btnStyle: "bg-gradient-to-r from-[#1B5E20] to-[#388E3C] text-white shadow-[0_6px_20px_rgba(27,94,32,0.35)]",
    iconBg: "bg-[rgba(37,211,102,0.1)]",
  },
  {
    icon: "📸",
    title: "Instagram",
    value: BUSINESS.instagram,
    href: "https://instagram.com/menengopi",
    btnLabel: "Follow Us",
    btnStyle: "bg-gradient-to-r from-[#e1306c] to-[#833ab4] text-white shadow-[0_6px_20px_rgba(225,48,108,0.35)]",
    iconBg: "bg-[rgba(225,48,108,0.1)]",
  },
  {
    icon: "👍",
    title: "Facebook",
    value: BUSINESS.facebook,
    href: "https://facebook.com/menengopi",
    btnLabel: "Like Page",
    btnStyle: "bg-gradient-to-r from-[#1877F2] to-[#0a4fcc] text-white shadow-[0_6px_20px_rgba(24,119,242,0.35)]",
    iconBg: "bg-[rgba(24,119,242,0.1)]",
  },
];

export default function KontakSection() {
  return (
    <section id="kontak" className="py-24 px-6 text-center bg-white dark:bg-[#0a0f1a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              📞 Kontak
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Hubungi <span className="text-[#D4A373]">Kami</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Ada pertanyaan atau ingin reservasi? Kami siap melayani Anda.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 bg-white dark:bg-[#1a2332] border border-black/[0.06] dark:border-white/[0.08] rounded-[28px] p-10 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all group"
              >
                <div className={`w-16 h-16 ${c.iconBg} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                  {c.icon}
                </div>
                <div>
                  <div className="font-display font-bold text-gray-900 dark:text-white text-lg mb-1">{c.title}</div>
                  <div className="text-gray-400 text-sm">{c.value}</div>
                </div>
                <span className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-xl ${c.btnStyle} hover:-translate-y-0.5 transition-transform`}>
                  {c.btnLabel}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
