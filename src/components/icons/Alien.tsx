export function Alien({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <pattern id="stippleAlien" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="2.4" fill="#14130f" />
        </pattern>
        <clipPath id="alienHeadClip">
          <path d="M110 20C70 20 46 55 46 95C46 125 60 145 78 158L70 175H150L142 158C160 145 174 125 174 95C174 55 150 20 110 20Z" />
        </clipPath>
        <clipPath id="alienBodyClip">
          <path d="M70 175H150L162 260C162 285 138 305 110 305C82 305 58 285 58 260L70 175Z" />
        </clipPath>
      </defs>

      <path
        d="M110 20C70 20 46 55 46 95C46 125 60 145 78 158L70 175H150L142 158C160 145 174 125 174 95C174 55 150 20 110 20Z"
        fill="#f4f1e8"
        stroke="#14130f"
        strokeWidth="6"
      />
      <g clipPath="url(#alienHeadClip)">
        <rect x="128" y="10" width="56" height="160" fill="url(#stippleAlien)" />
      </g>

      <ellipse cx="82" cy="95" rx="20" ry="28" fill="#14130f" transform="rotate(-12 82 95)" />
      <ellipse cx="140" cy="95" rx="20" ry="28" fill="#14130f" transform="rotate(12 140 95)" />
      <circle cx="88" cy="88" r="4" fill="#f4f1e8" />
      <circle cx="146" cy="88" r="4" fill="#f4f1e8" />

      <path
        d="M70 175H150L162 260C162 285 138 305 110 305C82 305 58 285 58 260L70 175Z"
        fill="#f4f1e8"
        stroke="#14130f"
        strokeWidth="6"
      />
      <g clipPath="url(#alienBodyClip)">
        <rect x="130" y="170" width="45" height="140" fill="url(#stippleAlien)" />
      </g>

      <path d="M78 180H142" stroke="#14130f" strokeWidth="4" />
      <path d="M74 195H146" stroke="#14130f" strokeWidth="3" />
      <path
        d="M72 205C40 195 15 160 8 120"
        stroke="#14130f"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="8" cy="115" r="9" fill="#f4f1e8" stroke="#14130f" strokeWidth="5" />
      <path
        d="M148 210C170 220 182 245 180 270"
        stroke="#14130f"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="181" cy="276" r="9" fill="#f4f1e8" stroke="#14130f" strokeWidth="5" />
    </svg>
  );
}