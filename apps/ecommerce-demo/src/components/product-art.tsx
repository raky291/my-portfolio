import type { ReactNode } from "react";
import type { ArtId } from "@/content/shop";

const bags = {
  "bag-chiapas": {
    body: "#F4EADC",
    fold: "#1C3A30",
    label: "#234237",
    ink: "#F4EADC",
    accent: "#D8A15A",
    title: "Chiapas",
    line: "Montebello",
  },
  "bag-oaxaca": {
    body: "#F7F0E6",
    fold: "#6E2E1C",
    label: "#9A3412",
    ink: "#FBF6EE",
    accent: "#E2A23B",
    title: "Oaxaca",
    line: "Pluma",
  },
  "bag-veracruz": {
    body: "#F4EADC",
    fold: "#3B2418",
    label: "#E2A23B",
    ink: "#1C100B",
    accent: "#3B2418",
    title: "Veracruz",
    line: "Coatepec",
  },
  "bag-blend": {
    body: "#5C3826",
    fold: "#3B2418",
    label: "#FBF6EE",
    ink: "#1C100B",
    accent: "#D4653A",
    title: "Casa",
    line: "Blend",
  },
  "bag-dark": {
    body: "#24150E",
    fold: "#1C100B",
    label: "#D4653A",
    ink: "#1C100B",
    accent: "#E2A23B",
    title: "Noche",
    line: "Veracruz",
  },
} as const;

export function ProductArt({ art }: { art: ArtId }) {
  if (art in bags) {
    return <CoffeeBag skin={bags[art as keyof typeof bags]} />;
  }

  if (art === "dripper") {
    return <DripperArt />;
  }

  if (art === "press") {
    return <PressArt />;
  }

  if (art === "filters") {
    return <FiltersArt />;
  }

  if (art === "tasting-kit") {
    return <TastingKitArt />;
  }

  return <MorningComboArt />;
}

function CoffeeBag({
  skin,
}: {
  skin: { body: string; fold: string; label: string; ink: string; accent: string; title: string; line: string };
}) {
  return (
    <svg viewBox="0 0 280 360" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="360" fill="#E7D8C4" />
      <ellipse cx="140" cy="332" rx="74" ry="10" fill="#1C100B" opacity="0.12" />
      <path d="M86 86h108l24 22v168c0 22-20 40-46 46l-32 10-32-10c-26-6-46-24-46-46V108z" fill={skin.body} />
      <path d="M194 108v168c0 22-20 40-46 46l18-6c26-6 46-24 46-46V108z" fill="#1C100B" opacity="0.08" />
      <path d="M98 86h84l-14-30H112z" fill={skin.fold} />
      <rect x="118" y="62" width="44" height="7" fill={skin.accent} />
      <circle cx="176" cy="118" r="11" fill={skin.accent} />
      <circle cx="176" cy="118" r="4" fill={skin.body} />
      <rect x="98" y="146" width="84" height="132" fill={skin.label} />
      <ellipse cx="140" cy="184" rx="15" ry="21" fill={skin.accent} />
      <path d="M140 166c6 10 6 26 0 36" fill="none" stroke={skin.ink} strokeWidth="1.6" />
      <text x="140" y="230" textAnchor="middle" fill={skin.ink} fontFamily="Georgia, serif" fontSize="16">
        {skin.title}
      </text>
      <text x="140" y="250" textAnchor="middle" fill={skin.ink} fontFamily="Georgia, serif" fontSize="12">
        {skin.line}
      </text>
    </svg>
  );
}

function Scene({ children, wash }: { children: ReactNode; wash: string }) {
  return (
    <svg viewBox="0 0 280 360" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="360" fill={wash} />
      {children}
    </svg>
  );
}

function DripperArt() {
  return (
    <Scene wash="#F4EADC">
      <ellipse cx="140" cy="300" rx="70" ry="10" fill="#1C100B" opacity="0.1" />
      <path d="M92 214h96l-14 78H106z" fill="#FBF6EE" stroke="#1C100B" strokeWidth="3" />
      <path d="M118 214c8 28 36 28 44 0" fill="#5C3826" opacity="0.85" />
      <path d="M104 168l72 8-16 38H120z" fill="#FBF6EE" stroke="#1C100B" strokeWidth="3" />
      <path d="M124 176l40 4-8 22h-24z" fill="#E7D8C4" />
      <path d="M168 150c22 8 28 28 18 40" fill="none" stroke="#D4653A" strokeWidth="3" />
      <circle cx="196" cy="132" r="16" fill="#E2A23B" />
      <path d="M140 132v28" stroke="#1C100B" strokeWidth="3" />
      <circle cx="140" cy="126" r="6" fill="#1C100B" />
    </Scene>
  );
}

function PressArt() {
  return (
    <Scene wash="#E7D8C4">
      <ellipse cx="140" cy="312" rx="64" ry="10" fill="#1C100B" opacity="0.12" />
      <rect x="96" y="118" width="88" height="168" fill="#FBF6EE" stroke="#1C100B" strokeWidth="3" />
      <rect x="104" y="176" width="72" height="98" fill="#5C3826" />
      <rect x="88" y="108" width="104" height="16" fill="#C9B49A" stroke="#1C100B" strokeWidth="3" />
      <rect x="132" y="64" width="16" height="52" fill="#1C100B" />
      <rect x="118" y="48" width="44" height="18" fill="#D4653A" stroke="#1C100B" strokeWidth="3" />
      <path d="M104 168h72" stroke="#E2A23B" strokeWidth="4" />
      <path d="M92 250h96" stroke="#1C100B" strokeWidth="4" />
    </Scene>
  );
}

function FiltersArt() {
  return (
    <Scene wash="#FBF6EE">
      <ellipse cx="140" cy="286" rx="78" ry="12" fill="#1C100B" opacity="0.08" />
      <path d="M78 210h124l-22 62H100z" fill="#F4EADC" stroke="#1C100B" strokeWidth="3" />
      <path d="M90 188h100l-16 28H106z" fill="#E7D8C4" stroke="#1C100B" strokeWidth="3" />
      <path d="M102 164h76l-12 28H114z" fill="#FBF6EE" stroke="#1C100B" strokeWidth="3" />
      <path d="M116 142h48l-8 24h-32z" fill="#F4EADC" stroke="#1C100B" strokeWidth="3" />
      <circle cx="196" cy="120" r="22" fill="#234237" />
      <path d="M188 120h16M196 112v16" stroke="#F4EADC" strokeWidth="3" />
    </Scene>
  );
}

function TastingKitArt() {
  return (
    <Scene wash="#F4EADC">
      <path d="M48 168h184l20 132H40z" fill="#5C3826" />
      <path d="M48 168l92-36 92 36" fill="none" stroke="#E2A23B" strokeWidth="4" />
      <rect x="78" y="188" width="36" height="78" fill="#234237" />
      <rect x="122" y="188" width="36" height="78" fill="#9A3412" />
      <rect x="166" y="188" width="36" height="78" fill="#E2A23B" />
      <path d="M86 214h20M130 214h20M174 214h20" stroke="#FBF6EE" strokeWidth="3" />
    </Scene>
  );
}

function MorningComboArt() {
  return (
    <Scene wash="#FBF6EE">
      <ellipse cx="150" cy="300" rx="86" ry="12" fill="#1C100B" opacity="0.1" />
      <path d="M58 132h78l16 18v112c0 14-12 26-28 30l-22 6-22-6c-16-4-28-16-28-30V150z" fill="#F4EADC" stroke="#1C100B" strokeWidth="3" />
      <rect x="78" y="176" width="42" height="58" fill="#1C100B" />
      <path d="M168 168h52a28 28 0 0 1 0 56h-10v28H168z" fill="#F4EADC" stroke="#1C100B" strokeWidth="3" />
      <path d="M220 180a16 16 0 0 1 0 32" fill="none" stroke="#1C100B" strokeWidth="3" />
      <path d="M180 196h28" stroke="#D4653A" strokeWidth="4" />
      <path d="M186 150c6-16 22-16 28 0" fill="none" stroke="#6B5143" strokeWidth="3" />
    </Scene>
  );
}
