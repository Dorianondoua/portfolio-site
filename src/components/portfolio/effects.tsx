import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  siDocker, siFigma, siFirebase, siFramer, siGit, siJsonwebtokens, siMysql,
  siNextdotjs, siNodedotjs, siOpenjdk, siPostgresql, siPostman, siReact,
  siSpringboot, siSwagger, siTailwindcss, siTypescript, siVercel,
  type SimpleIcon,
} from "simple-icons";
import { LogoMark } from "@/components/branding/Logo";
import { useLang } from "@/lib/i18n";

/* Shared curves: a long expo-out for reveals, an in-out for wipes. */
export const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
export const IN_OUT = [0.76, 0, 0.24, 1] as const;

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ──────────────────────────────────────────────
   Intro signal — the preloader flips it when the
   curtain starts lifting, so the hero entrance
   plays in view instead of behind the overlay.
─────────────────────────────────────────────── */
let introDone = false;
const introListeners = new Set<() => void>();

function markIntroDone() {
  if (introDone) return;
  introDone = true;
  introListeners.forEach((f) => f());
}

export function useIntroReady() {
  const [ready, setReady] = useState(introDone);
  useEffect(() => {
    if (introDone) {
      setReady(true);
      return;
    }
    const f = () => setReady(true);
    introListeners.add(f);
    return () => {
      introListeners.delete(f);
    };
  }, []);
  return ready;
}

/* ──────────────────────────────────────────────
   Mask — one line of content that slides up from
   behind an invisible edge (overflow clip).
─────────────────────────────────────────────── */
export function Mask({
  children,
  delay = 0,
  play,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  delay?: number;
  /** Drive it by hand (hero) instead of by scrolling into view. */
  play?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const from = { y: "110%", rotate: 3 };
  const to = { y: "0%", rotate: 0 };
  const transition = { duration: 1.1, delay, ease: EXPO_OUT };
  return (
    <span className={`inline-block overflow-hidden pb-[0.12em] mb-[-0.12em] align-bottom ${className}`}>
      <motion.span
        className={`inline-block origin-bottom-left will-change-transform ${innerClassName}`}
        initial={from}
        {...(play === undefined ? { whileInView: to, viewport: VIEWPORT } : { animate: play ? to : from })}
        transition={transition}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ──────────────────────────────────────────────
   SplitWords — a heading whose words rise one
   after another. Screen readers get the full
   sentence through aria-label.
─────────────────────────────────────────────── */
export function SplitWords({
  text,
  as: Tag = "h2",
  className,
  style,
  delay = 0,
  stagger = 0.04,
  play,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  play?: boolean;
}) {
  const words = text.split(" ");
  return (
    <Tag className={className} style={style} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <Mask delay={delay + i * stagger} play={play}>
            {w}
          </Mask>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/* ──────────────────────────────────────────────
   LineReveal — a hairline drawn from left to right.
─────────────────────────────────────────────── */
export function LineReveal({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, delay, ease: IN_OUT }}
    />
  );
}

/* ──────────────────────────────────────────────
   ClipReveal — content wiped in from the bottom
   edge (used on project screenshots).
─────────────────────────────────────────────── */
export function ClipReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, delay, ease: IN_OUT }}
    >
      {children}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   usePointerDepth — normalised pointer position
   over an element (-0.5 → 0.5), smoothed. Pair
   with useDepth() to move layers at different
   depths for a subtle 3D feel.
─────────────────────────────────────────────── */
export function usePointerDepth(ref: RefObject<HTMLElement | null>) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    const leave = () => {
      px.set(0);
      py.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, reduce, px, py]);

  return { x: sx, y: sy };
}

export function useDepth(p: { x: MotionValue<number>; y: MotionValue<number> }, depth: number) {
  return {
    x: useTransform(p.x, (v) => v * depth),
    y: useTransform(p.y, (v) => v * depth),
  };
}

/* ──────────────────────────────────────────────
   CustomCursor — a small dot that follows the
   pointer and grows into a labelled disc over any
   element carrying data-cursor="Label".
   Mouse/trackpad only; off for reduced motion.
─────────────────────────────────────────────── */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const discX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const discY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(target?.dataset.cursor || null);
    };
    const hide = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-120 h-2.5 w-2.5 rounded-full bg-white mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !label ? 1 : 0, scale: label ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-120 grid h-20 w-20 place-items-center rounded-full font-mono text-[11px] font-medium tracking-[0.08em] text-[#080f1a] uppercase"
        style={{ x: discX, y: discY, translateX: "-50%", translateY: "-50%", background: "#4efdfd" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: label && visible ? 1 : 0, opacity: label && visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EXPO_OUT }}
      >
        {label}
      </motion.div>
    </>
  );
}

/* ──────────────────────────────────────────────
   Preloader — logo, name typed in, progress bar,
   then the curtain lifts. Once per browser session.
   A CSS fallback (.preloader) hides it even if JS
   never runs, so it can't trap the page.
─────────────────────────────────────────────── */
const NAME = "Dorian Ondoua";
const SESSION_KEY = "pl-seen";

export function Preloader() {
  const { t } = useLang();
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage blocked: just play it */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      markIntroDone();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const id = window.setTimeout(() => {
      setShow(false);
      markIntroDone();
    }, 1500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          role="status"
          aria-label={t.fx.loading}
          className="preloader fixed inset-0 z-200 flex items-center justify-center"
          style={{ background: "#080f1a" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: IN_OUT }}
        >
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.6, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: EXPO_OUT }}
            >
              <LogoMark size={44} />
            </motion.div>
            <p className="font-display text-2xl text-white md:text-3xl" aria-hidden>
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.035, ease: EXPO_OUT }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </p>
          </div>
          <motion.div
            aria-hidden
            className="absolute bottom-0 left-0 h-0.75 w-full origin-left"
            style={{ background: "#4efdfd" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   Marquee — an endless band of tech logos
   (Simple Icons, CC0). Pure CSS loop; pauses on hover.
─────────────────────────────────────────────── */
const TECH: { name: string; icon: SimpleIcon }[] = [
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "TypeScript", icon: siTypescript },
  { name: "Spring Boot", icon: siSpringboot },
  { name: "Java", icon: siOpenjdk },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Framer Motion", icon: siFramer },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Docker", icon: siDocker },
  { name: "MySQL", icon: siMysql },
  { name: "Firebase", icon: siFirebase },
  { name: "JWT", icon: siJsonwebtokens },
  { name: "Swagger", icon: siSwagger },
  { name: "Postman", icon: siPostman },
  { name: "Git", icon: siGit },
  { name: "Figma", icon: siFigma },
  { name: "Vercel", icon: siVercel },
];

/** Brand colour, except near-black marks which would vanish on the navy band. */
function logoColor(hex: string) {
  const n = parseInt(hex, 16);
  const luma = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return luma < 40 ? "#ffffff" : `#${hex}`;
}

export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20" aria-hidden={hidden || undefined}>
      {TECH.map(({ name, icon }) => (
        <li key={name} className="shrink-0" title={name}>
          <svg
            role="img"
            aria-label={name}
            viewBox="0 0 24 24"
            className="h-9 w-9 opacity-80 transition-opacity duration-200 hover:opacity-100 md:h-11 md:w-11"
            fill={logoColor(icon.hex)}
          >
            <path d={icon.path} />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className="marquee group relative overflow-hidden border-y py-8"
      style={{ background: "#080f1a", borderColor: "rgba(255,255,255,0.06)" }}
      translate="no"
    >
      <div className="marquee-track flex w-max group-hover:paused">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   WhatsAppFab — floating chat button, shown once
   the visitor has scrolled past the hero.
─────────────────────────────────────────────── */
export function WhatsAppFab() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setShow(window.scrollY > window.innerHeight * 0.6);
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="https://wa.me/+237698973350"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.fx.whatsapp}
          className="fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-lg md:right-8 md:bottom-8"
          style={{ background: "#25D366" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.35, ease: EXPO_OUT }}
        >
          <span className="soft-ping absolute inset-0 rounded-full" style={{ background: "#25D366" }} aria-hidden />
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" className="relative" aria-hidden>
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.66 5.74.66 12.01c0 2 .52 3.96 1.52 5.69L.57 23.6l6.03-1.58a11.36 11.36 0 0 0 5.43 1.38h.01c6.27 0 11.38-5.1 11.38-11.37 0-3.04-1.18-5.89-3.32-8.04z" />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
