import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import {
  audienceNavigation,
  primaryNavigation,
  utilityNavigation,
} from "@/content/navigation";

export function SiteFooter() {
  const links = [
    ...primaryNavigation,
    ...audienceNavigation,
    ...utilityNavigation,
  ];

  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__statement">
          <p className="eyebrow eyebrow--inverse">The route keeps going</p>
          <h2>Good food deserves somewhere to go.</h2>
          <ButtonLink href="/get-involved" variant="light">
            Join the movement
          </ButtonLink>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__nav">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="site-footer__mission">
          <BrandMark inverse />
          <p>
            Reduce food waste. Fight hunger. Make helping your community easier.
          </p>
          <p>© {new Date().getFullYear()} Gather</p>
        </div>
      </Container>
    </footer>
  );
}
