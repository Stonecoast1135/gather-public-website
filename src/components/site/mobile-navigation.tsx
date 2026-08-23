"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  audienceNavigation,
  primaryNavigation,
  utilityNavigation,
} from "@/content/navigation";
import { ArrowIcon, ButtonLink } from "@/components/ui/button-link";
import { BrandMark } from "@/components/ui/brand-mark";

export function MobileNavigation({ appUrl }: { appUrl?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openMenu() {
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    dialogRef.current?.close();
    triggerRef.current?.focus();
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
        <span aria-hidden="true" className="mobile-menu-trigger__icon">
          <i />
          <i />
        </span>
      </button>
      <dialog
        aria-labelledby="mobile-menu-title"
        className="mobile-menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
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
            <span id="mobile-menu-title">
              <BrandMark inverse />
            </span>
            <button
              aria-label="Close menu"
              className="mobile-menu__close"
              onClick={closeMenu}
              type="button"
            >
              <span aria-hidden="true" />
            </button>
          </header>
          <nav aria-label="Mobile primary navigation" className="mobile-menu__nav">
            {primaryNavigation.map((item, index) => (
              <Link href={item.href} key={item.href} onClick={closeMenu}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
                <ArrowIcon />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__audiences">
            <p>Find your pathway</p>
            {audienceNavigation.map((item) => (
              <Link href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
            {utilityNavigation.map((item) => (
              <Link href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mobile-menu__utility">
            {appUrl ? (
              <a href={appUrl}>Log in</a>
            ) : (
              <span aria-disabled="true">Log in · unavailable</span>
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
