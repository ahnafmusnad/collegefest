import { ArrowUpRight } from "lucide-react";
import React from "react";
import { openSocialAppOrWeb } from "../../utils/appLinks";

type ButtonProps = {
  children: string;
  /** Shorter label shown on small screens; the full label is kept from `sm` up. */
  mobileLabel?: string;
  variant?: "primary" | "secondary" | "glass";
  size?: "md" | "sm";
  href?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function Button({
  children,
  mobileLabel,
  variant = "primary",
  size = "md",
  href,
  external,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes = [
    "btn",
    variant === "secondary" && "btn--secondary",
    variant === "glass" && "btn--glass",
    size === "sm" && "btn--sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="btn__label">
        <span data-text={children}>
          {mobileLabel ? (
            <>
              <span className="sm:hidden">{mobileLabel}</span>
              <span className="hidden sm:inline">{children}</span>
            </>
          ) : (
            children
          )}
        </span>
      </span>
      {external && <ArrowUpRight className="btn__icon" aria-hidden="true" />}
    </>
  );

  if (href) {
    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (onClick) {
        onClick(e);
      }
      if (!e.defaultPrevented && external) {
        openSocialAppOrWeb(e, href);
      }
    };

    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}
