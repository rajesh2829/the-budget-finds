import { useId } from "react";
import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
  size?: "header" | "compact" | "footer";
  eager?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<"header" | "compact" | "footer", string> = {
  header: "h-11 min-[375px]:h-12 sm:h-[54px] w-auto",
  compact: "h-12 w-auto",
  footer: "h-16 sm:h-[76px] lg:h-[84px] w-auto",
};

export function BrandLogo({
  tone = "dark",
  compact = false,
  size,
  eager = false,
  className = "",
}: BrandLogoProps) {
  const rawId = useId();
  const filterId = `tbf-logo-light-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const resolvedSize = size ?? (compact ? "compact" : "header");
  const isLightInk = tone === "light";

  return (
    <Link
      href="/"
      aria-label="The Budget Finds — Home"
      className={`inline-flex items-center select-none shrink-0 leading-none ${className}`}
    >
      {isLightInk && (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          className="absolute w-0 h-0 overflow-hidden pointer-events-none"
        >
          <defs>
            <filter
              id={filterId}
              colorInterpolationFilters="sRGB"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
            >
              {/* Select dark neutral ink (black T, frame, text) while excluding green & yellow */}
              <feColorMatrix
                in="SourceGraphic"
                type="matrix"
                values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        -1.2 -1.6 -1.2 0 1"
                result="darkWeight"
              />
              <feComponentTransfer in="darkWeight" result="darkMaskRaw">
                <feFuncA type="table" tableValues="0 0 0 0.2 0.85 1 1" />
              </feComponentTransfer>
              {/* Preserve exact anti-aliased alpha from original PNG */}
              <feComposite
                in="darkMaskRaw"
                in2="SourceAlpha"
                operator="in"
                result="darkMask"
              />
              <feFlood floodColor="#F7F5F0" result="ivory" />
              <feComposite
                in="ivory"
                in2="darkMask"
                operator="in"
                result="ivoryInk"
              />
              <feComposite in="ivoryInk" in2="SourceGraphic" operator="over" />
            </filter>
          </defs>
        </svg>
      )}
      <Image
        src="/images/logo2.png"
        alt="The Budget Finds"
        width={457}
        height={265}
        unoptimized
        loading={eager ? "eager" : undefined}
        className={`${SIZE_CLASSES[resolvedSize]} object-contain block`}
        style={isLightInk ? { filter: `url(#${filterId})` } : undefined}
      />
    </Link>
  );
}
