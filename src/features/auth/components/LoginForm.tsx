import { Link } from "react-router-dom";
import { LuArrowRight, LuMail } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import { PasswordField, TextField } from "./AuthField";
import GoogleButton from "./GoogleButton";

export default function LoginForm() {
  return (
    <Card className="gap-0 rounded-2xl border border-border bg-card py-0 ring-0">
      <div className="p-7 sm:p-8">
        <div>
          <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.04em]">
            Welcome back
          </h1>

          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            Sign in to track your habits and maintain your momentum.
          </p>
        </div>

        <GoogleButton className="mt-7" />

        <div className="my-6 flex items-center gap-3">
          <Separator className="flex-1" />

          <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            or continue with email
          </span>

          <Separator className="flex-1" />
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="space-y-4"
        >
          <TextField
            id="login-email"
            label="Email"
            type="email"
            icon={LuMail}
            placeholder="alex@example.com"
            autoComplete="email"
          />

          <PasswordField
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            action={
              <Link
                to="/forgot-password"
                className="rounded-sm text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Forgot password?
              </Link>
            }
          />

          <div className="flex items-center gap-2.5 pt-1">
            <Checkbox id="remember" />

            <Label
              htmlFor="remember"
              className="cursor-pointer text-[12px] font-normal text-muted-foreground"
            >
              Remember this device for 30 days
            </Label>
          </div>

          <Button
            type="submit"
            className="h-11 w-full rounded-full text-[13px] font-medium"
          >
            Sign in
            <LuArrowRight className="size-4" />
          </Button>
        </form>

        <Separator className="my-6" />

        <p className="text-center text-[12px] text-muted-foreground">
          Don&apos;t have an account yet?{" "}
          <Link
            to="/signup"
            className="rounded-sm font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Sign up for free
          </Link>
        </p>
      </div>
    </Card>
  );
}
