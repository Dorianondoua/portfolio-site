import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import Logo from "@/components/branding/Logo";
import { SiteLink } from "@/components/portfolio/SiteLink";
import { Mask } from "@/components/portfolio/effects";
import { getLenis } from "@/hooks/use-lenis";
import { useLang } from "@/lib/i18n";

function backToTop() {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

const socials = [
  { icon: <Github className="h-4 w-4" />,        href: "https://github.com/DorianOndoua" },
  { icon: <Linkedin className="h-4 w-4" />,       href: "https://www.linkedin.com/in/dorian-ondoua-692b483a5" },
  { icon: <Mail className="h-4 w-4" />,           href: "mailto:ondouadorian188@gmail.com" },
  { icon: <MessageCircle className="h-4 w-4" />,  href: "https://wa.me/+237698973350" },
];

export function PortfolioFooter() {
  const { t } = useLang();
  const links = [
    { label: t.nav.links.about,    href: "#about" },
    { label: t.nav.links.stack,    href: "#stack" },
    { label: t.nav.links.services, href: "#services" },
    { label: t.nav.links.projects, href: "/projects" },
    { label: t.nav.links.contact,  href: "/contact" },
  ];

  return (
    <footer style={{ background: "#080f1a" }}>
      {/* Dashed top border */}
      <div style={{ borderTop: "1px dashed rgba(78,253,253,0.2)" }} />

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">

          {/* Logo */}
          <Link to="/">
            <Logo size={18} />
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((l) => (
              <SiteLink
                key={l.label}
                href={l.href}
                className="text-sm transition-colors hover:text-[#4efdfd]"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                {l.label}
              </SiteLink>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-all hover:border-[#4efdfd]/40 hover:text-[#4efdfd]"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Big wordmark */}
        <div className="mt-16 flex items-end justify-between gap-6">
          <p
            className="font-display leading-[0.85] whitespace-nowrap text-white select-none"
            style={{ fontSize: "clamp(30px, 7.5vw, 128px)", letterSpacing: "-0.04em" }}
            aria-hidden
          >
            <Mask>SHADOWSOD</Mask>{" "}
            <Mask delay={0.08} innerClassName="text-gradient">DEV</Mask>
          </p>
          <button
            type="button"
            onClick={backToTop}
            aria-label={t.footer.backToTop}
            className="mb-2 hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border text-white/70 transition-colors duration-200 hover:border-[#4efdfd] hover:text-[#4efdfd] md:flex"
            style={{ borderColor: "rgba(255,255,255,0.15)" }}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom */}
        <div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-center text-xs md:flex-row"
          style={{ borderColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)" }}
        >
          <span>© {new Date().getFullYear()} Dorian Ondoua. {t.footer.rights}</span>
          <span>{t.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
