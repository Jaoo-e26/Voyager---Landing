export function Telescope({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M110 130L40 195" stroke="#14130f" strokeWidth="6" strokeLinecap="round" />
      <path d="M110 130L110 198" stroke="#14130f" strokeWidth="6" strokeLinecap="round" />
      <path d="M110 130L180 195" stroke="#14130f" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 165L100 165" stroke="#14130f" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="128" r="12" fill="#14130f" />
      <rect
        x="95"
        y="20"
        width="34"
        height="120"
        rx="10"
        transform="rotate(-18 112 80)"
        fill="#f4f1e8"
        stroke="#14130f"
        strokeWidth="6"
      />
      <rect
        x="88"
        y="18"
        width="46"
        height="20"
        rx="6"
        transform="rotate(-18 111 28)"
        fill="#14130f"
      />
      <rect
        x="118"
        y="122"
        width="20"
        height="14"
        rx="4"
        transform="rotate(-18 128 129)"
        fill="#14130f"
      />
    </svg>
  );
}