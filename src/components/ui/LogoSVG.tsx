export function LogoSVG({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className} preserveAspectRatio="xMidYMid meet"
    >
      {/* Upper chevron */}
      <path d="M13 57 L50 17 L87 57 L76 57 L50 33 L24 57 Z" fill="#4361EE" />
      {/* Left connector */}
      <rect x="13" y="57" width="11" height="14" fill="#4361EE" />
      {/* Lower chevron body */}
      <path d="M24 71 L50 50 L76 71 L76 88 L50 88 L13 88 L13 71 Z" fill="#4361EE" />
      {/* Orange dot */}
      <circle cx="84" cy="34" r="8.5" fill="#FFB347" />
      {/* Cyan accent bar */}
      <rect x="9" y="74" width="7" height="22" fill="#4DD9E5" />
    </svg>
  );
}
