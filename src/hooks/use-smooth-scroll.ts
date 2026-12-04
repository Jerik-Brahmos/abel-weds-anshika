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

type CachedSectionTop = {
  id: string;
  top: number;
};

const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Spacebar",
]);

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
 * smooth anchor/section jumps, zero-rerender GPU progress updates, and cached section tracking.
 * Native mobile touch inertia and `prefers-reduced-motion` are preserved untouched.
 */
export function useSmoothScroll({ enabled, damping = 10 }: UseSmoothScrollOptions) {
  const [activeSection, setActiveSection] = useState<string>(WEDDING_SECTIONS[0]?.id ?? "hero");

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef<string>(WEDDING_SECTIONS[0]?.id ?? "hero");
  const sectionTopsRef = useRef<CachedSectionTop[]>([]);
  const currentYRef = useRef(0);
  const targetYRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const measureSectionTops = useCallback(() => {
    const y = window.scrollY;
    const measured: CachedSectionTop[] = [];
    for (const section of WEDDING_SECTIONS) {
      const el = document.getElementById(section.id);
      if (!el) continue;
      measured.push({
        id: section.id,
        top: el.getBoundingClientRect().top + y,
      });
    }
    sectionTopsRef.current = measured;
  }, []);

  const updateScrollIndicators = useCallback((scrollY?: number) => {
    const y = scrollY ?? window.scrollY;
    const maxY = getMaxScrollY();
    const progress = maxY > 0 ? Math.min(1, Math.max(0, y / maxY)) : 0;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    }

    const probeY = y + window.innerHeight * 0.35;
    let nextSectionId = WEDDING_SECTIONS[0]?.id ?? "hero";
    for (const item of sectionTopsRef.current) {
      if (item.top <= probeY) {
        nextSectionId = item.id;
      }
    }

    if (nextSectionId !== activeSectionRef.current) {
      activeSectionRef.current = nextSectionId;
      setActiveSection(nextSectionId);
    }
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
      if (Math.abs(diff) <= 0.5) {
        currentYRef.current = target;
        window.scrollTo({ top: target, behavior: "auto" });
        rafIdRef.current = null;
        lastFrameTimeRef.current = null;
        updateScrollIndicators(target);
        return;
      }

      const factor = 1 - Math.exp(-damping * dt);
      const nextY = currentYRef.current + diff * factor;
      currentYRef.current = nextY;

      window.scrollTo({ top: nextY, behavior: "auto" });
      updateScrollIndicators(nextY);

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
        updateScrollIndicators(clamped);
        return;
      }
      if (rafIdRef.current === null) {
        currentYRef.current = window.scrollY;
      }
      targetYRef.current = clamped;
      startAnimation();
    },
    [startAnimation, stopAnimation, updateScrollIndicators],
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      measureSectionTops();
      const top = target.getBoundingClientRect().top + window.scrollY;
      scrollToY(top);
    },
    [measureSectionTops, scrollToY],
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
    measureSectionTops();
    updateScrollIndicators(window.scrollY);

    const handleWheel = (event: WheelEvent) => {
      if (!enabled || reducedMotionRef.current) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const deltaY = normalizeWheelDelta(event);
      if (deltaY === 0) return;
      if (hasScrollableAncestor(event.target, deltaY)) return;

      event.preventDefault();

      if (rafIdRef.current === null) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
      }

      targetYRef.current = clampScrollY(targetYRef.current + deltaY);
      startAnimation();
    };

    const handleNativeScroll = () => {
      // Async scroll events fire after our own window.scrollTo(); never abort an active rAF loop here.
      if (rafIdRef.current !== null) return;
      const y = window.scrollY;
      currentYRef.current = y;
      targetYRef.current = y;
      updateScrollIndicators(y);
    };

    const handleUserInterrupt = () => {
      if (rafIdRef.current === null) return;
      stopAnimation();
      const y = window.scrollY;
      currentYRef.current = y;
      targetYRef.current = y;
      updateScrollIndicators(y);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(event.key)) return;
      handleUserInterrupt();
    };

    const handlePointerDown = (event: PointerEvent) => {
      // Cancel active inertial scroll if user grabs the scrollbar or interacts via touch.
      if (
        event.pointerType === "touch" ||
        event.clientX >= document.documentElement.clientWidth - 20
      ) {
        handleUserInterrupt();
      }
    };

    const handleResize = () => {
      measureSectionTops();
      targetYRef.current = clampScrollY(targetYRef.current);
      currentYRef.current = clampScrollY(currentYRef.current);
      updateScrollIndicators(window.scrollY);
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

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureSectionTops();
            updateScrollIndicators(window.scrollY);
          })
        : null;
    resizeObserver?.observe(document.body);

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyDown, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("click", handleAnchorClick);

    return () => {
      stopAnimation();
      resizeObserver?.disconnect();
      document.documentElement.classList.remove("smooth-scroll-active");
      mediaQuery.removeEventListener("change", syncReducedMotion);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("touchstart", handleUserInterrupt);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [
    enabled,
    measureSectionTops,
    scrollToSection,
    startAnimation,
    stopAnimation,
    updateScrollIndicators,
  ]);

  return {
    progressBarRef,
    activeSection,
    scrollToSection,
    scrollToTop: () => scrollToY(0),
  };
}
