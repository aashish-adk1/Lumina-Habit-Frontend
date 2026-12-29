import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import Logo from "@/components/Logo";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh flex-col bg-background">
      <div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[420px]">
          <Link
            to="/"
            aria-label="Lumina Habit home"
            className="mx-auto mb-8 flex w-fit items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo />
          </Link>

          {children}
        </div>
      </div>
    </main>
  );
}
