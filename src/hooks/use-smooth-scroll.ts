import { useCallback, useEffect, useRef, useState } from "react";

export type WeddingSectionItem = {
  id: string;
  label: string;
};

export const WEDDING_SECTIONS: readonly WeddingSectionItem[] = [
  { id: "hero", label: "Invitation" },
  { id: "families", label: "Families" },
  { id: "schedule", label: "Holy Matrimony" },
  { id: "reception", label: "Reception" },
  { id: "remembrance", label: "Remembrance" },
  { id: "directions", label: "Venue Guide" },
] as const;

type UseSmoothScrollOptions = {
  /** Disable wheel interception while an overlay (e.g. closed envelope) covers the page. */
  enabled: boolean;
  /** Exponential damping factor (higher = snappier, lower = floatier). */
  damping?: number;
};

function normalizeWheelDelta(event: WheelEvent): number {
  if (event.deltaMode === 1) {
    return event.deltaY * 18;
  }
  if (event.deltaMode === 2) {
    return event.deltaY * window.innerHeight * 0.85;
  }
  return event.deltaY;
}

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const canScrollY =
      (overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight;
    if (canScrollY) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function getMaxScrollY(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function clampScrollY(y: number): number {
  return Math.min(Math.max(0, y), getMaxScrollY());
}

/**
 * Provides frame-rate-independent inertial smooth scrolling for mouse wheels,
 * smooth anchor/section jumps, scroll progress, and active section tracking.
 * Native mobile touch inertia and `prefers-reduced-motion` are preserved untouched.
 */
export function useSmoothScroll({ enabled, damping = 8.5 }: UseSmoothScrollOptions) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>(WEDDING_SECTIONS[0]?.id ?? "hero");

  const currentYRef = useRef(0);
  const targetYRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const isDrivingScrollRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const updateScrollIndicators = useCallback(() => {
    const maxY = getMaxScrollY();
    const y = window.scrollY;
    setScrollProgress(maxY > 0 ? Math.min(1, Math.max(0, y / maxY)) : 0);

    const probeY = y + window.innerHeight * 0.35;
    let currentSectionId = WEDDING_SECTIONS[0]?.id ?? "hero";
    for (const section of WEDDING_SECTIONS) {
      const el = document.getElementById(section.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + y;
      if (top <= probeY) {
        currentSectionId = section.id;
      }
    }
    setActiveSection(currentSectionId);
  }, []);

  const stopAnimation = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastFrameTimeRef.current = null;
  }, []);

  const startAnimation = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = (now: number) => {
      const prev = lastFrameTimeRef.current ?? now;
      const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
      lastFrameTimeRef.current = now;

      const target = clampScrollY(targetYRef.current);
      targetYRef.current = target;

      const diff = target - currentYRef.current;
      if (Math.abs(diff) <= 0.4) {
        currentYRef.current = target;
        isDrivingScrollRef.current = true;
        window.scrollTo({ top: target, behavior: "auto" });
        isDrivingScrollRef.current = false;
        rafIdRef.current = null;
        lastFrameTimeRef.current = null;
        updateScrollIndicators();
        return;
      }

      const factor = 1 - Math.exp(-damping * dt);
      const nextY = currentYRef.current + diff * factor;
      currentYRef.current = nextY;

      isDrivingScrollRef.current = true;
      window.scrollTo({ top: nextY, behavior: "auto" });
      isDrivingScrollRef.current = false;
      updateScrollIndicators();

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [damping, updateScrollIndicators]);

  const scrollToY = useCallback(
    (y: number) => {
      const clamped = clampScrollY(y);
      if (reducedMotionRef.current) {
        stopAnimation();
        currentYRef.current = clamped;
        targetYRef.current = clamped;
        window.scrollTo({ top: clamped, behavior: "auto" });
        updateScrollIndicators();
        return;
      }
      currentYRef.current = window.scrollY;
      targetYRef.current = clamped;
      startAnimation();
    },
    [startAnimation, stopAnimation, updateScrollIndicators],
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY;
      scrollToY(top);
    },
    [scrollToY],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => {
      reducedMotionRef.current = mediaQuery.matches;
      document.documentElement.classList.toggle("smooth-scroll-active", !mediaQuery.matches);
    };
    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);

    currentYRef.current = window.scrollY;
    targetYRef.current = window.scrollY;
    updateScrollIndicators();

    const handleWheel = (event: WheelEvent) => {
      if (!enabled || reducedMotionRef.current) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const deltaY = normalizeWheelDelta(event);
      if (deltaY === 0) return;
      if (hasScrollableAncestor(event.target, deltaY)) return;

      event.preventDefault();

      // If animation was idle, sync current position first before adding delta.
      if (rafIdRef.current === null) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
      }

      targetYRef.current = clampScrollY(targetYRef.current + deltaY);
      startAnimation();
    };

    const handleNativeScroll = () => {
      updateScrollIndicators();
      if (isDrivingScrollRef.current) return;
      // Sync external scroll changes (touch swipe, keyboard, scrollbar drag).
      stopAnimation();
      currentYRef.current = window.scrollY;
      targetYRef.current = window.scrollY;
    };

    const handleResize = () => {
      targetYRef.current = clampScrollY(targetYRef.current);
      currentYRef.current = clampScrollY(currentYRef.current);
      updateScrollIndicators();
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      const hash = target.getAttribute("href");
      if (!hash || hash.length <= 1) return;
      const sectionId = hash.slice(1);
      const dest = document.getElementById(sectionId);
      if (!dest) return;
      event.preventDefault();
      scrollToSection(sectionId);
      window.history.replaceState(null, "", hash);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("click", handleAnchorClick);

    return () => {
      stopAnimation();
      document.documentElement.classList.remove("smooth-scroll-active");
      mediaQuery.removeEventListener("change", syncReducedMotion);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [enabled, scrollToSection, startAnimation, stopAnimation, updateScrollIndicators]);

  return {
    scrollProgress,
    activeSection,
    scrollToSection,
    scrollToTop: () => scrollToY(0),
  };
}
