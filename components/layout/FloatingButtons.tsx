"use client";
import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle, MapPin } from "lucide-react";
import { BUSINESS, wa } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const fabBase =
    "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:-translate-y-1 hover:scale-110";

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex--col flex-col gap-3">
      {/* WhatsApp */}
      <a
        href={wa("Halo Mene Ngopi!")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={`${fabBase} bg-[#25D366] anim-pulse-wa`}
      >
        <MessageCircle size={24} className="text-white" />
      </a>

      {/* Maps */}
      <a
        href={BUSINESS.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Google Maps"
        className={`${fabBase} bg-gradient-to-br from-[#1B5E20] to-[#388E3C]`}
      >
        <MapPin size={22} className="text-white" />
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={scrollTop}
            aria-label="Back to top"
            className={`${fabBase} bg-[rgba(17,24,39,0.9)] backdrop-blur border border-white/10 text-white`}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
