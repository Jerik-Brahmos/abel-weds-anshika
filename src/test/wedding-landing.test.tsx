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

    // Envelope intro overlay
    expect(screen.getByText(/TAP TO OPEN/i)).toBeInTheDocument();

    // Couple & blessings
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Abel.*weds.*Anshika/i);
    expect(screen.getByText(/With the Blessings of Almighty God/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/Together in Faith, Forever in Love\./i).length,
    ).toBeGreaterThanOrEqual(1);

    // Families & elders
    expect(screen.getByText(/Mrs\. Savita/i)).toBeInTheDocument();
    expect(screen.getByText(/Mr\. Amit Frank/i)).toBeInTheDocument();
    expect(screen.getByText(/Mrs\. B\.K\. Frank/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Mrs\. Sunita S\. Lal/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Late Mr\. Sunil S\. Lal/i)).toBeInTheDocument();

    // Venues & Schedule
    expect(screen.getAllByText(/Christ Methodist Church, Bareilly/i).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getAllByText(/Krishna Lawns, Bareilly/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/4:00 PM/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/6:00 PM/i).length).toBeGreaterThanOrEqual(1);

    // Scripture & Remembrance
    expect(screen.getByText(/Jeremiah 29:11/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Late Mr\. R\.A\. Frank/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Late Mr\. Shyam Lal/i)).toBeInTheDocument();
    expect(screen.getByText(/Late Mrs\. Rani S\. Lal/i)).toBeInTheDocument();
    expect(screen.getByText(/Late Mr\. Sunil Kumar S\. Lal/i)).toBeInTheDocument();

    // Ensure Our Story and RSVP sections are hidden/omitted
    expect(screen.queryByRole("heading", { name: /Our Story/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/SEND RSVP/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Kindly RSVP/i)).not.toBeInTheDocument();
    const telLinks = screen
      .getAllByRole("link")
      .map((el) => el.getAttribute("href"))
      .filter((href) => href?.startsWith("tel:"));
    expect(telLinks).toEqual([]);

    // Calendar & Directions links
    const calendarLinks = screen
      .getAllByRole("link")
      .filter((el) => el.getAttribute("download") === "Abel-and-Anshika-Wedding.ics");
    expect(calendarLinks.length).toBeGreaterThanOrEqual(1);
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
    expect(screen.getByRole("button", { name: /Scroll to Families/i })).toBeInTheDocument();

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
});
