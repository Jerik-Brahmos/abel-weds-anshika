import { createFileRoute } from "@tanstack/react-router";
import { Clock3, MapPin } from "lucide-react";

import { CoupleNames, GoldDivider, PrintedCard } from "@/components/wedding-invitation";

const pageTitle = "Abel & Anshika · Wedding Invitation · 22 Dec 2026";
const pageDescription =
  "A traditional Christian wedding invitation for Abel and Anshika, December 22, 2026, in Bareilly.";

const churchMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Christ Methodist Church, Bareilly",
)}`;
const receptionMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Krishna Lawns, Bareilly",
)}`;
const calendarText = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Abel and Anshika//Wedding Invitation//EN",
  "CALSCALE:GREGORIAN",
  "METHOD:PUBLISH",
  "BEGIN:VEVENT",
  "UID:abel-anshika-wedding-20261222@invitation",
  "DTSTAMP:20261203T000000Z",
  "DTSTART;VALUE=DATE:20261222",
  "DTEND;VALUE=DATE:20261223",
  "SUMMARY:Abel and Anshika - Holy Matrimony",
  "LOCATION:Christ Methodist Church, Bareilly",
  "DESCRIPTION:Ceremony at 4:00 PM at Christ Methodist Church, Bareilly.",
  "COMMENT:Reception at 6:00 PM at Krishna Lawns, Bareilly.",
  "END:VEVENT",
  "END:VCALENDAR",
  "",
].join("\r\n");
const calendarHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarText)}`;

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
  component: WeddingInvitation,
});

function WeddingInvitation() {
  const daysToGo = getDaysToWedding();

  return (
    <main aria-label="Abel and Anshika's wedding invitation" className="invitation-page">
      <div className="invitation-stack">
        <PrintedCard cardId="first" className="invitation-card-one" label="The wedding invitation">
          <p className="invitation-memory invitation-line">
            In loving memory of Late Mr. R.A. Frank (Grandfather)
          </p>
          <p className="invitation-family invitation-line">Mrs. Savita &amp; Mr. Amit Frank</p>
          <p className="invitation-copy invitation-line">
            cordially request the honour of your presence at the Holy Matrimony of their beloved son
          </p>

          <CoupleNames first="Abel" primary second="Anshika" />
          <p className="invitation-family-note invitation-line">
            (D/o Mrs. Sunita &amp; Late Mr. Sunil S. Lal)
          </p>
          <p className="invitation-copy invitation-line">
            which by the <span className="invitation-emphasis">GRACE OF GOD</span> will be solemnized on
          </p>

          <div className="date-block invitation-line" aria-label="December 22, 2026">
            <div className="date-side">
              <span>DEC</span>
              <span>2026</span>
            </div>
            <span className="date-number">22</span>
          </div>

          <div className="ceremony-details invitation-line">
            <p>Time: 4:00 PM</p>
            <p>At Christ Methodist Church, Bareilly</p>
          </div>
          <p className="reception-heading invitation-line">Followed by the Reception</p>
          <p className="reception-venue invitation-line">
            VENUE: Krishna Lawns, Bareilly from 6:00 PM onwards
          </p>
          <p className="blessing-script invitation-line">With blessings from</p>
          <p className="invitation-family-note invitation-line">Mrs. B.K. Frank (Grandmother)</p>

          <div className="invitation-links invitation-line">
            <a aria-label="View church location on Google Maps" href={churchMapUrl} rel="noreferrer" target="_blank">
              View location · Church
            </a>
            <a aria-label="View reception location on Google Maps" href={receptionMapUrl} rel="noreferrer" target="_blank">
              View location · Reception
            </a>
            <a download="Abel-and-Anshika-Wedding.ics" href={calendarHref}>
              Add to calendar
            </a>
          </div>
        </PrintedCard>

        <PrintedCard className="invitation-card-two" label="Blessing and the bride's family">
          <p className="invitation-copy invitation-line">
            With the blessings of Almighty God, Mrs. Sunita S. Lal cordially requests the pleasure of your
            presence at the wedding of her daughter
          </p>

          <CoupleNames first="Anshika" second="Abel" />
          <p className="invitation-family-note invitation-line">(S/o Mrs. Savita &amp; Mr. Amit Frank)</p>

          <div className="event-facts invitation-line">
            <div className="event-fact">
              <span className="event-fact-date">DECEMBER 22nd 2026</span>
            </div>
            <div className="event-fact">
              <MapPin aria-hidden="true" className="event-fact-icon" />
              <span>AT CHRIST METHODIST CHURCH, BAREILLY</span>
            </div>
            <div className="event-fact">
              <Clock3 aria-hidden="true" className="event-fact-icon" />
              <span>Time 4:00 PM</span>
            </div>
          </div>

          <p className="reception-heading invitation-line">Followed by the Reception</p>
          <p className="reception-venue invitation-line">
            VENUE: Krishna Lawns, Bareilly from 6:00 PM onwards.
          </p>
          <p className="verse-thought invitation-line">
            May God&apos;s love and blessings be with us, as we embark on this new chapter of our lives together.
          </p>
          <p className="together-script invitation-line">Together in Faith, Forever in Love.</p>
          <p className="countdown invitation-line">
            {daysToGo > 0 ? `${daysToGo} days to go` : daysToGo === 0 ? "Today, we celebrate" : "With gratitude for the day we shared"}
          </p>
        </PrintedCard>

        <PrintedCard className="invitation-card-three" label="Verse, remembrance, and RSVP contacts">
          <blockquote className="scripture invitation-line">
            “For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you,
            plans to give you hope and a future.”
            <cite>Jeremiah 29:11</cite>
          </blockquote>

          <GoldDivider />
          <p className="remembrance-intro invitation-line">
            With grateful hearts, we remember and cherish our beloved.
          </p>
          <div className="memorial-names invitation-line">
            <p>Late Mr. Shyam Lal</p>
            <p>Late Mrs. Rani S. Lal</p>
            <p>Late Mr. Sunil Kumar S. Lal</p>
          </div>
          <GoldDivider />
          <p className="remembrance-note invitation-line">
            Their love, guidance and blessings continue to inspire us always.
          </p>
          <GoldDivider />
          <p className="rsvp-heading invitation-script invitation-line">Kindly RSVP</p>
          <p className="rsvp-contact invitation-line">
            RSVP: Mrs. Sunita S. Lal (<a href="tel:+918979224277">+91 89792 24277</a>) ·{" "}
            <a href="tel:+916399629999">+91 63996 29999</a> ·{" "}
            <a href="tel:+919557384838">+91 95573 84838</a>
          </p>
        </PrintedCard>
      </div>
    </main>
  );
}

function getDaysToWedding() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) return 0;

  const today = Date.UTC(Number(year), Number(month) - 1, Number(day));
  const weddingDay = Date.UTC(2026, 11, 22);
  return Math.ceil((weddingDay - today) / 86_400_000);
}
