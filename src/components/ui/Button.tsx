import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { isExternal } from "@/lib/site";

export type ButtonVariant = "primary" | "secondary" | "night";
export type ButtonSize = "md" | "sm";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 text-center font-semibold leading-[1.2] no-underline transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  // un seul bouton plein par écran
  primary: "bg-action text-white shadow-btn hover:bg-action-press active:bg-action-pressed",
  secondary: "bg-transparent text-ink shadow-btn-outline hover:bg-soft",
  // sur le bandeau sombre
  night: "bg-transparent text-on-night shadow-btn-night hover:bg-[rgba(230,236,231,.08)] hover:shadow-btn-night-hover",
};

const SIZES: Record<ButtonSize, string> = {
  md: "min-h-14 rounded-btn px-7 text-[16px]",
  sm: "min-h-11 rounded-btn-sm px-[18px] text-[15px]",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & {
  href: string;
  /** Ouvre dans un nouvel onglet (liens externes, WhatsApp) */
  newTab?: boolean;
  "aria-current"?: "page";
};

type NativeProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkProps | NativeProps;

/** Bouton ou lien-bouton. Plein (primary), à contour (secondary) ou pour le bandeau sombre (night). */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, className, children, ...rest } = props;
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);
  const content = (
    <>
      {icon ? <Icon name={icon} className="h-5 w-5" /> : null}
      {children}
    </>
  );

  if ("href" in rest) {
    const { href, newTab, "aria-current": current } = rest;
    if (isExternal(href) || newTab) {
      return (
        <a
          href={href}
          className={classes}
          aria-current={current}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-current={current}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
}
