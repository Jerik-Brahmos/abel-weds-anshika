import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PolaroidStoryCarousel } from "@/components/wedding-invitation";
import { Route } from "@/routes/index";

describe("Wedding landing page", () => {
  it("renders Abel and Anshika wedding content without RSVP form or RSVP links", () => {
    const LandingComponent = Route.options.component;
    expect(LandingComponent).toBeDefined();
    if (!LandingComponent) return;

    render(<LandingComponent />);

    // Envelope intro overlay with monogram crest & wedding audio element
    expect(screen.getByText(/TAP TO OPEN/i)).toBeInTheDocument();
    expect(screen.getAllByAltText(/Abel and Anshika wedding crest/i).length).toBeGreaterThanOrEqual(
      1,
    );
    const audioEl = document.querySelector("audio");
    expect(audioEl).not.toBeNull();
    expect(audioEl?.getAttribute("src")).toBe("/audio/wedding-song.m4a");

    // Couple & blessings
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Abel.*with.*Anshika/i);
    expect(screen.getAllByText(/GRACE OF GOD/i).length).toBeGreaterThanOrEqual(1);

    // Families & elders (strictly from PDF 1)
    expect(screen.getAllByText(/Mrs\. Savita/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Mr\. Amit Frank/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Mrs\. B\.K\. Frank/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Mrs\. Sunita/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Late Mr\. Sunil S\. Lal/i).length).toBeGreaterThanOrEqual(1);

    // Venues & Schedule
    expect(screen.getAllByText(/Christ Methodist Church, Bareilly/i).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getAllByText(/Krishna Lawns, Bareilly/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/4:00 PM/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/6:00 PM/i).length).toBeGreaterThanOrEqual(1);

    // Remembrance (strictly PDF 1)
    expect(screen.getAllByText(/Late Mr\. R\.A\. Frank/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/Jeremiah 29:11/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Late Mr\. Shyam Lal/i)).not.toBeInTheDocument();

    // Removed sections should not appear
    expect(screen.queryByRole("heading", { name: /Our Story/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Introducing/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/In Grateful Remembrance/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Venue Guide/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Get Directions/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Followed by Fellowship, Blessings & Dinner/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/SEND RSVP/i)).not.toBeInTheDocument();

    // Bottom RSVP phone links
    expect(screen.getAllByText("RSVP").length).toBeGreaterThanOrEqual(1);
    const telLinks = screen
      .getAllByRole("link")
      .map((el) => el.getAttribute("href"))
      .filter((href) => href?.startsWith("tel:"));
    expect(telLinks).toEqual(["tel:+916399629999", "tel:+919557384838"]);
  });

  it("reveals the countdown when the scratch card fallback button is clicked", () => {
    const LandingComponent = Route.options.component;
    if (!LandingComponent) return;

    render(<LandingComponent />);

    const revealButton = screen.getByRole("button", { name: /Or tap here to reveal/i });
    fireEvent.click(revealButton);

    expect(screen.getByText(/THE COUNTDOWN BEGINS/i)).toBeInTheDocument();
    expect(screen.getByText(/DAYS/i)).toBeInTheDocument();
    expect(screen.getByText(/HRS/i)).toBeInTheDocument();
    expect(screen.getByText(/MINS/i)).toBeInTheDocument();
    expect(screen.getByText(/SECS/i)).toBeInTheDocument();
  });

  it("cycles through the Polaroid story carousel slides when mounted", () => {
    render(<PolaroidStoryCarousel />);

    expect(screen.getByText(/Walking together in grace, guided by faith/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next photo/i }));
    expect(screen.getByText(/Two hearts bound by prayer & promise/i)).toBeInTheDocument();
  });

  it("opens to the top of the first page and smoothly scrolls back to top from the footer arrow", () => {
    vi.useFakeTimers();
    const scrollSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    const LandingComponent = Route.options.component;
    if (!LandingComponent) return;

    render(<LandingComponent />);

    expect(document.documentElement.classList.contains("smooth-scroll-active")).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");
    expect(
      screen.getByRole("button", { name: /Scroll down to explore the wedding invitation/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Scroll to Holy Matrimony/i })).toBeInTheDocument();

    const introButton = screen.getByRole("button", {
      name: /Tap to open Abel and Anshika's wedding invitation/i,
    });
    fireEvent.click(introButton);

    act(() => {
      vi.advanceTimersByTime(900);
    });

    expect(document.body.style.overflow).toBe("");
    expect(scrollSpy).toHaveBeenCalledWith(0, 0);

    const backToTopLink = screen.getByRole("link", { name: /Scroll back to top/i });
    fireEvent.click(backToTopLink);

    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: "auto" });

    scrollSpy.mockRestore();
    vi.useRealTimers();
  });

  it("smoothly scrolls on wheel events even when window.scrollTo dispatches async scroll events", () => {
    vi.useFakeTimers();

    Object.defineProperty(document.documentElement, "scrollHeight", {
      value: 4000,
      configurable: true,
    });
    Object.defineProperty(window, "innerHeight", {
      value: 800,
      configurable: true,
    });

    let currentScrollY = 0;
    Object.defineProperty(window, "scrollY", {
      get: () => currentScrollY,
      configurable: true,
    });

    const scrollPositions: number[] = [];
    const scrollSpy = vi.spyOn(window, "scrollTo").mockImplementation((optionsOrX?: unknown) => {
      if (typeof optionsOrX === "object" && optionsOrX !== null && "top" in optionsOrX) {
        const top = Number((optionsOrX as { top?: number }).top ?? 0);
        currentScrollY = top;
        scrollPositions.push(top);
        // Simulate real browser behavior: async scroll event fires after window.scrollTo returns.
        window.setTimeout(() => {
          window.dispatchEvent(new Event("scroll"));
        }, 0);
      } else {
        currentScrollY = 0;
      }
    });

    const LandingComponent = Route.options.component;
    if (!LandingComponent) return;

    render(<LandingComponent />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /Tap to open Abel and Anshika's wedding invitation/i,
      }),
    );
    act(() => {
      vi.advanceTimersByTime(900);
    });

    const wheelEvent = new WheelEvent("wheel", {
      deltaY: 320,
      deltaMode: 0,
      cancelable: true,
    });
    window.dispatchEvent(wheelEvent);
    expect(wheelEvent.defaultPrevented).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Should smoothly interpolate across multiple frames and settle at 320, not stall on frame 1.
    expect(scrollPositions.length).toBeGreaterThan(3);
    expect(currentScrollY).toBe(320);

    scrollSpy.mockRestore();
    vi.useRealTimers();
  });
});
