"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { NAV_LINKS, wa } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefer = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const d = stored === "dark" || (!stored && prefer);
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const close = () => setMobileOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-nav border-b border-[rgba(212,163,115,0.15)] py-3"
            : "py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1B5E20] to-[#388E3C] flex items-center justify-center text-xl shadow-lg group-hover:scale-105 transition-transform">
              ☕
            </div>
            <div>
              <div className="font-display text-white font-bold text-lg leading-tight">Mene Ngopi</div>
              <div className="text-[10px] text-[#D4A373] tracking-[2px] uppercase">Coffee & Cafe</div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/75 hover:text-[#D4A373] hover:bg-[rgba(212,163,115,0.08)] px-3.5 py-2 rounded-xl text-sm font-medium transition-all"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDark}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[rgba(212,163,115,0.15)] border border-white/10 flex items-center justify-center text-white transition-all"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href={wa("Halo Mene Ngopi! Saya ingin reservasi meja.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-[#D4A373] to-[#c8974a] text-[#111827] font-semibold text-sm px-5 py-2.5 rounded-xl hover:-translate-y-0.5 transition-all shadow-[0_4px_20px_rgba(212,163,115,0.4)] hover:shadow-[0_8px_30px_rgba(212,163,115,0.5)]"
            >
              Reservasi Sekarang
            </a>

            <button
              className="lg:hidden p-2 text-white"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[68px] left-0 right-0 z-40 glass-nav border-b border-[rgba(212,163,115,0.15)] px-6 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="text-white/80 hover:text-[#D4A373] hover:bg-[rgba(212,163,115,0.08)] border border-transparent hover:border-[rgba(212,163,115,0.2)] px-4 py-3.5 rounded-xl font-medium transition-all"
              >
                {l.label}
              </a>
            ))}
            <a
              href={wa("Halo Mene Ngopi! Saya ingin reservasi meja.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="bg-gradient-to-r from-[#D4A373] to-[#c8974a] text-[#111827] font-bold text-center py-4 rounded-xl mt-2"
            >
              ☕ Reservasi Sekarang
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
