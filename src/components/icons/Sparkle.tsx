export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 2C21 12 22 18 38 20C22 22 21 28 20 38C19 28 18 22 2 20C18 18 19 12 20 2Z"
        fill="currentColor"
      />
    </svg>
  );
}