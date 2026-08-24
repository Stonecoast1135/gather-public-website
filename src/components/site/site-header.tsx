"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MobileNavigation } from "@/components/site/mobile-navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { primaryNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";

const involvedLinks = [
  { label: "Volunteers", href: "/volunteers", description: "Give your time and help food move." },
  { label: "Businesses", href: "/businesses", description: "Put useful surplus to better use." },
  { label: "Organizations", href: "/organizations", description: "Receive food your community can use." },
  { label: "Schools & programs", href: "/schools", description: "Make meaningful service easier to discover." },
  { label: "Support Gather", href: "/support", description: "Help more rescues happen." },
] as const;

function routeIsActive(pathname: string, href: string) {
  if (href === "/get-involved") {
    return pathname === href || involvedLinks.some((item) => pathname.startsWith(item.href));
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [involvedOpen, setInvolvedOpen] = useState(false);
  const involvedLinkRef = useRef<HTMLAnchorElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateHeader = () => setCompact(window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function openInvolved() {
    clearCloseTimer();
    setInvolvedOpen(true);
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setInvolvedOpen(false), 130);
  }

  return (
    <header className={`site-header${compact ? " site-header--compact" : ""}`}>
      <div className="site-header__bar">
        <Container className="site-header__inner">
          <Link aria-label="Gather home" className="site-header__brand" href="/">
            <BrandMark inverse />
          </Link>

          <nav aria-label="Primary navigation" className="site-header__nav">
            {primaryNavigation.map((item) => {
              const active = routeIsActive(pathname, item.href);

              if (item.href === "/get-involved") {
                return (
                  <div
                    className="site-header__nav-group"
                    key={item.href}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose();
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        event.preventDefault();
                        setInvolvedOpen(false);
                        involvedLinkRef.current?.focus();
                      }
                    }}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      aria-current={active ? "page" : undefined}
                      className="site-header__nav-link"
                      href={item.href}
                      onMouseEnter={openInvolved}
                      ref={involvedLinkRef}
                    >
                      {item.label}
                    </Link>
                    <button
                      aria-expanded={involvedOpen}
                      aria-label="Show Get involved pathways"
                      className="site-header__nav-toggle"
                      onClick={() => setInvolvedOpen((open) => !open)}
                      type="button"
                    >
                      <svg aria-hidden="true" viewBox="0 0 12 8">
                        <path d="m1.5 1.5 4.5 4 4.5-4" />
                      </svg>
                    </button>
                    <div
                      aria-hidden={!involvedOpen}
                      className={`involved-menu${involvedOpen ? " involved-menu--open" : ""}`}
                    >
                      <div className="involved-menu__intro">
                        <span>Find your place</span>
                        <p>There’s more than one way to keep good food moving.</p>
                      </div>
                      <div className="involved-menu__links">
                        {involvedLinks.map((link) => (
                          <Link
                            href={link.href}
                            key={link.href}
                            onClick={() => setInvolvedOpen(false)}
                            tabIndex={involvedOpen ? 0 : -1}
                          >
                            <span>{link.label}</span>
                            <small>{link.description}</small>
                            <b aria-hidden="true">↗</b>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  aria-current={active ? "page" : undefined}
                  className="site-header__nav-link"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            {siteConfig.appUrl ? (
              <a className="site-header__login" href={siteConfig.appUrl}>Log in</a>
            ) : (
              <span aria-disabled="true" className="site-header__login" title="Gather app access is not configured yet.">
                Log in
              </span>
            )}
            <ButtonLink href="/get-involved" variant="light">Join the movement</ButtonLink>
          </div>

          <MobileNavigation appUrl={siteConfig.appUrl} pathname={pathname} />
        </Container>
      </div>
    </header>
  );
}
