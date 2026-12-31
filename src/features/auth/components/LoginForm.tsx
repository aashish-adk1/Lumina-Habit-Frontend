import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import { PasswordField, TextField } from "./AuthField";
import GoogleButton from "./GoogleButton";

export default function LoginForm() {
  return (
    <Card className="gap-0 rounded-xl border border-border bg-card py-0 ring-0">
      <div className="p-6 sm:p-8">
        <div>
          <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.035em] sm:text-[26px]">
            Welcome back
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Sign in to continue to your dashboard.
          </p>
        </div>

        <GoogleButton className="mt-6" />

        <div className="my-6 flex items-center gap-3">
          <Separator className="flex-1" />

          <span className="shrink-0 text-[11px] text-muted-foreground">
            or
          </span>

          <Separator className="flex-1" />
        </div>

        <form onSubmit={(event) => event.preventDefault()} className="space-y-4">
          <TextField
            id="login-email"
            label="Email"
            type="email"
            placeholder="alex@example.com"
            autoComplete="email"
          />

          <PasswordField
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />

              <Label
                htmlFor="remember"
                className="cursor-pointer text-[13px] font-normal text-muted-foreground"
              >
                Remember me
              </Label>
            </div>

            <Link
              to="/forgot-password"
              className="rounded-sm text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            className="h-10 w-full rounded-lg text-sm font-medium"
          >
            Sign in
          </Button>
        </form>

        <p className="mt-6 border-t border-border pt-5 text-center text-[13px] text-muted-foreground">
          New to Lumina Habit?{" "}
          <Link
            to="/signup"
            className="rounded-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Create an account
          </Link>
        </p>
      </div>
    </Card>
  );
}
