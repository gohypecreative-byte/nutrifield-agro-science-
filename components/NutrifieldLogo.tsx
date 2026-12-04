import React from "react";

export function NutrifieldLogo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        width="164"
        height="48"
        viewBox="0 0 260 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Nutrifield Agro Science"
      >
        <defs>
          <linearGradient id="nf-blue" x1="0" y1="26" x2="0" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#18C6FF" />
            <stop offset="100%" stopColor="#0073E6" />
          </linearGradient>
          <linearGradient id="nf-green" x1="0" y1="22" x2="0" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C8F028" />
            <stop offset="100%" stopColor="#65B812" />
          </linearGradient>
          <linearGradient id="nf-leaf" x1="115" y1="4" x2="148" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6F538" />
            <stop offset="100%" stopColor="#52A814" />
          </linearGradient>
        </defs>

        {/* Twin Leaves above the 'i' */}
        <path
          d="M126 25C122 14 112 6 98 5C101 16 111 24 126 25Z"
          fill="url(#nf-leaf)"
        />
        <path
          d="M126 25C129 15 139 9 151 9C148 18 139 24 126 25Z"
          fill="url(#nf-leaf)"
        />

        {/* Wordmark: Nutri (Blue) + field (Lime Green) */}
        <text
          x="4"
          y="61"
          fontFamily="'DM Sans', 'Trebuchet MS', Arial, sans-serif"
          fontSize="46"
          fontWeight="800"
          letterSpacing="-1.2"
        >
          <tspan fill="url(#nf-blue)">Nutri</tspan>
          <tspan fill="url(#nf-green)">field</tspan>
        </text>

        {/* Subtle Agro Science subtitle */}
        <text
          x="6"
          y="74"
          fontFamily="'DM Sans', Arial, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="2.2"
          fill={light ? "#DCE7D5" : "#14532D"}
        >
          AGRO SCIENCE
        </text>
      </svg>
    </span>
  );
}
