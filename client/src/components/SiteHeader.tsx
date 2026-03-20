import { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";

export const navLinks = [
  {
    label: "Treatment Options",
    href: "#",
    children: [
      { label: "Doro Care", href: "/treatment-options/doro-care" },
      { label: "Doro Compass", href: "/treatment-options/doro-compass" },
      { label: "Doro Connect", href: "/treatment-options/doro-connect" },
    ],
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/resources/blog" },
    ],
  },
  { label: "For Providers", href: "/for-providers" },
  {
    label: "About Doro Mind",
    href: "#",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Clinical Director", href: "/about/medical-director" },
      { label: "The Doro Team", href: "/about/team" },
      { label: "Careers", href: "/about/careers" },
    ],
  },
];

export default function SiteHeader() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md" style={{ background: "rgba(37,46,41,0.97)" }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 flex-shrink-0" data-testid="link-logo">
          <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
          <span className="text-white font-bold tracking-[0.2em] text-lg uppercase">Doro Mind</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setActiveDropdown(null)}>
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children ? setActiveDropdown(link.label) : setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className="flex items-center gap-1 px-3 py-2 text-xs font-semibold tracking-wide uppercase rounded transition-colors"
                style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}
              >
                {link.label}
                {link.children && <ChevronDown size={12} />}
              </a>

              {link.children && activeDropdown === link.label && (
                <div className="absolute top-full left-0 z-50 pt-2 min-w-[200px]">
                <div
                  className="rounded-xl shadow-xl overflow-hidden"
                  style={{ background: DARK2 }}
                >
                  {link.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      className="block px-5 py-3 text-xs font-semibold tracking-wide uppercase transition-colors"
                      style={{ color: "rgba(255,255,255,0.78)", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.color = "#fff";
                        (e.currentTarget as HTMLElement).style.background = MID;
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.78)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://app.doromind.com/start"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-opacity hover:opacity-90"
            style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
            data-testid="button-get-support-header"
          >
            GET STARTED
          </a>
          <a
            href="https://go.doromind.com/welcome-call"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase hover:opacity-90 transition-opacity"
            style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
            data-testid="button-book-call-header"
          >
            BOOK A CALL
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: "#fff" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="button-mobile-menu"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)", background: DARK2 }}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <button
                  className="w-full flex items-center justify-between py-2.5 text-xs font-semibold tracking-wide uppercase"
                  style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'Montserrat', sans-serif" }}
                  onClick={() => link.children
                    ? setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                    : window.location.href = link.href
                  }
                >
                  {link.label}
                  {link.children && <ChevronDown size={12} />}
                </button>

                {link.children && mobileExpanded === link.label && (
                  <div className="pl-4 flex flex-col gap-1 mb-1">
                    {link.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="py-2 text-xs font-semibold tracking-wide uppercase"
                        style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-3 mt-3 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              <a
                href="https://app.doromind.com/start"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 rounded-full text-xs font-bold tracking-wide uppercase"
                style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
              >
                GET STARTED
              </a>
              <a
                href="https://go.doromind.com/welcome-call"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 rounded-full text-xs font-bold tracking-wide uppercase border"
                style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
              >
                BOOK A CALL
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
    {/* Spacer so page content starts below the fixed header */}
    <div className="h-16" />
    </>
  );
}
