interface LionCrestProps {
  className?: string;
}

export function LionCrest({ className = "h-8 w-8" }: LionCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Royal Crown */}
      <path
        d="M19 18L22 9L28 14L32 7L36 14L42 9L45 18H19Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <rect x="20" y="18.5" width="24" height="3" rx="1" fill="currentColor" />

      {/* Outer Mane Shield */}
      <path
        d="M32 23C22.5 23 15 30 15 39.5C15 47.5 22 54.5 32 58C42 54.5 49 47.5 49 39.5C49 30 41.5 23 32 23Z"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Mane Facets */}
      <path
        d="M17 34L12 31L15 41L11 44L17 48M47 34L52 31L49 41L53 44L47 48"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Lion Face */}
      <path
        d="M25 34L28 32L32 34L36 32L39 34L38 43L32 48L26 43L25 34Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Eyes & Nose */}
      <circle cx="28.5" cy="37" r="1.2" fill="currentColor" />
      <circle cx="35.5" cy="37" r="1.2" fill="currentColor" />
      <path
        d="M30 41.5H34L32 43.8L30 41.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
