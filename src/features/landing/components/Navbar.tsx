import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LuMenu, LuX } from "react-icons/lu";
import { cn } from "cn";

import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Features", to: "/features" },
  { label: "Methodology", to: "/methodology" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Pricing", to: "/pricing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-300 items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:h-18 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        {/* Brand */}
        <Link
          to="/"
          aria-label="Lumina Habit home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 justify-self-start rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          <ThemeToggle />

          <span
            aria-hidden="true"
            className="mx-1 hidden h-5 w-px bg-border sm:block"
          />

          <div className="hidden items-center gap-2 sm:flex">
            <Link
              to="/login"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "cursor-pointer rounded-full px-4 text-[13px] font-medium",
              )}
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className={cn(
                buttonVariants({ size: "lg" }),
                "cursor-pointer rounded-full px-4 text-[13px] font-medium",
              )}
            >
              Sign up
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-menu" : undefined}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors lg:hidden",
              "hover:bg-muted hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              menuOpen && "bg-muted text-foreground",
            )}
          >
            {menuOpen ? (
              <LuX className="size-4.5" />
            ) : (
              <LuMenu className="size-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto w-full max-w-300 px-5 py-4 sm:px-8"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-lg px-3 py-3 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "bg-muted/60 text-foreground"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                      )
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex gap-2 border-t border-border pt-4 sm:hidden">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "cursor-pointer h-10 flex-1 rounded-full text-[13px] font-medium",
                )}
              >
                Log in
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "cursor-pointer h-10 flex-1 rounded-full text-[13px] font-medium",
                )}
              >
                Sign up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
