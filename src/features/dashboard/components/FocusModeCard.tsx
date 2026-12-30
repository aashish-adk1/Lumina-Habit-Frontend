import { Link } from "react-router-dom";
import { cn } from "cn";
import { LuArrowRight, LuMaximize2 } from "react-icons/lu";

import { buttonVariants } from "@/components/ui/button";

export default function FocusModeCard() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-foreground">
          <LuMaximize2 className="size-4" />
        </span>
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em]">
            Focus mode
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            One habit, one timer, nothing else on the screen.
          </p>
        </div>
      </div>

      <Link
        to="/dashboard/focus"
        className={cn(
          buttonVariants({ variant: "secondary", size: "lg" }),
          "mt-5 flex w-full cursor-pointer rounded-full text-[13px]",
        )}
      >
        Enter focus mode
        <LuArrowRight className="size-4" />
      </Link>
    </section>
  );
}
