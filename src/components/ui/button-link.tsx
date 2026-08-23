import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "light" | "text";
  className?: string;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "href" | "className"
>;

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="button-link__arrow" viewBox="0 0 20 20">
      <path d="M3.5 10h12.25M11 5.25 15.75 10 11 14.75" />
    </svg>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  const classes = `button-link button-link--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link className={classes} href={href} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <a className={classes} href={href} rel="noreferrer" {...props}>
      {content}
    </a>
  );
}

export function DisabledAction({
  children,
  variant = "primary",
  title = "This destination is not configured yet.",
}: {
  children: ReactNode;
  variant?: ButtonLinkProps["variant"];
  title?: string;
}) {
  return (
    <span
      aria-disabled="true"
      className={`button-link button-link--${variant} button-link--disabled`}
      title={title}
    >
      <span>{children}</span>
      <ArrowIcon />
    </span>
  );
}
