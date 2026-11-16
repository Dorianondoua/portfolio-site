import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import Logo from "@/components/branding/Logo";
import { SiteLink } from "@/components/portfolio/SiteLink";
import { useLang, LanguageToggle } from "@/lib/i18n";

interface NavLinkDef { label: string; href: string }

function NavLink({ link, className, onClick }: {
  link: NavLinkDef;
  className: string;
  onClick?: () => void;
}) {
  return (
    <SiteLink href={link.href} className={className} onClick={onClick}>
      {link.label}
    </SiteLink>
  );
}

export function PortfolioNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLang();

  // Home sections are anchors; Projects and Contact are their own pages.
  const navLinks: NavLinkDef[] = [
    { label: t.nav.links.about,    href: "#about" },
    { label: t.nav.links.stack,    href: "#stack" },
    { label: t.nav.links.workflow, href: "#workflow" },
    { label: t.nav.links.services, href: "#services" },
    { label: t.nav.links.projects, href: "/projects" },
    { label: t.nav.links.contact,  href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        // Same-shaped values on both sides so the browser can interpolate them.
        background: scrolled ? "rgba(8,15,26,0.95)" : "rgba(8,15,26,0)",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        borderBottom: `1px solid ${scrolled ? "rgba(78,253,253,0.08)" : "rgba(78,253,253,0)"}`,
        transition:
          "background-color 0.4s cubic-bezier(0.22,1,0.36,1), backdrop-filter 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.4s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">

        {/* Logo */}
        <Link to="/">
          <Logo size={18} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              link={link}
              className="text-sm transition-colors duration-200 hover:text-[#4efdfd] aria-[current=page]:text-[#4efdfd]"
            />
          ))}
        </nav>

        {/* Right side — language toggle + CTA (desktop) / burger (mobile) */}
        <div className="flex items-center gap-3">
          <LanguageToggle />

          {/* CTA */}
          <Link
            to="/contact"
            className="hidden rounded-lg border px-5 py-2 text-sm font-semibold transition-all duration-200 hover:bg-[#4efdfd] hover:text-[#080f1a] md:inline-flex"
            style={{ borderColor: "rgba(78,253,253,0.5)", color: "#4efdfd" }}
          >
            {t.nav.cta}
          </Link>

          {/* Mobile burger */}
          <button
            className="md:hidden"
            style={{ color: "#4efdfd" }}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 px-6 pb-6 md:hidden"
          style={{ background: "rgba(8,15,26,0.98)" }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              link={link}
              className="text-sm font-medium text-white hover:text-[#4efdfd] aria-[current=page]:text-[#4efdfd]"
              onClick={() => setMenuOpen(false)}
            />
          ))}
          <Link
            to="/contact"
            className="mt-2 rounded-lg border px-5 py-2 text-center text-sm font-semibold"
            style={{ borderColor: "rgba(78,253,253,0.5)", color: "#4efdfd" }}
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.cta}
          </Link>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.header>
  );
}
