import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Calendar, Cross, Heart, MapPin, Phone } from "lucide-react";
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
  VenueRouteMapCard,
} from "@/components/wedding-invitation";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const pageTitle = "Abel weds Anshika · Wedding Invitation · 22 Dec 2026";
const pageDescription =
  "Join us by the grace of God to celebrate the Christian wedding of Abel and Anshika on Tuesday, December 22, 2026, in Bareilly.";

const churchMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Christ Methodist Church, Bareilly",
)}`;
const receptionMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Krishna Lawns, Bareilly",
)}`;

// 4:00 PM IST (UTC+05:30) = 10:30 UTC; 10:30 PM IST = 17:00 UTC.
const calendarText = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Abel and Anshika//Wedding Invitation//EN",
  "CALSCALE:GREGORIAN",
  "METHOD:PUBLISH",
  "BEGIN:VEVENT",
  "UID:abel-anshika-wedding-20261222@invitation",
  "DTSTAMP:20261203T000000Z",
  "DTSTART:20261222T103000Z",
  "DTEND:20261222T170000Z",
  "SUMMARY:Abel & Anshika · Holy Matrimony & Reception",
  "LOCATION:Christ Methodist Church, Bareilly",
  "DESCRIPTION:Holy Matrimony at 4:00 PM at Christ Methodist Church, Bareilly, followed by the Reception from 6:00 PM onwards at Krishna Lawns, Bareilly.",
  "END:VEVENT",
  "END:VCALENDAR",
  "",
].join("\r\n");

const calendarHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarText)}`;

const memorialElders = [{ name: "Late Mr. R.A. Frank", relation: "Grandfather" }] as const;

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
      {/* Full-Screen Envelope Intro Overlay */}
      {!envelopeOpened && <EnvelopeIntroOverlay onOpen={handleOpenEnvelope} />}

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
            src="/images/hero-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(249,246,238,0.82)_0%,rgba(249,246,238,0.45)_52%,rgba(249,246,238,0.08)_100%)]"
          />

          {/* Top Monogram */}
          <div className="animate-hero-rise relative z-20 pt-1">
            <MonogramCrest className="h-28 w-28 sm:h-32 sm:w-32" />
            <p className="font-serif mt-2 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
              In loving memory of Late Mr. R.A. Frank (Grandfather)
            </p>
            <p className="font-caps mt-1 text-[0.65rem] font-medium tracking-[0.22em] text-[var(--primary)] sm:text-xs">
              Mrs. Savita &amp; Mr. Amit Frank
            </p>
          </div>

          {/* Center Couple Lockup + Scratch Card + Expandable Countdown */}
          <div className="animate-hero-rise relative z-20 my-auto flex w-full max-w-3xl flex-col items-center py-6">
            <p className="font-serif mb-2 max-w-md text-xs italic text-[var(--foreground)]/80 sm:text-sm">
              Cordially request the honour of your presence at the Holy Matrimony of their beloved
              son
            </p>
            <h1 className="font-display flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-[3.1rem] leading-[1.12] font-normal tracking-tight sm:text-[4.25rem] md:text-[5rem]">
              <span className="text-[var(--foreground)]">Abel</span>
              <span className="font-script text-[2.1rem] text-[var(--gold)] sm:text-[2.75rem]">
                with
              </span>
              <span className="text-[var(--foreground)]">Anshika</span>
            </h1>

            <p className="font-serif mt-1 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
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
            <GoldOrnamentDivider variant="heart" />
            <p className="font-script text-xl text-[var(--antique-gold)] sm:text-2xl">
              With blessings from
            </p>
            <p className="font-caps text-xs tracking-[0.2em] text-[var(--foreground)] sm:text-sm">
              Mrs. B.K. Frank (Grandmother)
            </p>
            <GoldOrnamentDivider variant="heart" />
            <ScrollDownCue onClick={() => scrollToSection("families")} />
          </div>
        </section>

        {/* SECTION 2: Introducing the Families */}
        <section
          aria-labelledby="families-heading"
          className="relative isolate flex min-h-screen flex-col items-center justify-between overflow-hidden bg-white px-4 py-14 text-center select-none sm:py-20"
          id="families"
        >
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-bottom"
            decoding="async"
            src="/images/families-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#f9f6ee]/55 via-[#f9f6ee]/35 to-transparent"
          />

          <RevealOnScroll className="relative z-20 flex w-full max-w-3xl flex-col items-center">
            <Heart aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" strokeWidth={1.5} />
            <p className="font-caps mt-1.5 text-[0.65rem] font-medium tracking-[0.28em] text-[var(--foreground)] sm:text-xs">
              TWO FAMILIES. ONE PROMISE.
            </p>
            <GoldOrnamentDivider className="my-3" variant="fleuron" />
            <h2
              className="font-display text-2xl font-medium tracking-[0.18em] text-[var(--primary)] uppercase sm:text-4xl"
              id="families-heading"
            >
              Introducing
            </h2>
            <p className="font-script -mt-1 text-4xl text-[var(--gold)] sm:text-5xl">
              the families
            </p>
            <GoldOrnamentDivider className="mt-2" variant="arrows" />
          </RevealOnScroll>

          {/* Symmetric Side-by-Side 2-Column Layout with Row-Locked Alignment on Desktop & Mobile */}
          <RevealOnScroll
            className="relative z-20 my-10 grid w-full max-w-4xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-2.5 gap-y-4 sm:gap-x-8 sm:gap-y-5"
            delayMs={120}
          >
            {/* Row 1: Couple Script Headings */}
            <div className="col-start-1 row-start-1 flex flex-col items-center px-1 text-center sm:px-4">
              <h3 className="font-script text-[2.15rem] leading-[1.15] text-[var(--primary)] sm:text-5xl">
                Abel
              </h3>
              <GoldOrnamentDivider className="mt-2.5 max-w-[140px]" variant="diamond" />
            </div>

            {/* Center Vertical Gold Line & Monogram spanning all rows */}
            <div
              aria-hidden="true"
              className="col-start-2 row-start-1 row-span-5 flex h-full flex-col items-center justify-center self-stretch"
            >
              <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[var(--gold)]/75 to-[var(--gold)]" />
              <div className="my-2">
                <MonogramCrest className="h-14 w-14 sm:h-20 sm:w-20" />
              </div>
              <div className="w-px flex-1 bg-gradient-to-t from-transparent via-[var(--gold)]/75 to-[var(--gold)]" />
            </div>

            <div className="col-start-3 row-start-1 flex flex-col items-center px-1 text-center sm:px-4">
              <h3 className="font-script text-[2.15rem] leading-[1.15] text-[var(--primary)] sm:text-5xl">
                Anshika
              </h3>
              <GoldOrnamentDivider className="mt-2.5 max-w-[140px]" variant="diamond" />
            </div>

            {/* Row 2: Parentage */}
            <div className="col-start-1 row-start-2 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.6rem] tracking-[0.22em] text-[var(--antique-gold)] sm:text-xs">
                S/O
              </p>
              <p className="font-caps mt-1 text-xs leading-relaxed font-semibold tracking-[0.14em] text-[var(--foreground)] sm:text-sm">
                Mrs. Savita <span className="text-[var(--gold)]">&amp;</span> Mr. Amit Frank
              </p>
            </div>

            <div className="col-start-3 row-start-2 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.6rem] tracking-[0.22em] text-[var(--antique-gold)] sm:text-xs">
                D/O
              </p>
              <p className="font-caps mt-1 text-xs leading-relaxed font-semibold tracking-[0.14em] text-[var(--foreground)] sm:text-sm">
                Mrs. Sunita <span className="text-[var(--gold)]">&amp;</span>
                <br />
                Late Mr. Sunil S. Lal
              </p>
            </div>

            {/* Row 3: Blessings / Solemnization */}
            <div className="col-start-1 row-start-3 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.58rem] tracking-[0.2em] text-[var(--antique-gold)] sm:text-[0.68rem]">
                With Blessings From
              </p>
              <p className="font-caps mt-1 text-[0.68rem] leading-relaxed tracking-[0.12em] text-[var(--foreground)] sm:text-xs">
                Mrs. B.K. Frank <span className="text-[var(--antique-gold)]">(Grandmother)</span>
              </p>
            </div>

            <div className="col-start-3 row-start-3 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.58rem] tracking-[0.2em] text-[var(--antique-gold)] sm:text-[0.68rem]">
                Solemnized On
              </p>
              <p className="font-caps mt-1 text-[0.68rem] leading-relaxed tracking-[0.12em] text-[var(--foreground)] sm:text-xs">
                DEC 22, 2026
              </p>
            </div>

            {/* Row 4: Memorial / Grace */}
            <div className="col-start-1 row-start-4 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.56rem] tracking-[0.18em] text-[var(--muted-foreground)] sm:text-[0.65rem]">
                In Loving Memory
              </p>
              <p className="font-serif mt-0.5 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                Late Mr. R.A. Frank (Grandfather)
              </p>
            </div>

            <div className="col-start-3 row-start-4 flex flex-col items-center px-1 text-center sm:px-4">
              <p className="font-caps text-[0.56rem] tracking-[0.18em] text-[var(--muted-foreground)] sm:text-[0.65rem]">
                By the Grace of God
              </p>
              <p className="font-serif mt-0.5 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                Christ Methodist Church, Bareilly
              </p>
            </div>

            {/* Row 5: Bottom Ornaments */}
            <div className="col-start-1 row-start-5 px-1 sm:px-4">
              <GoldOrnamentDivider variant="arrows" />
            </div>
            <div className="col-start-3 row-start-5 px-1 sm:px-4">
              <GoldOrnamentDivider variant="arrows" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll
            className="relative z-20 mb-20 flex flex-col items-center rounded-full bg-[#f9f6ee]/75 px-8 py-3 backdrop-blur-[2px] sm:mb-24"
            delayMs={200}
          >
            <p className="font-caps text-[0.65rem] tracking-[0.26em] text-[var(--foreground)] sm:text-xs">
              Raised with Love, United by Grace,
            </p>
            <p className="font-script mt-1 text-3xl text-[var(--antique-gold)] sm:text-4xl">
              together forever
            </p>
            <GoldOrnamentDivider className="mt-2" variant="heart" />
          </RevealOnScroll>
        </section>

        {/* SECTION 4: Schedule of Events — Part 1 (Holy Matrimony + 3-Layer Torn Paper + Jeremiah 29:11) */}
        <section
          aria-labelledby="wedding-heading"
          className="relative isolate overflow-hidden bg-[var(--band-blush)]"
          id="schedule"
        >
          {/* Layer 1: Top Cream/Ivory Band */}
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

          {/* Layer 2: Dusty Blush Band (Ceremony Details) */}
          <div className="relative px-4 py-14 text-center sm:py-20">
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

          <TornPaperEdge fillColor="#f9f6ee" position="top" />

          {/* Layer 3: Church Watercolor Panorama + Jeremiah 29:11 Scripture */}
          <div className="relative isolate overflow-hidden bg-[var(--background)] px-4 py-16 text-center sm:py-24">
            <img
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-right opacity-55 sm:opacity-75"
              decoding="async"
              src="/images/church-bg.jpg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(249,246,238,0.88)_0%,rgba(249,246,238,0.58)_62%,rgba(249,246,238,0.28)_100%)]"
            />

            <RevealOnScroll className="relative z-20 mx-auto max-w-md">
              <GoldOrnamentDivider className="mb-4" variant="quote" />
              <blockquote className="font-serif text-base italic leading-relaxed text-[var(--primary)] sm:text-lg">
                “Which by the Grace of God will be solemnized on DEC 22, 2026.”
              </blockquote>
              <cite className="font-caps mt-4 block text-xs font-semibold tracking-[0.26em] text-[var(--foreground)] not-italic">
                Mrs. Savita &amp; Mr. Amit Frank
              </cite>
              <Cross
                aria-hidden="true"
                className="mx-auto mt-3.5 h-3.5 w-3.5 text-[var(--gold)]"
                strokeWidth={1.5}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* SECTION 5: Schedule of Events — Part 2 (The Reception — 2-Layer Torn Paper + Deckled Parchment Card) */}
        <section
          aria-labelledby="reception-heading"
          className="relative isolate overflow-hidden bg-[#2b1019]"
          id="reception"
        >
          {/* Top Ivory Band */}
          <div className="relative bg-[var(--background)] px-4 pt-16 pb-10 text-center sm:pt-20 sm:pb-12">
            <RevealOnScroll className="mx-auto max-w-2xl">
              <h2
                className="font-display text-3xl font-medium tracking-[0.16em] text-[var(--primary)] uppercase md:text-4xl"
                id="reception-heading"
              >
                Schedule of Events
              </h2>
              <GoldOrnamentDivider className="my-3" variant="heart" />
              <p className="font-caps text-xs tracking-[0.26em] text-[var(--foreground)] sm:text-sm">
                Followed by Fellowship, Blessings &amp; Dinner
              </p>
              <GoldOrnamentDivider className="mt-3" variant="fleuron" />
            </RevealOnScroll>
          </div>

          <TornPaperEdge fillColor="#f9f6ee" position="bottom" />

          {/* Lower Full-Bleed Candlelit Reception Garden + Centered Deckled Card */}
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

                  <h3 className="font-display mt-1 text-4xl font-normal tracking-tight text-[var(--primary)] sm:text-5xl">
                    Reception
                  </h3>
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

        {/* SECTION 6: In Grateful Remembrance (Honoring Beloved Elders from Both PDFs) */}
        <section
          aria-labelledby="remembrance-heading"
          className="relative isolate overflow-hidden bg-[var(--paper)] px-4 py-16 text-center sm:py-24"
          id="remembrance"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_55%_at_50%_0%,rgba(243,214,218,0.45),transparent_72%)]"
          />

          <RevealOnScroll className="relative z-20 mx-auto max-w-3xl">
            <Heart
              aria-hidden="true"
              className="mx-auto h-4 w-4 text-[var(--gold)]"
              strokeWidth={1.5}
            />
            <p className="font-caps mt-1.5 text-[0.68rem] font-medium tracking-[0.28em] text-[var(--antique-gold)]">
              In Grateful Remembrance
            </p>
            <h2
              className="font-display mt-2 text-2xl font-medium text-[var(--primary)] sm:text-4xl"
              id="remembrance-heading"
            >
              With grateful hearts, we remember and cherish our beloved.
            </h2>
            <GoldOrnamentDivider className="my-4" variant="fleuron" />

            <div className="mt-8 grid grid-cols-1 gap-4">
              {memorialElders.map((elder) => (
                <div
                  className="deckled-card mx-auto flex w-full max-w-md flex-col items-center justify-center border border-[var(--gold)]/35 px-6 py-5"
                  key={elder.name}
                >
                  <p className="font-display text-xl font-semibold tracking-wide text-[var(--primary)]">
                    {elder.name}
                  </p>
                  {"relation" in elder && elder.relation ? (
                    <span className="font-caps mt-1 text-[0.65rem] tracking-[0.2em] text-[var(--antique-gold)]">
                      {elder.relation}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <p className="font-serif mx-auto mt-8 max-w-lg text-base italic text-[var(--foreground)]/85 sm:text-lg">
              With blessings from Mrs. B.K. Frank (Grandmother).
            </p>
          </RevealOnScroll>
        </section>

        {/* SECTION 7: Venue Guide & Directions Footer (RSVP omitted per request) */}
        <section
          aria-label="Venue guide and directions"
          className="relative isolate flex min-h-screen flex-col items-center justify-between overflow-hidden bg-[var(--background)] px-4 pt-16 pb-12 text-center sm:pt-20 sm:pb-16"
          id="directions"
        >
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-bottom opacity-90"
            decoding="async"
            src="/images/families-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#f9f6ee]/70 via-[#f9f6ee]/35 to-[#f9f6ee]/25"
          />

          <RevealOnScroll className="relative z-20 w-full">
            <VenueRouteMapCard
              calendarHref={calendarHref}
              churchMapUrl={churchMapUrl}
              receptionMapUrl={receptionMapUrl}
            />
          </RevealOnScroll>

          <footer className="relative z-20 mt-12 flex flex-col items-center rounded-3xl border border-[var(--gold)]/25 bg-[#f9f6ee]/88 px-8 py-6 shadow-sm backdrop-blur-sm">
            <p className="font-script text-3xl text-[var(--foreground)] sm:text-4xl">
              By the Grace of God
            </p>
            <p className="font-serif mt-1 text-sm italic text-[var(--primary)]">
              DEC 22, 2026 · Bareilly
            </p>
            <Heart
              aria-hidden="true"
              className="my-3 h-3.5 w-3.5 text-[var(--gold)]"
              strokeWidth={1.6}
            />

            <a
              className="font-caps inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/55 bg-[#fdfbf7] px-8 py-2.5 text-[0.68rem] tracking-[0.18em] text-[var(--primary)] shadow-sm transition-colors hover:bg-[var(--primary)] hover:text-white"
              href={churchMapUrl}
              rel="noreferrer"
              target="_blank"
            >
              <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Get Directions</span>
            </a>

            {/* RSVP Contacts */}
            <div className="mt-5 w-full border-t border-[var(--gold)]/30 pt-4">
              <p className="font-caps text-[0.65rem] font-semibold tracking-[0.26em] text-[var(--antique-gold)]">
                RSVP
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-[var(--primary)] transition-colors hover:text-[var(--deep-wine)]"
                  href="tel:+916399629999"
                >
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <span>+91 6399629999</span>
                </a>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wide text-[var(--primary)] transition-colors hover:text-[var(--deep-wine)]"
                  href="tel:+919557384838"
                >
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <span>+91 9557384838</span>
                </a>
              </div>
            </div>

            <a
              aria-label="Scroll back to top"
              className="font-caps mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[#fdfbf7]/90 px-5 py-2 text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)] transition-all hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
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
          </footer>
        </section>
      </main>
    </div>
  );
}
