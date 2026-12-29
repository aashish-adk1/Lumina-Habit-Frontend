import { LuLayoutDashboard } from "react-icons/lu";

export default function ProductPreview() {
  return (
    <section aria-label="Product preview" className="pt-4 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
        {/*
          Placeholder for the app dashboard image. Replace this block with:
          <img src="/dashboard.png" alt="Lumina Habit dashboard" ... />
        */}
        <div className="grid aspect-4/3 place-items-center overflow-hidden rounded-2xl border border-border bg-muted/30 sm:aspect-16/10 lg:aspect-video">
          <div className="flex flex-col items-center gap-3 text-muted-foreground">
            <span className="grid size-12 place-items-center rounded-full border border-border bg-background">
              <LuLayoutDashboard className="size-5" />
            </span>

            <p className="text-[10px] font-medium uppercase tracking-[0.24em]">
              App dashboard preview
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
