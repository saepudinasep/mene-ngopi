"use client";
import { useEffect, useRef } from "react";
import { wa } from "@/lib/data";

export default function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.2 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  return (
    <section
      className="relative py-28 px-6 text-center overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0a0f1a,#111827)" }}
    >
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 50%,rgba(27,94,32,0.3),transparent 60%),radial-gradient(ellipse at 80% 50%,rgba(212,163,115,0.14),transparent 60%)" }} />

      <div ref={ref} className="reveal relative z-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[rgba(212,163,115,0.1)] border border-[rgba(212,163,115,0.3)] rounded-full px-4 py-2 text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-6">
          ☕ Special Offer
        </div>
        <h2 className="font-display text-4xl md:text-6xl font-black text-white leading-tight mb-5">
          Siap Menikmati<br />
          Secangkir{" "}
          <span className="italic text-[#D4A373]">Kopi</span>{" "}
          Hari Ini?
        </h2>
        <p className="text-white/50 text-lg mb-10">
          Hubungi kami sekarang untuk reservasi meja atau tanya menu favorit Anda.
        </p>
        <a
          href={wa("Halo Mene Ngopi! Saya ingin pesan dan reservasi.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold text-lg px-10 py-5 rounded-2xl anim-pulse-wa hover:-translate-y-1 transition-all"
        >
          <span className="text-xl">💬</span>
          Chat WhatsApp Sekarang
        </a>
      </div>
    </section>
  );
}
