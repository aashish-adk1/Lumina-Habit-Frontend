import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { LuArrowUpDown, LuCheck, LuChevronDown } from "react-icons/lu";

const SORT_OPTIONS = [
  { value: "streak", label: "Longest streak" },
  { value: "name", label: "Name A–Z" },
  { value: "recent", label: "Recently added" },
  { value: "attention", label: "Needs attention" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

type SortMenuProps = {
  value: SortKey;
  onChange: (value: SortKey) => void;
};

export default function SortMenu({ value, onChange }: SortMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentLabel =
    SORT_OPTIONS.find((option) => option.value === value)?.label ?? "Sort";

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-[12px] font-medium transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          open && "bg-muted",
        )}
      >
        <LuArrowUpDown className="size-3.5 text-muted-foreground" />
        <span className="hidden sm:inline">{currentLabel}</span>
        <span className="sm:hidden">Sort</span>
        <LuChevronDown className="size-3.5 text-muted-foreground" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Sort habits"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          <p className="px-2 pb-1 pt-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Sort by
          </p>
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={value === option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left text-[13px] transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                value === option.value
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              {option.label}
              {value === option.value && (
                <LuCheck className="ml-auto size-3.5" strokeWidth={3} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
