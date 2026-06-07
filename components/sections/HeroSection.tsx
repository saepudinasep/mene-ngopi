"use client";
import { wa } from "@/lib/data";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0a0f1a 0%,#111827 40%,#1a2e1c 100%)" }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,163,115,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(212,163,115,0.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Orbs */}
      <div className="absolute top-[-80px] right-[-80px] w-[480px] h-[480px] rounded-full pointer-events-none anim-orb"
        style={{ background: "radial-gradient(circle,rgba(27,94,32,.45),transparent)", filter: "blur(72px)" }} />
      <div className="absolute bottom-[80px] left-[-60px] w-[300px] h-[300px] rounded-full pointer-events-none anim-float-slow"
        style={{ background: "radial-gradient(circle,rgba(212,163,115,.22),transparent)", filter: "blur(64px)" }} />

      {/* Floating beans */}
      {[
        { top:"14%", left:"7%", size:20, delay:"0s", dur:"9s" },
        { top:"62%", left:"4%", size:14, delay:"1.5s", dur:"11s" },
        { top:"28%", right:"5%", size:18, delay:"2s", dur:"8s" },
        { top:"76%", right:"8%", size:22, delay:"0.5s", dur:"13s" },
      ].map((b, i) => (
        <div
          key={i}
          className="absolute pointer-events-none opacity-20"
          style={{
            top: b.top, left: (b as { left?: string }).left, right: (b as { right?: string }).right,
            fontSize: b.size,
            animation: `floatAnim ${b.dur} ease-in-out infinite ${b.delay}`,
          }}
        >
          ☕
        </div>
      ))}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left */}
        <div className="anim-hero-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-[rgba(212,163,115,0.35)] bg-[rgba(212,163,115,0.08)] rounded-full px-4 py-2 text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-6">
            ✨ #1 Coffee Shop di Cirebon
          </div>

          <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.1] mb-6">
            Tempat{" "}
            <span className="italic text-[#D4A373]">Ngopi</span>
            <br />Favorit di
            <br />Cirebon
          </h1>

          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
            Nikmati kopi pilihan, suasana nyaman, dan pengalaman nongkrong yang berkesan bersama Mene Ngopi. Tempat terbaik untuk bersantai, bekerja, dan berkumpul.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1B5E20] to-[#388E3C] text-white font-semibold px-8 py-4 rounded-2xl shadow-[0_8px_30px_rgba(27,94,32,0.4)] hover:shadow-[0_14px_40px_rgba(27,94,32,0.55)] hover:-translate-y-1 transition-all"
            >
              ☕ Lihat Menu
            </a>
            <a
              href={wa("Halo Mene Ngopi! Saya ingin reservasi meja.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 hover:border-white/60 hover:-translate-y-1 transition-all"
            >
              💬 Reservasi via WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            {[
              { num: "1K+", label: "Pelanggan" },
              { num: "100+", label: "Review" },
              { num: "4.8★", label: "Rating" },
              { num: "7 Hari", label: "Buka" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-2xl font-bold text-[#D4A373]">{s.num}</div>
                <div className="text-white/45 text-xs uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        <div className="hidden lg:block anim-hero-right">
          <div
            className="relative rounded-[32px] overflow-hidden border border-white/10"
            style={{ aspectRatio: "4/5", background: "linear-gradient(160deg,#1a3d1c,#2d5a1f,#1B5E20,#0d2e10)" }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse at 50% 30%,rgba(212,163,115,.28),transparent 60%)" }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-[120px] anim-float">☕</div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <span className="inline-block bg-[rgba(212,163,115,0.2)] border border-[rgba(212,163,115,0.4)] text-[#D4A373] text-xs px-3 py-1 rounded-full mb-2">
                ☕ Specialty Coffee
              </span>
              <div className="font-display text-white text-xl font-bold">Mene Ngopi</div>
            </div>

            {/* Float cards */}
            <div className="absolute top-5 right-[-28px] glass rounded-xl px-4 py-3 anim-float">
              <div className="text-white/50 text-[10px]">Buka Setiap Hari</div>
              <div className="text-[#D4A373] font-bold text-sm">10.30 – 23.00</div>
            </div>
            <div className="absolute bottom-24 left-[-32px] glass rounded-xl px-4 py-3 anim-float-slow">
              <div className="text-white/50 text-[10px]">Free WiFi</div>
              <div className="text-[#D4A373] font-bold text-sm">📶 Super Cepat</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 anim-bounce-scroll flex flex-col items-center gap-2 text-white/35 text-[10px] tracking-[3px] uppercase">
        <div className="w-px h-12 bg-gradient-to-b from-[#D4A373] to-transparent" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
