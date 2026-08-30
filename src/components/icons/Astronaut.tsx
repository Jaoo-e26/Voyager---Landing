export function Astronaut({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <pattern id="stippleAstronaut" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="2.4" fill="#14130f" />
        </pattern>
        <clipPath id="helmetClip">
          <circle cx="150" cy="55" r="52" />
        </clipPath>
        <clipPath id="suitClip">
          <path d="M100 130C100 100 122 82 150 82C178 82 200 100 200 130L206 230C206 260 190 280 150 280C110 280 94 260 94 230L100 130Z" />
        </clipPath>
      </defs>

      <path
        d="M150 380C170 320 120 260 150 180"
        stroke="#14130f"
        strokeWidth="3"
        strokeDasharray="2 10"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="118" y="110" width="64" height="90" rx="16" fill="#14130f" />
      <path
        d="M100 130C100 100 122 82 150 82C178 82 200 100 200 130L206 230C206 260 190 280 150 280C110 280 94 260 94 230L100 130Z"
        fill="#f4f1e8"
        stroke="#14130f"
        strokeWidth="6"
      />
      <g clipPath="url(#suitClip)">
        <rect x="172" y="82" width="44" height="200" fill="url(#stippleAstronaut)" />
      </g>
      <rect x="126" y="150" width="48" height="34" rx="6" fill="#14130f" />
      <path d="M132 158H168M132 168H168M132 176H160" stroke="#f4f1e8" strokeWidth="2" />
      <circle cx="150" cy="55" r="52" fill="#f4f1e8" stroke="#14130f" strokeWidth="6" />
      <g clipPath="url(#helmetClip)">
        <rect x="172" y="3" width="34" height="104" fill="url(#stippleAstronaut)" />
      </g>
      <circle cx="150" cy="55" r="34" fill="#14130f" />
      <path
        d="M132 40C138 34 162 34 168 40"
        stroke="#f4f1e8"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M104 150C70 170 55 210 60 250"
        stroke="#f4f1e8"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M104 150C70 170 55 210 60 250"
        stroke="#14130f"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="58" cy="256" r="16" fill="#f4f1e8" stroke="#14130f" strokeWidth="6" />
      <path
        d="M196 150C224 160 236 185 226 210"
        stroke="#f4f1e8"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M196 150C224 160 236 185 226 210"
        stroke="#14130f"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="222" cy="214" r="16" fill="#f4f1e8" stroke="#14130f" strokeWidth="6" />
      <path
        d="M118 270C110 310 106 345 116 378"
        stroke="#f4f1e8"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M118 270C110 310 106 345 116 378"
        stroke="#14130f"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M182 270C192 305 198 340 190 376"
        stroke="#f4f1e8"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M182 270C192 305 198 340 190 376"
        stroke="#14130f"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="114" cy="386" rx="20" ry="12" fill="#14130f" />
      <ellipse cx="192" cy="384" rx="20" ry="12" fill="#14130f" />
    </svg>
  );
}