import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import { RouteLine } from "@/components/ui/route-line";

const footerGroups = [
  {
    title: "Get involved",
    links: [
      ["Volunteers", "/volunteers"],
      ["Businesses", "/businesses"],
      ["Organizations", "/organizations"],
      ["Schools & programs", "/schools"],
      ["Support Gather", "/support"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["How Gather works", "/how-it-works"],
      ["Impact", "/impact"],
      ["About", "/about"],
      ["Download", "/download"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand-block">
          <BrandMark inverse />
          <p>Reduce food waste. Fight hunger. Make helping your community easier.</p>
          <Link className="site-footer__join" href="/get-involved">Join the movement <span aria-hidden="true">→</span></Link>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__nav">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p>{group.title}</p>
              {group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            </div>
          ))}
        </nav>
        <div className="site-footer__closing">
          <RouteLine variant="home-footer" />
          <p>© {new Date().getFullYear()} Gather</p>
        </div>
      </Container>
    </footer>
  );
}
