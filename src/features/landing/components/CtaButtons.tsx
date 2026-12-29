import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";

export default function CtaButtons({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 sm:flex-row",
        className,
      )}
    >
      <Link
        to="/signup"
        className={cn(
          buttonVariants({ size: "lg" }),
          "group h-12 rounded-full px-6 text-[13px] font-medium",
        )}
      >
        Start for free
        <LuArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>

      <Link
        to="/login"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-12 rounded-full border-border px-6 text-[13px] font-medium",
        )}
      >
        Log in
      </Link>
    </div>
  );
}
