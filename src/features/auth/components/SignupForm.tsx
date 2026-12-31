import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { PasswordField, TextField } from "./AuthField";
import GoogleButton from "./GoogleButton";

export default function SignupForm() {
  return (
    <Card className="gap-0 rounded-xl border border-border bg-card py-0 ring-0">
      <div className="p-6 sm:p-8">
        <div>
          <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.035em] sm:text-[26px]">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Start tracking the habits that matter to you.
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
            id="signup-name"
            label="Full name"
            type="text"
            placeholder="Alex Johnson"
            autoComplete="name"
          />

          <TextField
            id="signup-email"
            label="Email"
            type="email"
            placeholder="alex@example.com"
            autoComplete="email"
          />

          <PasswordField
            id="signup-password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
          />

          <Button
            type="submit"
            className="h-10 w-full rounded-lg text-sm font-medium"
          >
            Create account
          </Button>
        </form>

        <p className="mt-6 border-t border-border pt-5 text-center text-[13px] text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="rounded-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Sign in
          </Link>
        </p>
      </div>
    </Card>
  );
}
