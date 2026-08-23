import Link from "next/link";
import { MobileNavigation } from "@/components/site/mobile-navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { primaryNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Link aria-label="Gather home" className="site-header__brand" href="/">
          <BrandMark inverse />
        </Link>
        <nav aria-label="Primary navigation" className="site-header__nav">
          {primaryNavigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          {siteConfig.appUrl ? (
            <a className="site-header__login" href={siteConfig.appUrl}>
              Log in
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="site-header__login"
              title="Gather app access is not configured yet."
            >
              Log in
            </span>
          )}
          <ButtonLink href="/get-involved" variant="light">
            Join the movement
          </ButtonLink>
        </div>
        <MobileNavigation appUrl={siteConfig.appUrl} />
      </Container>
    </header>
  );
}
