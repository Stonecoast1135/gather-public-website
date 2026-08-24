"use client";

import Link from "next/link";
import { useRef } from "react";
import { audienceNavigation, primaryNavigation, utilityNavigation } from "@/content/navigation";
import { ArrowIcon, ButtonLink } from "@/components/ui/button-link";
import { BrandMark } from "@/components/ui/brand-mark";

export function MobileNavigation({
  appUrl,
  pathname,
}: {
  appUrl?: string;
  pathname: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function openMenu() {
    dialogRef.current?.showModal();
    requestAnimationFrame(() => closeRef.current?.focus());
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="mobile-menu-trigger"
        onClick={openMenu}
        ref={triggerRef}
        type="button"
      >
        <span>Menu</span>
        <span aria-hidden="true" className="mobile-menu-trigger__icon"><i /><i /></span>
      </button>
      <dialog
        aria-labelledby="mobile-menu-title"
        className="mobile-menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        ref={dialogRef}
      >
        <div className="mobile-menu__panel">
          <header className="mobile-menu__header">
            <span id="mobile-menu-title"><BrandMark inverse /></span>
            <button
              aria-label="Close menu"
              className="mobile-menu__close"
              onClick={closeMenu}
              ref={closeRef}
              type="button"
            />
          </header>
          <nav aria-label="Mobile primary navigation" className="mobile-menu__nav">
            {primaryNavigation.map((item, index) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
                <ArrowIcon />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__audiences">
            <p>Ways to take part</p>
            {[...audienceNavigation, ...utilityNavigation].map((item) => (
              <Link href={item.href} key={item.href} onClick={closeMenu}>
                {item.label === "Schools" ? "Schools & programs" : item.label}
              </Link>
            ))}
          </div>
          <div aria-hidden="true" className="mobile-menu__route"><i /><i /></div>
          <div className="mobile-menu__utility">
            {appUrl ? (
              <a href={appUrl}>Log in</a>
            ) : (
              <span aria-disabled="true" title="Gather app access is not configured yet.">Log in</span>
            )}
            <ButtonLink href="/get-involved" onClick={closeMenu} variant="light">
              Join the movement
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
