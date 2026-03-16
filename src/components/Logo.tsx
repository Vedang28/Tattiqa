export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Tattiqa logo"
    >
      {/* Stylized T mark */}
      <g>
        {/* Horizontal stroke of T with gradient */}
        <path
          d="M4 8 C4 8, 16 4, 28 6 C32 7, 34 9, 32 11 C30 13, 18 11, 4 8Z"
          fill="url(#tGrad1)"
        />
        {/* Vertical stroke of T — elegant curve */}
        <path
          d="M16 9 C16 9, 15 16, 16 24 C16.5 28, 18 32, 20 34 C21 35, 22 35, 22 34 C22 32, 19 28, 18.5 24 C18 20, 18 14, 18 9"
          fill="url(#tGrad2)"
        />
        {/* Accent dot */}
        <circle cx="24" cy="34" r="2" fill="#AF52DE" />
      </g>

      {/* Wordmark */}
      <text
        x="42"
        y="28"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="600"
        fontSize="22"
        fill="#111111"
        letterSpacing="-0.5"
      >
        Tattiqa
      </text>

      <defs>
        <linearGradient id="tGrad1" x1="4" y1="8" x2="34" y2="8">
          <stop stopColor="#4CD964" />
          <stop offset="0.5" stopColor="#5AC8FA" />
          <stop offset="1" stopColor="#AF52DE" />
        </linearGradient>
        <linearGradient id="tGrad2" x1="16" y1="9" x2="22" y2="34">
          <stop stopColor="#FF9500" />
          <stop offset="0.5" stopColor="#FF3B30" />
          <stop offset="1" stopColor="#AF52DE" />
        </linearGradient>
      </defs>
    </svg>
  );
}
