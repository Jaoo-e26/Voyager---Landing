export function CraterMoon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="100" cy="100" r="92" fill="#14130f" />
      <circle cx="100" cy="100" r="92" stroke="#f4f1e8" strokeWidth="2" strokeDasharray="1 9" />
      <circle cx="70" cy="75" r="18" fill="#e9e6df" />
      <circle cx="125" cy="60" r="10" fill="#e9e6df" />
      <circle cx="135" cy="120" r="22" fill="#e9e6df" />
      <circle cx="75" cy="135" r="12" fill="#e9e6df" />
      <circle cx="70" cy="75" r="18" stroke="#14130f" strokeWidth="4" />
      <circle cx="135" cy="120" r="22" stroke="#14130f" strokeWidth="4" />
    </svg>
  );
}