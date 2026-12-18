type PortraitId = "mariana" | "emiliano" | "regina";

const skins: Record<PortraitId, string> = {
  mariana: "#e7b48f",
  emiliano: "#f0c7a4",
  regina: "#c4845a",
};

export function SpecialistPortrait({ id }: { id: PortraitId }) {
  const skin = skins[id];

  return (
    <svg viewBox="0 0 160 160" className="h-full w-full" aria-hidden="true">
      <circle cx="80" cy="80" r="80" fill={id === "emiliano" ? "#d8f3ea" : id === "regina" ? "#ffe7d8" : "#e7f6f1"} />
      <path d="M18 150c10-34 32-48 62-48s52 14 62 48" fill="#0f6e62" />
      <path d="M58 104h44c4 0 8 6 6 12H52c-2-6 2-12 6-12Z" fill={skin} />
      <ellipse cx="80" cy="78" rx="32" ry="36" fill={skin} />
      {id === "mariana" ? (
        <path
          d="M46 78c2-30 16-46 34-46 20 0 34 16 36 42-6-16-18-24-36-22-16 2-28 10-34 26Z"
          fill="#3a2418"
        />
      ) : null}
      {id === "emiliano" ? (
        <path d="M50 70c2-28 16-40 30-40s28 12 32 36c-8-10-18-14-32-14s-24 6-30 18Z" fill="#2a211c" />
      ) : null}
      {id === "regina" ? (
        <>
          <path d="M52 72c0-26 14-42 28-42 16 0 30 14 32 36-10-8-20-12-32-10-12 1-22 8-28 16Z" fill="#1c120e" />
          <circle cx="80" cy="34" r="14" fill="#1c120e" />
        </>
      ) : null}
      <circle cx="68" cy="78" r="2.3" fill="#2b2118" />
      <circle cx="92" cy="78" r="2.3" fill="#2b2118" />
      <path
        d="M70 94c4 4 16 4 20 0"
        fill="none"
        stroke="#8a4034"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {id === "emiliano" ? (
        <g fill="none" stroke="#12312c" strokeWidth="2">
          <circle cx="68" cy="78" r="8" />
          <circle cx="92" cy="78" r="8" />
          <path d="M76 78h8" />
        </g>
      ) : null}
      {id === "mariana" ? <circle cx="112" cy="90" r="3" fill="#b33b22" /> : null}
      {id === "regina" ? <circle cx="110" cy="88" r="3.5" fill="#a16207" /> : null}
    </svg>
  );
}
