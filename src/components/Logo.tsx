import { cn } from "cn";

type LogoProps = {
  className?: string;
  imageClassName?: string;
  wordmarkClassName?: string;
  showWordmark?: boolean;
};

export default function Logo({
  className,
  imageClassName,
  wordmarkClassName,
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/logo.png"
        alt=""
        width={36}
        height={36}
        className={cn("size-9 shrink-0 object-contain dark:invert", imageClassName)}
      />

      {showWordmark && (
        <span
          className={cn(
            "text-[15px] font-semibold tracking-[-0.03em]",
            wordmarkClassName,
          )}
        >
          Lumina Habit
        </span>
      )}
    </span>
  );
}
