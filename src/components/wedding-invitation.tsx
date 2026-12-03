import type { ReactNode } from "react";

type PrintedCardProps = {
  children: ReactNode;
  className?: string;
  cardId?: string;
  label: string;
};

export function PrintedCard({ children, className, cardId, label }: PrintedCardProps) {
  return (
    <section
      aria-label={label}
      className={`printed-card${className ? ` ${className}` : ""}`}
      data-invitation-card={cardId}
    >
      <FloralCorner position="top-right" />
      <FloralCorner position="bottom-left" />
      <div className="printed-card-content">{children}</div>
    </section>
  );
}

function FloralCorner({ position }: { position: "top-right" | "bottom-left" }) {
  return (
    <svg
      aria-hidden="true"
      className={`floral-corner floral-corner-${position}`}
      focusable="false"
      viewBox="0 0 180 160"
    >
      <path d="M22 135C52 110 74 87 111 47c15-16 31-25 55-32" fill="none" stroke="var(--sage-leaf)" strokeWidth="3" />
      <path d="M44 118c-21-19-29-39-22-58 20 7 31 25 22 58Zm18-18c-2-26 7-45 25-55 10 20 1 40-25 55Zm25-28c-1-22 8-38 25-45 8 18 0 34-25 45Zm24-24c5-18 17-28 33-29 2 15-10 27-33 29Zm-43 50c19-20 40-27 60-19-8 22-27 29-60 19Z" fill="var(--sage-leaf)" opacity="0.74" />
      <path d="M43 115c-10-14-15-29-15-43m36 26c4-17 11-31 22-42m19-8c4-13 12-24 23-32m-54 57c16-10 31-15 47-15" fill="none" stroke="var(--sage-vein)" strokeWidth="1.5" opacity="0.7" />

      <g transform="translate(127 47)">
        <ellipse cx="0" cy="-20" rx="13" ry="23" fill="var(--floral-blush)" transform="rotate(-8)" />
        <ellipse cx="18" cy="-8" rx="13" ry="22" fill="var(--floral-red)" transform="rotate(40 18 -8)" />
        <ellipse cx="15" cy="13" rx="14" ry="22" fill="var(--deep-wine)" transform="rotate(78 15 13)" />
        <ellipse cx="-7" cy="18" rx="13" ry="22" fill="var(--floral-blush)" transform="rotate(126 -7 18)" />
        <ellipse cx="-20" cy="1" rx="13" ry="22" fill="var(--floral-red)" transform="rotate(162 -20 1)" />
        <ellipse cx="-15" cy="-16" rx="12" ry="20" fill="var(--deep-wine)" transform="rotate(210 -15 -16)" />
        <circle cx="0" cy="0" r="11" fill="var(--antique-gold)" opacity="0.72" />
        <path d="M-5 1c2-7 9-9 12-3 3 6-1 12-7 12-5 0-8-4-7-8" fill="none" stroke="var(--floral-blush)" strokeWidth="3" opacity="0.8" />
      </g>

      <g transform="translate(92 92) scale(.66)">
        <ellipse cx="0" cy="-19" rx="13" ry="22" fill="var(--floral-blush)" transform="rotate(-8)" />
        <ellipse cx="17" cy="-7" rx="13" ry="21" fill="var(--deep-wine)" transform="rotate(40 17 -7)" />
        <ellipse cx="14" cy="13" rx="13" ry="21" fill="var(--floral-red)" transform="rotate(78 14 13)" />
        <ellipse cx="-7" cy="17" rx="12" ry="20" fill="var(--deep-wine)" transform="rotate(126 -7 17)" />
        <ellipse cx="-19" cy="1" rx="12" ry="20" fill="var(--floral-blush)" transform="rotate(162 -19 1)" />
        <ellipse cx="-14" cy="-15" rx="12" ry="19" fill="var(--floral-red)" transform="rotate(210 -14 -15)" />
        <circle cx="0" cy="0" r="10" fill="var(--antique-gold)" opacity="0.72" />
      </g>

      <g transform="translate(157 111) scale(.48)">
        <ellipse cx="0" cy="-20" rx="13" ry="22" fill="var(--floral-blush)" transform="rotate(-8)" />
        <ellipse cx="18" cy="-8" rx="13" ry="22" fill="var(--floral-red)" transform="rotate(40 18 -8)" />
        <ellipse cx="15" cy="13" rx="14" ry="22" fill="var(--deep-wine)" transform="rotate(78 15 13)" />
        <ellipse cx="-7" cy="18" rx="13" ry="22" fill="var(--floral-blush)" transform="rotate(126 -7 18)" />
        <ellipse cx="-20" cy="1" rx="13" ry="22" fill="var(--floral-red)" transform="rotate(162 -20 1)" />
        <ellipse cx="-15" cy="-16" rx="12" ry="20" fill="var(--deep-wine)" transform="rotate(210 -15 -16)" />
        <circle cx="0" cy="0" r="11" fill="var(--antique-gold)" opacity="0.72" />
      </g>

      <path d="M109 56c5-5 10-9 15-12m-48 54c5-4 9-8 13-13m59 31c3-4 6-8 9-12" fill="none" stroke="var(--floral-blush)" strokeWidth="2" opacity="0.8" />
    </svg>
  );
}

export function CoupleNames({
  first,
  second,
  primary = false,
}: {
  first: string;
  second: string;
  primary?: boolean;
}) {
  return (
    <div className="couple-names invitation-line">
      {primary ? (
        <h1 className="invitation-script invitation-name">{first}</h1>
      ) : (
        <p className="invitation-script invitation-name">{first}</p>
      )}
      <span className="invitation-connector">with</span>
      <p className="invitation-script invitation-name">{second}</p>
    </div>
  );
}

export function GoldDivider() {
  return (
    <div aria-hidden="true" className="gold-divider invitation-line">
      <span />
    </div>
  );
}