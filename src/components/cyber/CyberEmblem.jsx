"use client";

export default function CyberEmblem({ className = "h-12 w-12" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="emblemGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF3B52" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#FF1E38" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="50" cy="50" r="44" fill="url(#emblemGlow)" opacity="0.25" />

      {/* Outer broken tactical ring */}
      <circle
        cx="50"
        cy="50"
        r="39"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="16 8"
        opacity="0.7"
      />

      {/* Bio-cyber tri-arc emblem matching the glowing red symbol */}
      <g fill="currentColor">
        {/* Top arc blade */}
        <path d="M50 14C38 14 29 22 28 32C34 26 42 24 50 24C58 24 66 26 72 32C71 22 62 14 50 14Z" />
        {/* Bottom-left arc blade */}
        <path d="M18.8 68C24.8 78.4 36.2 82.2 45.4 78.1C37.2 76 31.4 70.1 27.4 63.1C23.4 56.2 21.1 48.2 23.3 40C15.1 45.9 12.8 57.6 18.8 68Z" />
        {/* Bottom-right arc blade */}
        <path d="M81.2 68C87.2 57.6 84.9 45.9 76.7 40C78.9 48.2 76.6 56.2 72.6 63.1C68.6 70.1 62.8 76 54.6 78.1C63.8 82.2 75.2 78.4 81.2 68Z" />
      </g>

      {/* Inner core ring & center dot */}
      <circle
        cx="50"
        cy="50"
        r="15"
        stroke="currentColor"
        strokeWidth="3.2"
        opacity="0.92"
      />
      <circle cx="50" cy="50" r="5.5" fill="#38BDF8" />
    </svg>
  );
}
