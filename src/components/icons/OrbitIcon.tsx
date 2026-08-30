export function OrbitIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="40" cy="40" r="10" fill="currentColor" />
      <ellipse
        cx="40"
        cy="40"
        rx="34"
        ry="14"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="1 8"
        transform="rotate(-18 40 40)"
      />
      <circle cx="68" cy="26" r="4" fill="currentColor" />
    </svg>
  );
}