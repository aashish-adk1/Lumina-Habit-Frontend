import { Link } from "react-router-dom";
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
    href: "#",
    icon: LuChartNoAxesColumnIncreasing,
  },
  { label: "Focus Timer", href: "/dashboard/focus", icon: LuTimer },
  { label: "Settings", href: "#", icon: LuSettings2 },
];

type DashboardNavProps = {
  variant?: "sidebar" | "mobile";
  active?: string;
  className?: string;
  onNavigate?: () => void;
};

export default function DashboardNav({
  variant = "sidebar",
  active = "Dashboard",
  className,
  onNavigate,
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
          const current = label === active;
          const itemClassName = cn(
            "flex cursor-pointer items-center rounded-lg text-[13px] font-medium transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isSidebar ? "gap-3 px-3 py-2.5" : "shrink-0 gap-2 px-3 py-2",
            current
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
                <Link
                  to={href}
                  aria-current={current ? "page" : undefined}
                  onClick={onNavigate}
                  className={itemClassName}
                >
                  {content}
                </Link>
              ) : (
                <a href={href} onClick={onNavigate} className={itemClassName}>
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
