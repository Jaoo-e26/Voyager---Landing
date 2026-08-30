export function RingedPlanet({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M60 190C40 100 130 20 230 30C330 40 400 110 390 210C380 310 300 390 200 385C100 380 80 280 60 190Z"
        fill="#14130f"
      />
      <g stroke="#f4f1e8" strokeWidth="3">
        <ellipse cx="210" cy="215" rx="175" ry="46" />
        <ellipse cx="210" cy="215" rx="150" ry="38" />
      </g>
      <g stroke="#14130f" strokeWidth="7">
        <ellipse cx="210" cy="215" rx="175" ry="46" />
      </g>
      <circle cx="205" cy="175" r="95" fill="#f4f1e8" stroke="#14130f" strokeWidth="6" />
      <path
        d="M118 150C150 130 260 130 292 150"
        stroke="#14130f"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M112 190C150 205 260 205 298 188"
        stroke="#14130f"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="165" cy="205" r="10" fill="#14130f" />
      <circle cx="245" cy="140" r="14" fill="#14130f" />
      <circle cx="255" cy="215" r="7" fill="#14130f" />
      <path
        d="M55 205C110 240 300 240 365 200"
        stroke="#14130f"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M55 205C110 240 300 240 365 200"
        stroke="#f4f1e8"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}