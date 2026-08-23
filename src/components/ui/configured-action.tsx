import type { ReactNode } from "react";
import { ButtonLink, DisabledAction } from "@/components/ui/button-link";

export function ConfiguredAction({
  children,
  href,
  variant = "primary",
  unavailableTitle,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "light" | "text";
  unavailableTitle: string;
}) {
  return href ? (
    <ButtonLink href={href} variant={variant}>
      {children}
    </ButtonLink>
  ) : (
    <DisabledAction title={unavailableTitle} variant={variant}>
      {children}
    </DisabledAction>
  );
}
