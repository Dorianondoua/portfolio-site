import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Router link that accepts Framer Motion props (whileHover, whileTap…). */
export const MotionLink = motion.create(Link);

/**
 * One link for the whole site:
 * - "/projects", "/contact"… → client-side page navigation.
 * - "#about"… → a plain anchor on the home page (Lenis glides to it),
 *   or a navigation back to the home page at that section from any other page.
 */
export function SiteLink({
  href,
  className,
  style,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  children: ReactNode;
}) {
  const { pathname } = useLocation();

  if (href.startsWith("/")) {
    return (
      <Link
        to={href}
        className={className}
        style={style}
        onClick={onClick}
        activeProps={{ "aria-current": "page" }}
      >
        {children}
      </Link>
    );
  }

  const id = href.replace(/^#/, "");
  if (pathname === "/") {
    return (
      <a href={href} className={className} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to="/" hash={id} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}
