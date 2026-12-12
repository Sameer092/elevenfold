interface LogoProps {
  size?: number
  withWordmark?: boolean
  /** extra classes for the wordmark, e.g. "hidden sm:inline" to show only the crest on phones */
  wordmarkClassName?: string
  className?: string
}

/**
 * Elevenfold logo — a lime crest folded down the middle, with a ball over two
 * rising chevrons: the XI built up one pick at a time.
 */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="efGrad" x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e2ff8f" />
          <stop offset="0.45" stopColor="#c6ff3f" />
          <stop offset="1" stopColor="#9fe000" />
        </linearGradient>
      </defs>
      {/* crest */}
      <path
        d="M32 3.5 54.5 10.5V30c0 15.5-10 24.8-22.5 30.5C19.5 54.8 9.5 45.5 9.5 30V10.5L32 3.5Z"
        fill="url(#efGrad)"
      />
      {/* the fold: right half a shade darker */}
      <path
        d="M32 3.5 54.5 10.5V30c0 15.5-10 24.8-22.5 30.5V3.5Z"
        fill="#05130c"
        fillOpacity="0.13"
      />
      {/* ball over two rising chevrons */}
      <circle cx="32" cy="16.5" r="3.6" fill="#05130c" />
      <path
        d="M20.5 34.5 32 25l11.5 9.5"
        stroke="#05130c"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 46 32 36.5 43.5 46"
        stroke="#05130c"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.55"
      />
    </svg>
  )
}

export default function Logo({
  size = 40,
  withWordmark = true,
  wordmarkClassName = '',
  className = '',
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {withWordmark && (
        <span
          className={`font-display font-bold tracking-tight text-chalk ${wordmarkClassName}`}
          style={{ fontSize: size * 0.62 }}
        >
          Eleven<span className="text-lime">fold</span>
        </span>
      )}
    </span>
  )
}
