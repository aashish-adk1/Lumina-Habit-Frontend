import { Link } from "react-router-dom";
import { LuArrowRight, LuMail, LuUser } from "react-icons/lu";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { PasswordField, TextField } from "./AuthField";
import GoogleButton from "./GoogleButton";

export default function SignupForm() {
  return (
    <Card className="gap-0 rounded-2xl border border-border bg-card py-0 ring-0">
      <div className="p-7 sm:p-8">
        <div>
          <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.04em]">
            Create your account
          </h1>

          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            Start building better habits and keep your momentum going.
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
            id="signup-name"
            label="Full name"
            type="text"
            icon={LuUser}
            placeholder="Alex Johnson"
            autoComplete="name"
          />

          <TextField
            id="signup-email"
            label="Email"
            type="email"
            icon={LuMail}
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
            className="h-11 w-full rounded-full text-[13px] font-medium"
          >
            Create account
            <LuArrowRight className="size-4" />
          </Button>
        </form>

        <Separator className="my-6" />

        <p className="text-center text-[12px] text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="rounded-sm font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Log in
          </Link>
        </p>
      </div>
    </Card>
  );
}
