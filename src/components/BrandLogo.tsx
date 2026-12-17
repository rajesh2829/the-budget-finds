import Link from "next/link";

interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const textColor = tone === "light" ? "text-[#F7F5F0]" : "text-[#101010]";
  const subColor = tone === "light" ? "text-[#C6A66B]" : "text-[#929292]";
  const strokeColor = tone === "light" ? "#C6A66B" : "#101010";
  const accentColor = "#C6A66B";

  return (
    <Link
      href="/"
      aria-label="The Budget Finds — Home"
      className={`group inline-flex items-center gap-3 select-none ${className}`}
    >
      {/* Minimalist Horological Dial Emblem */}
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 group-hover:rotate-12"
      >
        <circle
          cx="18"
          cy="18"
          r="15.5"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <circle
          cx="18"
          cy="18"
          r="12.5"
          stroke={accentColor}
          strokeWidth="0.65"
          strokeOpacity="0.7"
        />
        {/* 12, 3, 6, 9 indices */}
        <line x1="18" y1="3.5" x2="18" y2="6.2" stroke={accentColor} strokeWidth="1.2" />
        <line x1="32.5" y1="18" x2="29.8" y2="18" stroke={accentColor} strokeWidth="1.2" />
        <line x1="18" y1="32.5" x2="18" y2="29.8" stroke={accentColor} strokeWidth="1.2" />
        <line x1="3.5" y1="18" x2="6.2" y2="18" stroke={accentColor} strokeWidth="1.2" />
        {/* Hands at 10:10 */}
        <line
          x1="18"
          y1="18"
          x2="13.2"
          y2="12.5"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        <line
          x1="18"
          y1="18"
          x2="24.2"
          y2="13.5"
          stroke={accentColor}
          strokeWidth="1.1"
          strokeLinecap="square"
        />
        <circle cx="18" cy="18" r="1.4" fill={accentColor} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.18em] uppercase font-medium ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          } ${textColor}`}
        >
          The Budget Finds
        </span>
        <span
          className={`text-[9px] sm:text-[10px] tracking-[0.34em] uppercase mt-1 font-medium ${subColor}`}
        >
          Dubai · Timepieces
        </span>
      </div>
    </Link>
  );
}

