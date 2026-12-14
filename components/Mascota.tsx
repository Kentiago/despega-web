type Props = { size?: number };

export default function Mascota({ size = 120 }: Props) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 120 90" role="img" aria-label="Zumbi, la mascota de Despega">
      <g stroke="#14213D" strokeWidth="5" fill="none">
        <line x1="30" y1="35" x2="14" y2="16" />
        <line x1="90" y1="35" x2="106" y2="16" />
        <ellipse cx="14" cy="14" rx="14" ry="5" fill="#BFD6FB" />
        <ellipse cx="106" cy="14" rx="14" ry="5" fill="#BFD6FB" />
      </g>
      <rect x="26" y="28" width="68" height="50" rx="24" fill="#FFC83D" stroke="#14213D" strokeWidth="5" />
      <circle cx="48" cy="50" r="8" fill="#fff" stroke="#14213D" strokeWidth="4" />
      <circle cx="72" cy="50" r="8" fill="#fff" stroke="#14213D" strokeWidth="4" />
      <circle cx="49" cy="51" r="3" fill="#14213D" />
      <circle cx="73" cy="51" r="3" fill="#14213D" />
      <path d="M50 66 Q60 72 70 66" stroke="#14213D" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}