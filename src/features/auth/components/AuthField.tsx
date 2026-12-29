import { useState } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LuEye, LuEyeOff, LuLockKeyhole } from "react-icons/lu";
import type { IconType } from "react-icons";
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
  icon: Icon,
  className,
  ...inputProps
}: FieldProps & { icon?: IconType }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-xs">
        {label}
      </Label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
        )}

        <Input
          id={id}
          className={cn(
            "h-11 rounded-lg text-[13px]",
            Icon && "pl-9",
            className,
          )}
          {...inputProps}
        />
      </div>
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
        <Label htmlFor={id} className="text-xs">
          {label}
        </Label>

        {action}
      </div>

      <div className="relative">
        <LuLockKeyhole
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />

        <Input
          id={id}
          type={visible ? "text" : "password"}
          className={cn(
            "h-11 rounded-lg pl-9 pr-11 text-[13px]",
            className,
          )}
          {...inputProps}
        />

        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
