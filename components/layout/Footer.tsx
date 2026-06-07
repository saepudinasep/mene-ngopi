import { BUSINESS, NAV_LINKS, wa } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#111827] pt-16 pb-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B5E20] to-[#388E3C] flex items-center justify-center text-lg">☕</div>
              <span className="font-display text-white font-bold text-xl">Mene Ngopi</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Tempat ngopi favorit di Cirebon. Nikmati kopi pilihan dengan suasana nyaman dan pengalaman yang berkesan bersama orang-orang terkasih.
            </p>
            <div className="flex gap-2">
              {[
                { href: wa("Halo Mene Ngopi!"), icon: "💬", label: "WhatsApp" },
                { href: "https://instagram.com/menengopi", icon: "📸", label: "Instagram" },
                { href: "https://facebook.com/menengopi", icon: "👍", label: "Facebook" },
                { href: BUSINESS.mapsUrl, icon: "🗺️", label: "Maps" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-sm hover:bg-[#1B5E20] hover:border-[#1B5E20] transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white font-semibold mb-4 text-sm tracking-wide">Quick Links</div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/40 hover:text-[#D4A373] text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <div className="text-white font-semibold mb-4 text-sm tracking-wide">Informasi</div>
            <ul className="space-y-2.5">
              {["Lokasi", "Kontak", "Reservasi"].map((i) => (
                <li key={i}>
                  <a href={i === "Reservasi" ? wa("Halo Mene Ngopi! Saya ingin reservasi.") : `#${i.toLowerCase()}`} className="text-white/40 hover:text-[#D4A373] text-sm transition-colors">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <div className="text-white font-semibold mb-4 text-sm tracking-wide">Jam Buka</div>
            <ul className="space-y-2.5">
              {["Senin – Minggu", "10.30 – 23.00 WIB", "📍 Ciledug, Cirebon"].map((t) => (
                <li key={t} className="text-white/40 text-sm">{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">© 2026 <span className="text-[#D4A373]">Mene Ngopi</span>. All Rights Reserved.</p>
          <p className="text-white/30 text-xs">Dibuat oleh Asep Saepudin Founder Of Warung Coding.</p>
        </div>
      </div>
    </footer>
  );
}
