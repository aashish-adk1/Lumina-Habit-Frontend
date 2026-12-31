import { useState } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { cn } from "cn";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FieldProps = {
  id: string;
  label: string;
} & Omit<ComponentPropsWithoutRef<"input">, "id">;

export function TextField({
  id,
  label,
  className,
  ...inputProps
}: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[13px] font-medium">
        {label}
      </Label>

      <Input
        id={id}
        className={cn("h-10 rounded-lg text-sm", className)}
        {...inputProps}
      />
    </div>
  );
}

export function PasswordField({
  id,
  label,
  action,
  className,
  ...inputProps
}: FieldProps & { action?: ReactNode }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id} className="text-[13px] font-medium">
          {label}
        </Label>

        {action}
      </div>

      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          className={cn("h-10 rounded-lg pr-10 text-sm", className)}
          {...inputProps}
        />

        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {visible ? (
            <LuEyeOff className="size-4" />
          ) : (
            <LuEye className="size-4" />
          )}
        </button>
      </div>
    </div>
  );
}
