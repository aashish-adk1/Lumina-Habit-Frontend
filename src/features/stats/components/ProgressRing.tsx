export default function ProgressRing({ value }: { value: number }) {
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={`${value}% overall consistency`}
      className="size-12 shrink-0 -rotate-90"
    >
      <circle
        cx="24"
        cy="24"
        r={radius}
        fill="none"
        strokeWidth="3.5"
        className="stroke-foreground/12"
      />
      <circle
        cx="24"
        cy="24"
        r={radius}
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        className="stroke-foreground"
      />
    </svg>
  );
}
