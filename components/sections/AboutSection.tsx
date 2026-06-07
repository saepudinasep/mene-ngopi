"use client";
import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/data";

function Counter({ value, suffix, float }: { value: number; suffix: string; float?: boolean }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1800;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setCurrent(float ? Math.round(ease * value * 10) / 10 : Math.floor(ease * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, float]);

  return <span ref={ref}>{float ? current.toFixed(1) : current}{suffix}</span>;
}

function Reveal({ children, dir = "up" }: { children: React.ReactNode; dir?: "up" | "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const cls = dir === "left" ? "reveal-left" : dir === "right" ? "reveal-right" : "reveal";
  return <div ref={ref} className={cls}>{children}</div>;
}

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-[#F8F9FA] dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Visual */}
        <Reveal dir="left">
          <div className="relative hidden lg:block">
            <div
              className="rounded-[32px] aspect-[4/5] flex items-center justify-center text-[100px] relative overflow-hidden"
              style={{ background: "linear-gradient(135deg,#1B5E20,#388E3C)", boxShadow: "0 20px 60px rgba(27,94,32,.2)" }}
            >
              <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.18),transparent 55%)" }} />
              <span className="relative z-10 anim-float">☕</span>
            </div>
            {/* Badges */}
            <div className="absolute bottom-10 right-[-24px] bg-white dark:bg-[#1a2332] rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <span className="text-2xl">⭐</span>
              <div>
                <div className="font-bold text-gray-900 dark:text-white text-sm">4.8 Rating</div>
                <div className="text-gray-400 text-xs">Google Review</div>
              </div>
            </div>
            <div className="absolute top-10 left-[-24px] bg-white dark:bg-[#1a2332] rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <div className="font-bold text-gray-900 dark:text-white text-sm">Best Cafe</div>
                <div className="text-gray-400 text-xs">Cirebon 2025</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Content */}
        <Reveal dir="right">
          <div>
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              ☕ Cerita Kami
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
              Lebih dari Sekadar{" "}
              <span className="text-[#D4A373]">Secangkir Kopi</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              Mene Ngopi hadir sebagai tempat berkumpul yang nyaman untuk pecinta kopi, pekerja remote, mahasiswa, dan keluarga yang ingin menikmati suasana santai dengan sajian berkualitas. Kami percaya setiap cangkir kopi menyimpan cerita yang indah.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10">
              Berlokasi di Jl. Pangeran Walangsungsang, Cirebon, kami menyajikan specialty coffee dengan biji pilihan, menu makanan lezat, dan suasana yang membuat Anda betah berlama-lama.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="relative bg-white dark:bg-[#1a2332] border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-6 text-center hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(27,94,32,0.18)] transition-all overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1B5E20] to-[#D4A373]" />
                  <div className="font-display text-3xl font-black text-[#1B5E20] dark:text-[#D4A373]">
                    <Counter value={s.value} suffix={s.suffix} float={s.float} />
                  </div>
                  <div className="text-gray-500 text-sm mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
