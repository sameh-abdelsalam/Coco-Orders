import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: LucideIcon;
  variant?: "primary" | "secondary";
};

export function Button({
  icon: Icon,
  variant = "primary",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={[styles.button, styles[variant], className ?? ""].join(" ")}
      {...rest}
    >
      {Icon && <Icon size="1.125rem" strokeWidth={2} aria-hidden="true" />}
      {children}
    </button>
  );
}
