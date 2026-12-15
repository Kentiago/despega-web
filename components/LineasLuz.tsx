export default function LineasLuz() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="luz" x1="0" x2="1">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0" />
          <stop offset="0.5" stopColor="#67E8F9" />
          <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
        <filter id="brillo">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g fill="none" stroke="url(#luz)" strokeWidth="2">
        <path d="M-50 520 C 300 420, 600 600, 1250 180" filter="url(#brillo)" />
        <path d="M-50 520 C 300 420, 600 600, 1250 180" />
        <path d="M-50 580 C 400 480, 700 560, 1250 260" opacity="0.6" />
        <path d="M200 650 C 500 400, 900 450, 1250 80" opacity="0.4" />
      </g>
    </svg>
  );
}