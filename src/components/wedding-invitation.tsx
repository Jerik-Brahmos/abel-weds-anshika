import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Church,
  Diamond,
  Flower2,
  Heart,
  MapPin,
  Quote,
  Wine,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-reveal container matching the reference site's smooth vertical entrance.
 */
export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`reveal-block ${visible ? "is-visible" : ""} ${className}`}
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Golden laurel wreath A | A wedding crest with 22.12.2026 date.
 */
export function MonogramCrest({ className = "h-28 w-28 sm:h-32 sm:w-32" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <img
        alt="Abel and Anshika A | A wedding crest — 22.12.2026"
        className="pointer-events-none h-full w-full object-contain drop-shadow-[0_1px_2px_rgba(249,246,238,0.7)]"
        src="/images/monogram.png"
      />
    </div>
  );
}

/**
 * Ornamental gold hairlines with genuine Lucide heart, sparkles, diamond, or quote icons.
 */
export function GoldOrnamentDivider({
  variant = "heart",
  className = "",
}: {
  variant?: "heart" | "fleuron" | "diamond" | "arrows" | "quote";
  className?: string;
}) {
  if (variant === "arrows") {
    return (
      <div
        aria-hidden="true"
        className={`mx-auto flex w-full max-w-[140px] items-center justify-center gap-2.5 text-[var(--gold)] select-none ${className}`}
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]/70" />
        <Diamond className="h-2.5 w-2.5" strokeWidth={1.6} />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]/70" />
      </div>
    );
  }

  const iconMap = {
    heart: <Heart className="h-3 w-3 text-[var(--gold)]" strokeWidth={1.6} />,
    fleuron: <Flower2 className="h-3.5 w-3.5 text-[var(--gold)]" strokeWidth={1.5} />,
    diamond: <Diamond className="h-2.5 w-2.5 text-[var(--gold)]" strokeWidth={1.6} />,
    quote: <Quote className="h-3.5 w-3.5 text-[var(--gold)]" strokeWidth={1.5} />,
  } as const;

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-[220px] items-center justify-center gap-3 select-none ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]/75" />
      <span className="inline-flex items-center justify-center">{iconMap[variant]}</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]/75" />
    </div>
  );
}

/**
 * Full-screen Tap-to-Open Intro Overlay using the user's #672D46 background color and upright dove cross.
 */
export function EnvelopeIntroOverlay({
  onOpen,
  onStartOpening,
}: {
  onOpen: () => void;
  onStartOpening?: () => void;
}) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = useCallback(() => {
    if (opening) return;
    setOpening(true);
    onStartOpening?.();
    window.setTimeout(() => {
      onOpen();
    }, 850);
  }, [opening, onOpen, onStartOpening]);

  return (
    <div
      aria-label="Tap to open Abel and Anshika's wedding invitation"
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#2D0816] transition-opacity duration-1000 ease-in-out select-none ${
        opening ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      onClick={triggerOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,245,247,0.03)_0%,rgba(16,3,8,0.45)_100%)]"
      />

      {/* Centered Gold Wreath Monogram (without date) */}
      <div
        className={`pointer-events-none relative z-10 flex flex-col items-center gap-6 px-6 text-center transition-all duration-700 ${
          opening ? "scale-105 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="relative flex items-center justify-center">
          <img
            alt="Abel and Anshika wedding crest"
            className="pointer-events-none h-36 w-auto object-contain drop-shadow-[0_4px_14px_rgba(20,4,10,0.4)] sm:h-44"
            src="/images/Monogram1.png"
          />
          <span
            aria-hidden="true"
            className="font-serif pointer-events-none absolute -translate-y-1.5 text-[1.45rem] tracking-[0.08em] text-[#FAF6F0] drop-shadow-[0_2px_6px_rgba(20,4,10,0.45)] sm:-translate-y-2 sm:text-[1.8rem]"
          >
            A<span className="mx-1 font-light opacity-85">|</span>A
          </span>
        </div>

        <p className="flex flex-nowrap items-baseline justify-center gap-x-3.5 whitespace-nowrap text-[1.35rem] leading-[1.4] text-[#FAF6F0] drop-shadow-[0_2px_8px_rgba(20,6,10,0.45)] sm:gap-x-5 sm:text-[2.25rem]">
          <span className="font-couple-italic">Abel</span>
          <span className="font-couple-italic text-[1.05rem] text-[#E4C998] sm:text-[1.75rem]">
            with
          </span>
          <span className="font-couple-italic">Anshika</span>
        </p>

        <span className="font-caps mt-2 animate-pulse rounded-full border border-white/35 bg-white/15 px-7 py-3 text-xs tracking-[0.3em] text-white shadow-lg backdrop-blur-md">
          TAP TO OPEN
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Scratch-to-Reveal Save the Date card (exact 5:2 aspect ratio).
 */
export function ScratchRevealCard({
  revealed,
  onReveal,
}: {
  revealed: boolean;
  onReveal: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef(0);
  const particlesRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      decay: number;
      color: string;
    }>
  >([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 420;
    const height = 168;
    canvas.width = width;
    canvas.height = height;

    // Burgundy & champagne gold metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#5c1628");
    grad.addColorStop(0.45, "#741f36");
    grad.addColorStop(0.75, "#4c1222");
    grad.addColorStop(1, "#661a2f");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle gold shimmer speckles
    for (let i = 0; i < 160; i += 1) {
      const x = (Math.sin(i * 19.3) * 0.5 + 0.5) * width;
      const y = (Math.cos(i * 7.7) * 0.5 + 0.5) * height;
      const r = (i % 3) * 0.6 + 0.5;
      ctx.fillStyle = i % 2 === 0 ? "rgba(192, 160, 98, 0.34)" : "rgba(255, 244, 214, 0.22)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner gold foil border
    ctx.strokeStyle = "rgba(192, 160, 98, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Prompt typography on the scratch layer
    ctx.textAlign = "center";
    ctx.fillStyle = "#ebd6a7";
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 - 4);

    ctx.fillStyle = "rgba(253, 251, 247, 0.84)";
    ctx.font = 'italic 16px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("our special day", width / 2, height / 2 + 22);
  }, [revealed]);

  const spawnParticles = useCallback((x: number, y: number, count: number, burst = false) => {
    const colors = ["#5c1628", "#741f36", "#c0a062", "#ebd6a7"];
    for (let i = 0; i < count; i += 1) {
      const angle = burst ? Math.random() * Math.PI * 2 : Math.PI * 0.25 + Math.random() * Math.PI * 0.5;
      const speed = burst ? 0.8 + Math.random() * 2.2 : 0.4 + Math.random() * 1.4;
      particlesRef.current.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * speed * (burst ? 1 : 0.7),
        vy: burst ? Math.sin(angle) * speed - 0.6 : Math.abs(Math.sin(angle)) * speed + 0.3,
        size: 1.2 + Math.random() * 2.2,
        alpha: 0.75 + Math.random() * 0.25,
        decay: burst ? 0.018 + Math.random() * 0.014 : 0.028 + Math.random() * 0.02,
        color: colors[i % colors.length],
      });
    }

    if (rafRef.current !== null) return;

    const tick = () => {
      const pCanvas = particleCanvasRef.current;
      if (!pCanvas) {
        rafRef.current = null;
        return;
      }
      const pCtx = pCanvas.getContext("2d");
      if (!pCtx) {
        rafRef.current = null;
        return;
      }

      if (pCanvas.width !== 420 || pCanvas.height !== 168) {
        pCanvas.width = 420;
        pCanvas.height = 168;
      }

      pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      const next: typeof particlesRef.current = [];

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.alpha -= p.decay;
        if (p.alpha > 0.02) {
          pCtx.globalAlpha = p.alpha;
          pCtx.fillStyle = p.color;
          pCtx.beginPath();
          pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          pCtx.fill();
          next.push(p);
        }
      }

      pCtx.globalAlpha = 1;
      particlesRef.current = next;

      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (revealed) {
      spawnParticles(210, 84, 22, true);
    }
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [revealed, spawnParticles]);

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const prev = lastPointRef.current ?? { x, y };
    const dx = x - prev.x;
    const dy = y - prev.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist / 6));

    ctx.globalCompositeOperation = "destination-out";

    for (let s = 0; s <= steps; s += 1) {
      const t = s / steps;
      const ix = prev.x + dx * t;
      const iy = prev.y + dy * t;

      // Irregular overlapping dabs for natural, non-circular scratch edges
      for (let k = 0; k < 3; k += 1) {
        const jx = ix + (Math.random() - 0.5) * 12;
        const jy = iy + (Math.random() - 0.5) * 12;
        const r = 18 + Math.random() * 10;
        ctx.globalAlpha = 0.75 + Math.random() * 0.25;
        ctx.beginPath();
        ctx.arc(jx, jy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle frayed edge nicks
      if (Math.random() > 0.35) {
        const nx = ix + (Math.random() - 0.5) * 38;
        const ny = iy + (Math.random() - 0.5) * 38;
        ctx.globalAlpha = 0.35 + Math.random() * 0.4;
        ctx.beginPath();
        ctx.arc(nx, ny, 2 + Math.random() * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    lastPointRef.current = { x, y };

    if (strokesRef.current % 2 === 0) {
      spawnParticles(x, y, 2, false);
    }

    strokesRef.current += 1;
    if (strokesRef.current % 6 === 0) {
      try {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0;
        const step = 16;
        for (let i = 3; i < pixels.length; i += 4 * step) {
          if (pixels[i] < 128) transparent += 1;
        }
        const totalSampled = pixels.length / (4 * step);
        if (transparent / totalSampled >= 0.38) {
          onReveal();
        }
      } catch {
        if (strokesRef.current > 36) onReveal();
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-[360px] sm:max-w-[420px]">
      <div className="relative mx-auto aspect-[5/2] w-full overflow-hidden rounded-xl border border-[var(--gold)]/45 bg-[var(--card-cream)] shadow-md">
        {/* Revealed Content Underneath */}
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#ffffff_0%,#f7f1e3_100%)] px-4 text-center transition-all duration-700 ease-out ${
            revealed ? "scale-100 opacity-100" : "scale-[0.97] opacity-85"
          }`}
        >
          <p className="font-caps text-[0.62rem] font-semibold tracking-[0.28em] text-[var(--antique-gold)] sm:text-xs">
            SAVE THE DATE
          </p>
          <p className="font-display mt-1 text-2xl leading-tight font-medium tracking-wide text-[var(--foreground)] sm:text-3xl">
            <span className="text-[1.85rem] font-semibold sm:text-[2.3rem]">22</span>nd December{" "}
            <span className="text-[1.85rem] font-semibold sm:text-[2.3rem]">2026</span>
          </p>
          <p className="font-caps mt-1 text-[0.62rem] tracking-[0.26em] text-[var(--primary)] sm:text-xs">
            AT CHRIST METHODIST CHURCH, BAREILLY
          </p>
        </div>

        {/* Foil Scratch Layer */}
        <canvas
          aria-label="Scratch card surface to reveal wedding date"
          className={`absolute inset-0 h-full w-full cursor-grab touch-none transition-opacity duration-700 active:cursor-grabbing ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            lastPointRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
          }}
          ref={canvasRef}
        />

        {/* Subtle Foil Particle Overlay */}
        <canvas
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          ref={particleCanvasRef}
        />
      </div>

      {!revealed && (
        <button
          className="font-caps mt-2 inline-block cursor-pointer text-[0.6rem] tracking-[0.22em] text-[var(--antique-gold)] underline decoration-[var(--gold)]/50 underline-offset-4 transition-colors hover:text-[var(--primary)]"
          onClick={onReveal}
          type="button"
        >
          Or tap here to reveal
        </button>
      )}
    </div>
  );
}

type CountdownParts = {
  status: "upcoming" | "today" | "past";
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const WEDDING_TARGET_MS = Date.parse("2026-12-22T16:00:00+05:30");

function getIstCalendarDay(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getCountdownParts(nowMs: number): CountdownParts {
  const istToday = getIstCalendarDay();
  if (istToday === "2026-12-22" && nowMs <= WEDDING_TARGET_MS + 8 * 3_600_000) {
    return { status: "today", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diffMs = WEDDING_TARGET_MS - nowMs;
  if (diffMs <= 0) {
    return { status: "past", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { status: "upcoming", days, hours, minutes, seconds };
}

/**
 * 4-column glassmorphic countdown grid (DAYS / HRS / MINS / SECS), expanding smoothly when revealed.
 */
export function ExpandableCountdown({ revealed }: { revealed: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdownParts(Date.now()));

  useEffect(() => {
    setMounted(true);
    setCountdown(getCountdownParts(Date.now()));
    const intervalId = window.setInterval(() => {
      setCountdown(getCountdownParts(Date.now()));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const units = mounted
    ? [
        { value: String(countdown.days), label: "DAYS" },
        { value: String(countdown.hours).padStart(2, "0"), label: "HRS" },
        { value: String(countdown.minutes).padStart(2, "0"), label: "MINS" },
        { value: String(countdown.seconds).padStart(2, "0"), label: "SECS" },
      ]
    : [
        { value: String(countdown.days), label: "DAYS" },
        { value: "--", label: "HRS" },
        { value: "--", label: "MINS" },
        { value: "--", label: "SECS" },
      ];

  return (
    <div
      aria-hidden={!revealed}
      className={`mx-auto w-full max-w-xl transform transition-all duration-1000 ${
        revealed
          ? "mt-5 max-h-72 translate-y-0 opacity-100"
          : "pointer-events-none mt-0 max-h-0 -translate-y-2 overflow-hidden opacity-0"
      }`}
    >
      <p className="font-caps mb-3 text-[0.65rem] font-medium tracking-[0.25em] text-[var(--antique-gold)] sm:text-xs md:text-sm">
        THE COUNTDOWN BEGINS
      </p>

      {countdown.status === "today" ? (
        <p className="font-serif py-3 text-lg italic text-[var(--primary)]">
          Today, by God&apos;s grace, we begin our forever
        </p>
      ) : countdown.status === "past" ? (
        <p className="font-serif py-3 text-lg italic text-[var(--foreground)]">
          With grateful hearts for the day we shared
        </p>
      ) : (
        <div
          aria-label="Countdown to the wedding ceremony"
          className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4"
        >
          {units.map((unit) => (
            <div
              className="flex w-full flex-col items-center justify-center rounded-xl border border-[var(--gold)]/35 bg-white/35 px-1 py-3 shadow-sm backdrop-blur-md md:rounded-2xl md:px-5 md:py-5"
              key={unit.label}
            >
              <span className="font-display text-2xl leading-none font-semibold text-[var(--foreground)] tabular-nums sm:text-3xl md:text-5xl">
                {unit.value}
              </span>
              <span className="font-caps mt-2 text-[0.5rem] tracking-widest text-[var(--antique-gold)] sm:text-[0.58rem] md:text-[0.68rem]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="font-serif mt-3 inline-flex items-center gap-2 text-xs italic text-[var(--antique-gold)] sm:text-sm">
        <Heart aria-hidden="true" className="h-3 w-3 text-[var(--gold)]" strokeWidth={1.6} />
        <span>Until our forever begins</span>
        <Heart aria-hidden="true" className="h-3 w-3 text-[var(--gold)]" strokeWidth={1.6} />
      </p>
    </div>
  );
}

const STORY_SLIDES = [
  {
    src: "/images/story-1.jpg",
    alt: "Watercolor portrait of Abel and Anshika walking hand in hand along a rose-lined stone garden path",
    caption: "Walking together in grace, guided by faith",
    cropClass: "scale-100",
  },
  {
    src: "/images/story-2.jpg",
    alt: "Watercolor still life of wedding rings resting on silk ribbon over an open Bible framed by burgundy and blush roses",
    caption: "Two hearts bound by prayer & promise",
    cropClass: "scale-[1.12]",
  },
  {
    src: "/images/story-3.jpg",
    alt: "Watercolor illustration of a couple holding hands under a fairy-lit pergola with burgundy and blush roses",
    caption: "From this moment to a lifetime of love",
    cropClass: "scale-[1.09]",
  },
] as const;

/**
 * Interactive tilted Polaroid photo carousel with masking tape, postmark stamp, and deckled quote card.
 */
export function PolaroidStoryCarousel() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = () => setIndex((i) => (i - 1 + STORY_SLIDES.length) % STORY_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % STORY_SLIDES.length);

  const slide = STORY_SLIDES[index];

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center">
      <div className="relative flex w-full items-center justify-center py-4">
        {/* Vintage Postmark Stamp tucked behind top-right corner */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-4 z-0 h-24 w-28 rotate-12 opacity-30 sm:right-6"
          fill="none"
          viewBox="0 0 130 110"
        >
          <circle
            cx="54"
            cy="54"
            r="34"
            stroke="var(--primary)"
            strokeDasharray="3 2"
            strokeWidth="1.2"
          />
          <circle cx="54" cy="54" r="24" stroke="var(--primary)" strokeWidth="0.9" />
          <text
            fill="var(--primary)"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="7"
            fontWeight="500"
            letterSpacing="2"
            textAnchor="middle"
            x="54"
            y="43"
          >
            FOREVER
          </text>
          <text
            fill="var(--primary)"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="12"
            fontStyle="italic"
            fontWeight="500"
            textAnchor="middle"
            x="54"
            y="59"
          >
            A &amp; A
          </text>
          <text
            fill="var(--primary)"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="6.5"
            fontWeight="500"
            letterSpacing="2"
            textAnchor="middle"
            x="54"
            y="71"
          >
            DEC 2026
          </text>
          <path
            d="M84 40c10-4 18 4 28 0M84 52c10-4 18 4 28 0M84 64c10-4 18 4 28 0"
            stroke="var(--primary)"
            strokeWidth="1"
          />
        </svg>

        {/* Left Circular Arrow */}
        <button
          aria-label="Previous photo"
          className="z-20 mr-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/40 bg-white/90 text-[var(--primary)] shadow-md transition-transform hover:scale-105 sm:mr-4 sm:h-10 sm:w-10"
          onClick={prev}
          type="button"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        </button>

        {/* Tilted Polaroid Card */}
        <div
          className="relative z-10 w-[250px] -rotate-[1.5deg] bg-white p-3 pb-8 shadow-[0_20px_42px_-12px_rgba(61,15,28,0.28)] transition-transform duration-500 hover:rotate-0 sm:w-[290px] sm:p-3.5 sm:pb-10"
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 40) prev();
            else if (delta < -40) next();
            touchStartX.current = null;
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
        >
          {/* Semi-transparent Masking Tape Strip */}
          <div
            aria-hidden="true"
            className="absolute -top-3.5 left-1/2 z-20 h-6 w-20 -translate-x-1/2 rotate-[1.5deg] bg-[#e9dec6]/75 shadow-xs backdrop-blur-[1px]"
          />

          <div className="aspect-square w-full overflow-hidden bg-[var(--paper)]">
            <img
              alt={slide.alt}
              className={`h-full w-full object-cover transition-opacity duration-500 ${slide.cropClass}`}
              src={slide.src}
            />
          </div>

          <p className="font-script mt-4 text-center text-lg leading-snug text-[var(--foreground)] sm:text-xl">
            {slide.caption}
          </p>
        </div>

        {/* Right Circular Arrow */}
        <button
          aria-label="Next photo"
          className="z-20 ml-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/40 bg-white/90 text-[var(--primary)] shadow-md transition-transform hover:scale-105 sm:ml-4 sm:h-10 sm:w-10"
          onClick={next}
          type="button"
        >
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div aria-label="Story photo pagination" className="mt-4 flex items-center gap-2">
        {STORY_SLIDES.map((s, i) => (
          <button
            aria-label={`View story moment ${i + 1}`}
            aria-pressed={i === index}
            className={`h-2 cursor-pointer rounded-full transition-all ${
              i === index
                ? "w-5 bg-[var(--primary)]"
                : "w-2 bg-[var(--gold)]/55 hover:bg-[var(--gold)]"
            }`}
            key={s.src}
            onClick={() => setIndex(i)}
            type="button"
          />
        ))}
      </div>

      {/* Bottom Deckled Paper Quote Card */}
      <div className="deckled-card mt-9 max-w-[300px] rotate-[0.5deg] border border-[var(--gold)]/25 px-6 py-5 text-center sm:max-w-[340px]">
        <Quote
          aria-hidden="true"
          className="mx-auto h-3.5 w-3.5 text-[var(--gold)]"
          strokeWidth={1.5}
        />
        <p className="font-script mt-2 text-lg leading-relaxed text-[var(--antique-gold)] sm:text-xl">
          “May God&apos;s love and blessings be with us, as we embark on this new chapter of our
          lives together.”
        </p>
        <Heart
          aria-hidden="true"
          className="mx-auto mt-2.5 h-3 w-3 text-[var(--gold)]"
          strokeWidth={1.6}
        />
      </div>
    </div>
  );
}

/**
 * Jagged horizontal torn-paper edge transition between watercolor sections.
 */
export function TornPaperEdge({
  position = "bottom",
  fillColor = "#f9f6ee",
  className = "",
}: {
  position?: "top" | "bottom";
  fillColor?: string;
  className?: string;
}) {
  const transformClass = position === "top" ? "rotate-180" : "";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-20 w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        className={`block h-6 w-full sm:h-9 ${transformClass}`}
        preserveAspectRatio="none"
        style={{ filter: "drop-shadow(0 5px 7px rgba(61, 15, 28, 0.12))" }}
        viewBox="0 0 1200 44"
      >
        <path
          d="M0,0 L1200,0 L1200,26 L1164,19 L1128,32 L1088,21 L1046,35 L1004,17 L962,31 L924,22 L882,37 L840,20 L798,30 L756,18 L716,34 L672,21 L632,33 L588,16 L548,30 L504,22 L462,36 L418,19 L378,31 L336,20 L294,35 L252,18 L210,32 L168,21 L126,34 L84,18 L42,29 L0,22 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

/**
 * Genuine Lucide Church icon framed in a refined architectural badge.
 */
export function LineArtChurch({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full border border-[var(--gold)]/45 bg-white/60 text-[var(--primary)] shadow-sm backdrop-blur-xs ${className}`}
    >
      <Church className="h-9 w-9 sm:h-10 sm:w-10" strokeWidth={1.25} />
    </div>
  );
}

/**
 * Genuine Lucide Wine icon framed in a champagne gold reception badge.
 */
export function LineArtChampagneFlutes({ className = "h-18 w-18" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full border border-[var(--gold)]/45 bg-[var(--paper)] text-[var(--gold)] shadow-sm ${className}`}
    >
      <Wine className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.25} />
    </div>
  );
}

/**
 * Scalloped-arch Venue Route Card replacing the RSVP form cleanly.
 */
export function VenueRouteMapCard({
  churchMapUrl,
  receptionMapUrl,
  calendarHref,
}: {
  churchMapUrl: string;
  receptionMapUrl: string;
  calendarHref: string;
}) {
  return (
    <div className="deckled-card relative mx-auto w-full max-w-[440px] overflow-hidden rounded-t-[220px] rounded-b-2xl border border-[var(--gold)]/45 px-6 pt-12 pb-8 text-center sm:px-9 sm:pt-14 sm:pb-10">
      {/* Inner Gold Arch Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-t-[208px] rounded-b-xl border border-[var(--gold)]/40"
      />

      <div className="relative z-10 flex flex-col items-center">
        <MonogramCrest className="h-16 w-16 sm:h-20 sm:w-20" />

        <p className="font-caps mt-3 text-[0.65rem] tracking-[0.28em] text-[var(--antique-gold)]">
          FOLLOW THE CELEBRATION
        </p>
        <h2 className="font-display mt-1 text-2xl font-medium tracking-[0.14em] text-[var(--primary)] uppercase sm:text-3xl">
          Venue Guide
        </h2>
        <GoldOrnamentDivider className="mt-2.5" variant="heart" />

        {/* Illustrated Route Map */}
        <div className="mt-6 w-full rounded-2xl border border-[var(--gold)]/35 bg-[#f7f1e3]/85 p-5 shadow-inner">
          <div className="relative flex flex-col items-center gap-4">
            {/* Stop 1: Church */}
            <div className="flex w-full items-start gap-3 text-left">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-white shadow-sm">
                <MapPin aria-hidden="true" className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-caps text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)]">
                  01 · Holy Matrimony · 4:00 PM
                </p>
                <p className="font-display text-lg leading-snug font-semibold text-[var(--foreground)]">
                  Christ Methodist Church, Bareilly
                </p>
                <a
                  aria-label="Open Christ Methodist Church, Bareilly in Google Maps"
                  className="font-caps mt-1 inline-flex items-center gap-1 text-[0.62rem] tracking-[0.16em] text-[var(--primary)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--deep-wine)]"
                  href={churchMapUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Open Church Map
                </a>
              </div>
            </div>

            {/* Dashed Journey Line */}
            <div aria-hidden="true" className="flex w-full items-center pl-3.5">
              <div className="h-7 border-l-2 border-dashed border-[var(--gold)]/80" />
              <span className="font-serif ml-4 text-xs italic text-[var(--antique-gold)]">
                Followed by the evening reception
              </span>
            </div>

            {/* Stop 2: Reception */}
            <div className="flex w-full items-start gap-3 text-left">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--gold)] bg-[var(--gold)] text-xs font-semibold text-white shadow-sm">
                <MapPin aria-hidden="true" className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-caps text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)]">
                  02 · Reception · 6:00 PM Onwards
                </p>
                <p className="font-display text-lg leading-snug font-semibold text-[var(--foreground)]">
                  Krishna Lawns, Bareilly
                </p>
                <a
                  aria-label="Open Krishna Lawns, Bareilly in Google Maps"
                  className="font-caps mt-1 inline-flex items-center gap-1 text-[0.62rem] tracking-[0.16em] text-[var(--primary)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--deep-wine)]"
                  href={receptionMapUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Open Lawns Map
                </a>
              </div>
            </div>
          </div>
        </div>

        <a
          className="font-caps mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-2.5 text-[0.68rem] tracking-[0.2em] text-[var(--primary-foreground)] shadow-md transition-colors hover:bg-[var(--deep-wine)]"
          download="Abel-and-Anshika-Wedding.ics"
          href={calendarHref}
        >
          <CalendarPlus aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Save the Date</span>
        </a>
      </div>
    </div>
  );
}
