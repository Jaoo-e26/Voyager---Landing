export function Ufo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M95 78L60 138H180L145 78Z" fill="#f4f1e8" fillOpacity="0.5" />
      <path
        d="M92 55C92 30 106 14 120 14C134 14 148 30 148 55"
        fill="#f4f1e8"
        stroke="#14130f"
        strokeWidth="5"
      />
      <circle cx="120" cy="40" r="6" fill="#14130f" />
      <ellipse cx="120" cy="70" rx="100" ry="24" fill="#14130f" />
      <ellipse cx="120" cy="66" rx="88" ry="18" fill="#f4f1e8" stroke="#14130f" strokeWidth="5" />
      <circle cx="80" cy="66" r="5" fill="#14130f" />
      <circle cx="120" cy="70" r="5" fill="#14130f" />
      <circle cx="160" cy="66" r="5" fill="#14130f" />
      <ellipse cx="120" cy="82" rx="60" ry="10" fill="#14130f" />
    </svg>
  );
}