"use client";
import { useEffect, useRef } from "react";
import { MapPin, Phone, Clock, Coffee } from "lucide-react";
import { BUSINESS, wa } from "@/lib/data";

function Reveal({ children, dir = "up" }: { children: React.ReactNode; dir?: "up" | "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  const cls = dir === "left" ? "reveal-left" : dir === "right" ? "reveal-right" : "reveal";
  return <div ref={ref} className={cls}>{children}</div>;
}

const infoItems = [
  { icon: MapPin, label: "Alamat Lengkap", value: BUSINESS.address, color: "text-red-400" },
  { icon: Phone, label: "WhatsApp", value: BUSINESS.waDisplay, color: "text-green-400" },
  { icon: Clock, label: "Jam Operasional", value: `Setiap Hari • ${BUSINESS.hours}`, color: "text-blue-400" },
  { icon: Coffee, label: "Kategori", value: "Coffee Shop & Cafe", color: "text-[#D4A373]" },
];

export default function LokasiSection() {
  return (
    <section id="lokasi" className="py-24 px-6 bg-[#F8F9FA] dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.2)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-4 py-1.5 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
              📍 Lokasi
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Kunjungi <span className="text-[#D4A373]">Mene Ngopi</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <Reveal dir="left">
            <div className="rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(27,94,32,0.15)]" style={{ aspectRatio: "4/3" }}>
              <iframe
                src={BUSINESS.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Mene Ngopi"
              />
            </div>
          </Reveal>

          {/* Info card */}
          <Reveal dir="right">
            <div className="bg-white dark:bg-[#1a2332] rounded-[28px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.07)] border border-black/[0.05] dark:border-white/[0.06]">
              <div className="inline-flex items-center gap-2 bg-[rgba(27,94,32,0.08)] dark:bg-[rgba(212,163,115,0.08)] border border-[rgba(27,94,32,0.15)] dark:border-[rgba(212,163,115,0.2)] rounded-full px-3 py-1 text-[#1B5E20] dark:text-[#D4A373] text-xs font-semibold tracking-widest uppercase mb-4">
                📍 Info Lokasi
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Detail <span className="text-[#D4A373]">Lokasi</span>
              </h3>

              <div className="space-y-0 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                {infoItems.map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="flex gap-4 py-4 items-start">
                    <div className="w-11 h-11 rounded-xl bg-[#F8F9FA] dark:bg-[#111827] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className={color} />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{label}</div>
                      <div className="text-gray-800 dark:text-gray-200 font-medium text-sm leading-relaxed">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 mt-6">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#1B5E20] to-[#388E3C] text-white font-semibold py-3.5 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(27,94,32,0.4)] transition-all"
                >
                  🗺️ Buka Google Maps
                </a>
                <a
                  href={wa("Halo Mene Ngopi! Saya ingin menghubungi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3.5 rounded-xl hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all"
                >
                  💬 WhatsApp Kami
                </a>
                <a
                  href={BUSINESS.routeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-300 font-semibold py-3.5 rounded-xl hover:bg-[#1B5E20] hover:text-white hover:border-[#1B5E20] transition-all"
                >
                  🧭 Rute Lokasi
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
