export function ClinicMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="14" fill="#0f6e62" />
      <path
        d="M10 17.5c2.6 7 17.4 7 20 0"
        fill="none"
        stroke="#f4fbf8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16.5" r="1.4" fill="#f7c7b8" />
      <circle cx="24" cy="16.5" r="1.4" fill="#f7c7b8" />
    </svg>
  );
}
