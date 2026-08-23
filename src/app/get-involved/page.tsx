import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Find your place in Gather as a volunteer, business, recipient organization, school, or supporter.",
};

const pathways = [
  {
    number: "01",
    title: "Volunteer",
    copy: "Help move good food when a rescue fits your day.",
    href: "/volunteers",
    cta: "Explore volunteering",
    icon: "volunteer" as const,
    devSrc: "/dev-homepage-assets/home-handoff-close.jpg",
    label: "Future photography — a volunteer completes a handoff",
  },
  {
    number: "02",
    title: "Business",
    copy: "Give usable surplus a clear route into the community.",
    href: "/businesses",
    cta: "For food businesses",
    icon: "business" as const,
    devSrc: "/dev-homepage-assets/home-business-packing.jpg",
    label: "Future photography — a business prepares surplus food",
  },
  {
    number: "03",
    title: "Organization",
    copy: "Receive food you can put to good use with clearer coordination.",
    href: "/organizations",
    cta: "For recipient organizations",
    icon: "organization" as const,
    devSrc: "/dev-homepage-assets/home-food-box.jpg",
    label: "Future photography — food ready for community use",
  },
  {
    number: "04",
    title: "School",
    copy: "Help students and service groups see their local contribution.",
    href: "/schools",
    cta: "For schools and groups",
    icon: "school" as const,
    devSrc: "/dev-homepage-assets/home-community-team.jpg",
    label: "Future photography — a student service group working together",
  },
  {
    number: "05",
    title: "Supporter",
    copy: "Strengthen the tools and relationships behind future rescues.",
    href: "/support",
    cta: "Ways to support",
    icon: "support" as const,
    devSrc: undefined,
    label: "Future campaign artwork — support powers the next rescue",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className="involved-hero">
        <Container className="involved-hero__inner">
          <div>
            <p className="eyebrow">A community movement</p>
            <h1>Find your place in the movement.</h1>
            <p>
              Gather works when different people take different parts of the
              route. Start with the role that fits you.
            </p>
            <ButtonLink href="#choose-your-path">Choose your path</ButtonLink>
          </div>
          <MediaFrame
            alt="Temporary development photo of people packing food together"
            className="involved-hero__media"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future documentary photography — people making a rescue possible"
            position="50% 50%"
            preload
            sizes="(max-width: 760px) 100vw, 52vw"
            tone="moss"
          />
          <RouteLine className="involved-hero__route" variant="arc" />
        </Container>
      </section>

      <section className="pathways" id="choose-your-path">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">Choose your path</p>
            <h2>Different roles. One shared route.</h2>
          </div>
          <div className="pathways__grid">
            {pathways.map((pathway, index) => (
              <article className={`pathway pathway--${index + 1}`} data-reveal key={pathway.href}>
                <div className="pathway__index">
                  <span>{pathway.number}</span>
                  <IconMark name={pathway.icon} />
                </div>
                <MediaFrame
                  alt={pathway.devSrc ? `Temporary development photo for the ${pathway.title.toLowerCase()} pathway` : ""}
                  className="pathway__media"
                  devSrc={pathway.devSrc}
                  label={pathway.label}
                  position="50% 50%"
                  sizes="(max-width: 720px) 100vw, 40vw"
                  tone={index % 2 ? "ochre" : "forest"}
                />
                <div className="pathway__copy">
                  <h3>{pathway.title}</h3>
                  <p>{pathway.copy}</p>
                  <Link href={pathway.href}>{pathway.cta} <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="involved-outcome" data-reveal>
        <Container>
          <IconMark name="community" />
          <p className="eyebrow eyebrow--inverse">Connected contribution</p>
          <h2>No one participant carries the whole route.</h2>
          <p>
            Gather is built to make local coordination more visible, so each
            person can contribute where they are most useful.
          </p>
          <ButtonLink href="/how-it-works" variant="light">See the full journey</ButtonLink>
        </Container>
      </section>
    </>
  );
}
