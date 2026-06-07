"use client";
import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/data";
import { AnimatePresence, motion } from "framer-motion";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function GallerySection() {
  const [lb, setLb] = useState<null | typeof GALLERY_ITEMS[0]>(null);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setLb(null); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  return (
    <section id="gallery" className="py-24 px-6 bg-[#F8F9FA] dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              📸 Gallery
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Suasana <span className="text-[#D4A373]">Mene Ngopi</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Intip keindahan dan kenyamanan cafe kami melalui galeri foto pilihan.
            </p>
          </div>
        </Reveal>

        {/* Masonry */}
        <div className="masonry">
          {GALLERY_ITEMS.map((g, i) => (
            <div key={g.id} className="masonry-item">
              <Reveal delay={i * 50}>
                <div
                  className="relative rounded-2xl overflow-hidden cursor-pointer group hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-400"
                  style={{ height: g.h, background: g.bg }}
                  onClick={() => setLb(g)}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-5xl">
                    <span className="group-hover:scale-110 transition-transform duration-500">{g.emoji}</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                    <span className="text-white font-semibold text-sm">{g.label}</span>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center cursor-pointer"
            onClick={() => setLb(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white border border-white/10 hover:bg-white/20 transition-all"
              onClick={() => setLb(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-[120px] mb-4">{lb.emoji}</div>
              <p className="text-white font-display text-2xl">{lb.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
