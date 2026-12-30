import { NavLink } from "react-router-dom";
import { cn } from "cn";
import {
  LuChartNoAxesColumnIncreasing,
  LuLayoutDashboard,
  LuListChecks,
  LuSettings2,
  LuTimer,
} from "react-icons/lu";

type NavItem = {
  label: string;
  href: string;
  icon: typeof LuLayoutDashboard;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LuLayoutDashboard },
  { label: "Habits", href: "/dashboard/habits", icon: LuListChecks },
  {
    label: "Stats",
    href: "/dashboard/stats",
    icon: LuChartNoAxesColumnIncreasing,
  },
  { label: "Focus Timer", href: "/dashboard/focus", icon: LuTimer },
  { label: "Settings", href: "/dashboard/settings", icon: LuSettings2 },
];

type DashboardNavProps = {
  variant?: "sidebar" | "mobile";
  className?: string;
};

export default function DashboardNav({
  variant = "sidebar",
  className,
}: DashboardNavProps) {
  const isSidebar = variant === "sidebar";

  return (
    <nav
      aria-label={isSidebar ? "Main" : "Dashboard sections"}
      className={className}
    >
      <ul
        className={
          isSidebar
            ? "space-y-1"
            : "flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
      >
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const itemClassName = ({ isActive }: { isActive: boolean }) =>
            cn(
              "flex cursor-pointer items-center rounded-lg text-[13px] font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isSidebar ? "gap-3 px-3 py-2.5" : "shrink-0 gap-2 px-3 py-2",
              isActive
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            );
          const content = (
            <>
              <Icon className="size-4" />
              {label}
            </>
          );

          return (
            <li key={label}>
              {href.startsWith("/") ? (
                <NavLink
                  to={href}
                  end={href === "/dashboard"}
                  className={itemClassName}
                >
                  {content}
                </NavLink>
              ) : (
                <a
                  href={href}
                  className={cn(
                    "flex cursor-pointer items-center rounded-lg text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSidebar ? "gap-3 px-3 py-2.5" : "shrink-0 gap-2 px-3 py-2",
                  )}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
