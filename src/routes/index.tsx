import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Calendar, Cross, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { AmbientAudioToggle, AmbientPetalsLayer } from "@/components/ambient-effects";
import { ScrollDownCue, ScrollProgressBar, SectionScrollRail } from "@/components/smooth-scroll";
import {
  EnvelopeIntroOverlay,
  ExpandableCountdown,
  GoldOrnamentDivider,
  LineArtChampagneFlutes,
  LineArtChurch,
  MonogramCrest,
  RevealOnScroll,
  ScratchRevealCard,
  TornPaperEdge,
} from "@/components/wedding-invitation";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const pageTitle = "Abel with Anshika · Wedding Invitation · 22 Dec 2026";
const pageDescription =
  "Join us by the grace of God to celebrate the Christian wedding of Abel and Anshika on Tuesday, December 22, 2026, in Bareilly.";

const churchMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Christ Methodist Church, Bareilly",
)}`;
const receptionMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Krishna Lawns, Bareilly",
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
    ],
  }),
  component: WeddingLandingPage,
});

function WeddingLandingPage() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const { progressBarRef, activeSection, scrollToSection, scrollToTop } = useSmoothScroll({
    enabled: envelopeOpened,
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (!envelopeOpened) {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [envelopeOpened]);

  const handleOpenEnvelope = () => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    setEnvelopeOpened(true);
    setMusicPlaying(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--floral-blush)] selection:text-[var(--deep-wine)]">
      {/* Full-Screen Tap-to-Open Overlay */}
      {!envelopeOpened && (
        <EnvelopeIntroOverlay
          onOpen={handleOpenEnvelope}
          onStartOpening={() => setMusicPlaying(true)}
        />
      )}

      {/* Smooth Scroll Progress & Chapter Navigation */}
      <ScrollProgressBar progressRef={progressBarRef} />
      <SectionScrollRail activeSection={activeSection} onSelect={scrollToSection} />

      {/* Persistent Global Ambient Layers */}
      <AmbientPetalsLayer />
      <AmbientAudioToggle isPlaying={musicPlaying} onToggle={() => setMusicPlaying((p) => !p)} />

      <main aria-label="Abel and Anshika's Christian wedding invitation">
        {/* SECTION 1: Hero, Scratch-to-Reveal Save the Date & Expandable Countdown */}
        <section
          className="relative isolate flex min-h-screen flex-col items-center justify-between overflow-hidden px-4 py-8 text-center select-none sm:py-10"
          id="hero"
        >
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-95"
            decoding="async"
            fetchPriority="high"
            src="/images/hero-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(249,246,238,0.82)_0%,rgba(249,246,238,0.45)_52%,rgba(249,246,238,0.08)_100%)]"
          />

          {/* Top Monogram & Parents */}
          <div className="animate-hero-rise relative z-20 pt-1">
            <MonogramCrest className="h-28 w-28 sm:h-32 sm:w-32" />
            <p className="font-serif mx-auto mt-3 max-w-md text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
              &ldquo;God will provide what you need, in the perfect time, and you will have more
              than enough to praise His name&rdquo;
              <span className="-mt-5 mb-5 block text-right text-[var(--antique-gold)]">
                — Joel 2:26
              </span>
              
            </p>
            <p className="font-serif mt-3 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
              In loving memory of Late Mr. R.A. Frank (Grandfather)
            </p>
            <p className="font-sans mt-1 text-[0.65rem] font-medium tracking-[0.22em] text-[var(--primary)] sm:text-xs">
              Mrs. Savita &amp; Mr. Amit Frank
            </p>
          </div>

          {/* Center Couple Lockup + Scratch Card + Expandable Countdown */}
          <div className="animate-hero-rise relative z-20 my-auto flex w-full max-w-3xl flex-col items-center py-6">
            <p className="font-serif mb-2 max-w-md text-xs italic text-[var(--foreground)]/80 sm:text-sm">
              Cordially request the honour of your presence at the Holy Matrimony of their beloved
              son
            </p>
            <h1 className="mt-2 flex flex-nowrap items-baseline justify-center gap-x-3.5 whitespace-nowrap px-4 text-[1.35rem] leading-[1.35] sm:gap-x-5 sm:text-[2rem] md:text-[2.4rem]">
              <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Abel</span>
              <span className="font-couple-italic text-[1.05rem] text-[var(--gold)] sm:text-[1.5rem] md:text-[1.8rem]">
                with
              </span>
              <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Anshika</span>
            </h1>

            <p className="font-serif mt-4 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
              (D/o Mrs. Sunita &amp; Late Mr. Sunil S. Lal)
            </p>

            <div className="mt-3 flex w-full flex-col items-center gap-2">
              <GoldOrnamentDivider variant="heart" />
              <p className="font-caps text-[0.65rem] font-medium tracking-[0.24em] text-[var(--foreground)] sm:text-xs">
                which by the GRACE OF GOD will be solemnized on
              </p>
              <GoldOrnamentDivider variant="heart" />
            </div>

            <div className="mt-6 w-full">
              <ScratchRevealCard revealed={dateRevealed} onReveal={() => setDateRevealed(true)} />
            </div>

            <ExpandableCountdown revealed={dateRevealed} />
          </div>

          {/* Bottom Anchor */}
          <div className="relative z-20 flex flex-col items-center gap-2 pb-2">
            <ScrollDownCue onClick={() => scrollToSection("schedule")} />
          </div>
        </section>

        {/* SECTION 2: Schedule of Events — Holy Matrimony */}
        <section
          aria-labelledby="wedding-heading"
          className="relative isolate overflow-hidden bg-[var(--band-blush)]"
          id="schedule"
        >
          {/* Top Cream/Ivory Header Band */}
          <div className="relative bg-[var(--background)] px-4 pt-16 pb-10 text-center sm:pt-20 sm:pb-12">
            <RevealOnScroll className="mx-auto max-w-2xl">
              <Calendar
                aria-hidden="true"
                className="mx-auto h-4 w-4 text-[var(--gold)]"
                strokeWidth={1.5}
              />
              <h2
                className="font-display mt-2 text-3xl font-medium tracking-[0.16em] text-[var(--primary)] uppercase md:text-4xl"
                id="wedding-heading"
              >
                Schedule of Events
              </h2>
              <GoldOrnamentDivider className="my-3" variant="heart" />
              <p className="font-caps text-xs tracking-[0.26em] text-[var(--foreground)] sm:text-sm">
                A Celebration of Love, Faith &amp; Forever
              </p>
              <GoldOrnamentDivider className="mt-3" variant="fleuron" />
            </RevealOnScroll>
          </div>

          <TornPaperEdge fillColor="#f9f6ee" position="bottom" />

          {/* Dusty Blush Band: Holy Matrimony */}
          <div className="relative px-4 py-16 text-center sm:py-24">
            <RevealOnScroll className="mx-auto flex max-w-xl flex-col items-center">
              <Cross aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" strokeWidth={1.5} />
              <h3 className="font-caps mt-2 text-sm font-semibold tracking-[0.28em] text-[var(--foreground)] sm:text-base">
                22nd December, 2026
              </h3>
              <GoldOrnamentDivider className="my-3" variant="diamond" />

              <LineArtChurch className="my-2 h-24 w-24 sm:h-28 sm:w-28" />

              <p className="font-display mt-2 text-4xl leading-none font-normal tracking-tight text-[var(--primary)] md:text-5xl">
                Holy Matrimony
              </p>
              <GoldOrnamentDivider className="my-4" variant="fleuron" />

              <p className="font-caps text-sm font-semibold tracking-[0.26em] text-[var(--foreground)] sm:text-base">
                — 4:00 PM —
              </p>

              <p className="font-script mt-4 text-2xl text-[var(--antique-gold)]">Venue:</p>
              <a
                aria-label="Open Christ Methodist Church, Bareilly in Google Maps"
                className="font-display mt-1 inline-flex items-center gap-1.5 text-xl font-semibold text-[var(--primary)] underline decoration-[var(--gold)]/65 underline-offset-4 transition-colors hover:text-[var(--deep-wine)] sm:text-2xl"
                href={churchMapUrl}
                rel="noreferrer"
                target="_blank"
              >
                <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                <span>Christ Methodist Church, Bareilly</span>
              </a>
            </RevealOnScroll>
          </div>
        </section>

        {/* SECTION 3: The Reception (Torn-Paper Transition + Deckled Parchment Card) */}
        <section
          aria-labelledby="reception-heading"
          className="relative isolate overflow-hidden bg-[#2b1019]"
          id="reception"
        >
          <TornPaperEdge fillColor="#f2e2e5" position="bottom" />

          <div className="relative isolate flex min-h-[75vh] items-center justify-center overflow-hidden px-4 py-20 sm:py-28">
            <img
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center"
              decoding="async"
              src="/images/reception-bg.jpg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[#240a12]/35"
            />

            <RevealOnScroll className="relative z-20 w-full max-w-[380px]">
              <div className="deckled-card relative border border-[var(--gold)]/45 px-7 py-10 text-center sm:px-9 sm:py-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[var(--gold)]/45"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <p className="font-caps text-xs font-semibold tracking-[0.26em] text-[var(--foreground)] sm:text-sm">
                    22nd December, 2026
                  </p>
                  <GoldOrnamentDivider className="my-3" variant="diamond" />

                  <LineArtChampagneFlutes className="my-2 h-20 w-20" />

                  <h2
                    className="font-display mt-1 text-4xl font-normal tracking-tight text-[var(--primary)] sm:text-5xl"
                    id="reception-heading"
                  >
                    Reception
                  </h2>
                  <GoldOrnamentDivider className="my-3" variant="fleuron" />

                  <p className="font-caps text-xs font-semibold tracking-[0.24em] text-[var(--foreground)] sm:text-sm">
                    — 6:00 PM Onwards —
                  </p>

                  <p className="font-caps mt-4 text-[0.65rem] tracking-[0.24em] text-[var(--antique-gold)]">
                    Venue:
                  </p>
                  <a
                    aria-label="Open Krishna Lawns, Bareilly in Google Maps"
                    className="font-display mt-1 inline-flex items-center gap-1.5 text-xl font-semibold text-[var(--primary)] underline decoration-[var(--gold)]/65 underline-offset-4 transition-colors hover:text-[var(--deep-wine)]"
                    href={receptionMapUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                    <span>Krishna Lawns, Bareilly</span>
                  </a>

                  <GoldOrnamentDivider className="mt-5" variant="arrows" />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Bottom Footer: RSVP & Back to Top */}
        <footer
          aria-label="RSVP contacts"
          className="relative z-20 border-t border-[var(--gold)]/30 bg-[var(--background)] px-4 py-12 text-center sm:py-16"
          id="rsvp"
        >
          <div className="mx-auto flex max-w-md flex-col items-center">
            <div className="mb-8 flex flex-col items-center gap-2">
              <GoldOrnamentDivider variant="heart" />
              <p className="font-script text-xl text-[var(--antique-gold)] sm:text-2xl">
                With blessings from
              </p>
              <p className="font-serif text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                Mrs. B.K. Frank (Grandmother)
              </p>
              <GoldOrnamentDivider variant="heart" />
            </div>

            <p className="font-caps text-xs font-semibold tracking-[0.28em] text-[var(--antique-gold)]">
              RSVP
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              <a
                className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-[var(--primary)] transition-colors hover:text-[var(--deep-wine)] sm:text-base"
                href="tel:+916399629999"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                <span>+91 6399629999</span>
              </a>
              <a
                className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-[var(--primary)] transition-colors hover:text-[var(--deep-wine)] sm:text-base"
                href="tel:+919557384838"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                <span>+91 9557384838</span>
              </a>
            </div>

            <a
              aria-label="Scroll back to top"
              className="font-caps mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[#fdfbf7] px-5 py-2 text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
                window.history.replaceState(null, "", "#hero");
              }}
            >
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
