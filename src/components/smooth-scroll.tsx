import { ChevronDown } from "lucide-react";
import type { RefObject } from "react";

import { WEDDING_SECTIONS } from "@/hooks/use-smooth-scroll";

/**
 * Ultra-thin champagne gold progress hairline updated via GPU transform (zero React re-renders).
 */
export function ScrollProgressBar({
  progressRef,
}: {
  progressRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--gold)] via-[var(--primary)] to-[var(--gold)] will-change-transform"
        ref={progressRef}
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * Minimalist desktop chapter indicator rail that smoothly scrolls between sections.
 */
export function SectionScrollRail({
  activeSection,
  onSelect,
}: {
  activeSection: string;
  onSelect: (sectionId: string) => void;
}) {
  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 md:flex lg:right-6"
    >
      {WEDDING_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            aria-current={isActive ? "true" : undefined}
            aria-label={`Scroll to ${section.label}`}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus-visible:outline-none"
            key={section.id}
            onClick={() => onSelect(section.id)}
            type="button"
          >
            <span
              className={`font-caps rounded-full border border-[var(--gold)]/35 bg-[#fdfbf7]/92 px-2.5 py-0.5 text-[0.58rem] tracking-[0.18em] text-[var(--foreground)] shadow-xs backdrop-blur-xs transition-all duration-300 ${
                isActive
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              }`}
            >
              {section.label}
            </span>
            <span
              aria-hidden="true"
              className={`block rounded-full border transition-all duration-300 ${
                isActive
                  ? "h-3 w-3 border-[var(--primary)] bg-[var(--primary)] shadow-xs"
                  : "h-2 w-2 border-[var(--gold)] bg-[#fdfbf7]/85 group-hover:scale-125 group-hover:border-[var(--primary)]"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}

/**
 * Gentle hero scroll prompt button that glides smoothly down to the Families section.
 */
export function ScrollDownCue({ onClick }: { onClick: () => void }) {
  return (
    <button
      aria-label="Scroll down to explore the wedding invitation"
      className="font-caps group mt-2 inline-flex cursor-pointer flex-col items-center gap-1 text-[0.58rem] tracking-[0.26em] text-[var(--antique-gold)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
      onClick={onClick}
      type="button"
    >
      <span>Scroll</span>
      <ChevronDown
        aria-hidden="true"
        className="animate-float-cue h-4 w-4 text-[var(--gold)] transition-transform group-hover:translate-y-0.5"
        strokeWidth={1.6}
      />
    </button>
  );
}
