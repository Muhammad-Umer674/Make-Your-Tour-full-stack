/**
 * Make Your Tour (Pvt) Limited — Official Logo SVG
 * Three mountain peaks forming an "M" shape, faithfully
 * recreated from the uploaded brand logo.
 */

type LogoMarkProps = {
  /** Fill colour for the peaks. Default: white */
  peakColor?: string;
  /** Overall size of the mark in pixels. Default: 48 */
  size?: number;
  className?: string;
};

/** Just the triple-mountain mark, no text — use inside dark backgrounds */
export function LogoMark({ peakColor = "white", size = 48, className = "" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 100 70"
      fill="none"
      width={size}
      height={Math.round(size * 0.7)}
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/*
        The three-peak "M" shape:
          Left outer peak  ← large
          Centre peak      ← tallest
          Right outer peak ← large (mirror of left)

        All strokes are thick (~8 units) with rounded joins.
      */}

      {/* Left outer mountain */}
      <path
        d="M 2 64 L 24 14 L 37 36"
        stroke={peakColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Left outer mountain — right leg */}
      <path
        d="M 37 36 L 50 64"
        stroke={peakColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Centre (tallest) mountain */}
      <path
        d="M 24 64 L 50 4 L 76 64"
        stroke={peakColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Right outer mountain */}
      <path
        d="M 63 36 L 76 14 L 98 64"
        stroke={peakColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Right outer mountain — left leg */}
      <path
        d="M 50 64 L 63 36"
        stroke={peakColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

type FullLogoProps = {
  /** Colour scheme. "dark" = green bg, white peaks (header). "light" = white bg, green peaks. "white" = transparent bg, white everything (footer). */
  variant?: "dark" | "light" | "white";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
};

export function FullLogo({ variant = "dark", size = "md", showTagline = true, className = "" }: FullLogoProps) {
  const sizes = {
    sm: { badge: 40, text: "text-[15px]", sub: "text-[9px]", mark: 26 },
    md: { badge: 48, text: "text-[17px]", sub: "text-[10px]", mark: 32 },
    lg: { badge: 56, text: "text-xl",     sub: "text-[11px]", mark: 38 },
  }[size];

  const bg =
    variant === "dark"  ? "bg-[#0f3d2e]" :
    variant === "white" ? "bg-white/10"  :
                          "bg-white";
  const peakColor =
    variant === "light" ? "#0f3d2e" : "white";
  const brandColor =
    variant === "light" ? "text-[#0f3d2e]" : "text-white";
  const subColor =
    variant === "light" ? "text-[#8a6f4d]" : "text-[#c9a45c]";

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {/* Badge */}
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl ${bg} shadow-md`}
        style={{ width: sizes.badge, height: sizes.badge }}
      >
        <LogoMark peakColor={peakColor} size={sizes.mark} />
      </span>

      {/* Wordmark */}
      <span>
        <span className={`block font-display font-extrabold leading-tight tracking-tight ${sizes.text} ${brandColor}`}>
          Make Your Tour
        </span>
        {showTagline && (
          <span className={`flex items-center gap-1.5 font-bold uppercase tracking-[0.28em] ${sizes.sub} ${subColor}`}>
            <span className="h-1 w-1 rounded-full bg-[#c9a45c]" />
            Pvt Ltd
          </span>
        )}
      </span>
    </span>
  );
}

/** Standalone favicon-safe square logo (dark bg + white peaks) */
export function FaviconLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="20" fill="#0f3d2e" />
      {/* Scale the M-mark to fill the square nicely */}
      <g transform="translate(8, 15) scale(0.84)">
        {/* Left mountain */}
        <path d="M 2 64 L 24 14 L 37 36" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 37 36 L 50 64" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Centre mountain */}
        <path d="M 24 64 L 50 4 L 76 64" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Right mountain */}
        <path d="M 63 36 L 76 14 L 98 64" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 50 64 L 63 36" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}
