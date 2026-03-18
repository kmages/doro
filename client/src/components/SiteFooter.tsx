import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { navLinks } from "@/components/SiteHeader";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const ORANGE = "#F09343";

const extraLinks = [
  { label: "Waitlist", href: "/waitlist" },
  { label: "Member Portal Guide", href: "/member-portal-guide" },
];

export default function SiteFooter() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  return (
    <footer style={{ background: `linear-gradient(180deg, ${DARK2} 0%, ${DARK} 40%)` }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Col 1 — Brand + address */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
              <span className="text-white font-bold tracking-[0.2em] text-lg uppercase">Doro Mind</span>
            </div>
            <p className="text-white/80 text-sm font-semibold leading-snug mb-4">
              Take the First Step Towards<br />Hope and Stability
            </p>
            <div className="flex items-start gap-2 mb-2">
              <MapPin size={14} color="rgba(255,255,255,0.5)" className="mt-0.5 flex-shrink-0" />
              <p className="text-white/55 text-xs">418 Broadway, #5249<br />Albany, NY 12207</p>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} color="rgba(255,255,255,0.5)" />
              <p className="text-white/55 text-xs">Phone (888) 535-3676</p>
            </div>
          </div>

          {/* Col 2 — Links */}
          <div>
            <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-5">Links</p>
            <div className="flex flex-col gap-3">
              {navLinks.map(link => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-white transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </a>
                  {link.children && (
                    <div className="mt-1 ml-3 flex flex-col gap-1">
                      {link.children.map(child => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="text-white/40 text-xs hover:text-white/70 transition-colors"
                          data-testid={`link-footer-${child.label.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="border-t border-white/10 mt-1 pt-3 flex flex-col gap-2">
                {extraLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-white/50 text-xs hover:text-white/80 transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3 — Contact form */}
          <div>
            <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-5">Contact Us</p>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/40 block mb-1">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                    data-testid="input-footer-name"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                    data-testid="input-footer-email"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 block mb-1">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                  data-testid="input-footer-phone"
                />
              </div>
              <div>
                <label className="text-xs text-white/40 block mb-1">Message *</label>
                <input
                  type="text"
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                  data-testid="input-footer-message"
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.mailing}
                  onChange={e => setForm({ ...form, mailing: e.target.checked })}
                  className="w-4 h-4"
                  style={{ accentColor: ORANGE }}
                  data-testid="checkbox-footer-mailing"
                />
                <span className="text-sm text-white/60">Join our mailing list</span>
              </label>
              <button
                className="px-6 py-2 rounded text-white text-sm font-semibold w-fit transition-opacity hover:opacity-90"
                style={{ background: ORANGE }}
                data-testid="button-footer-send"
              >
                SEND
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/35 text-xs">2026 All Rights Reserved</p>
          <div className="flex gap-4">
            <a href="/privacy-policy" className="text-white/35 text-xs hover:text-white/60 transition-colors" data-testid="link-privacy">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="/terms-of-service" className="text-white/35 text-xs hover:text-white/60 transition-colors" data-testid="link-terms">Terms and Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
