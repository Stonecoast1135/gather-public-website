import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

export const metadata: Metadata = {
  title: "How Gather works",
  description:
    "Follow the five stages that help good surplus food move from a local source to a useful destination.",
};

const stages = [
  {
    number: "01",
    eyebrow: "Source",
    title: "Surplus is shared.",
    text: "A participating business describes food that is available, when it can be collected, and the details a safe handoff requires.",
    devSrc: "/dev-homepage-assets/home-business-packing.jpg",
    alt: "Temporary development photo of food being prepared in a kitchen",
    label: "Future photography — a business prepares available food",
  },
  {
    number: "02",
    eyebrow: "Connection",
    title: "The route takes shape.",
    text: "Gather helps the right participants see the opportunity and coordinate around a destination that can put the food to good use.",
    devSrc: undefined,
    alt: "",
    label: "Future product view — a rescue becomes visible to nearby participants",
  },
  {
    number: "03",
    eyebrow: "Pickup",
    title: "A volunteer steps in.",
    text: "A volunteer can discover and claim an available rescue, then follow the pickup information provided for that handoff.",
    devSrc: "/dev-homepage-assets/home-handoff-close.jpg",
    alt: "Temporary development photo of hands completing a food handoff",
    label: "Future photography — a clear pickup handoff",
  },
  {
    number: "04",
    eyebrow: "Delivery",
    title: "Food reaches its destination.",
    text: "The receiving organization coordinates arrival and confirms the delivery, keeping communication clear for everyone on the route.",
    devSrc: "/dev-homepage-assets/home-food-box.jpg",
    alt: "Temporary development photo of a box filled with food",
    label: "Future photography — useful food at its destination",
  },
  {
    number: "05",
    eyebrow: "Record",
    title: "The rescue leaves a record.",
    text: "Completion can contribute to an impact and service record—helpful context for volunteers, organizations, schools, and the broader community as Gather grows.",
    devSrc: undefined,
    alt: "",
    label: "Future product view — a completed rescue and service record",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="how-hero">
        <Container className="how-hero__inner">
          <div className="how-hero__copy">
            <p className="eyebrow eyebrow--inverse">A connected rescue</p>
            <h1>How Gather works</h1>
            <p>
              A rescue is a sequence of careful handoffs. Gather keeps the route
              understandable from the first post through the final record.
            </p>
            <ButtonLink href="#rescue-journey" variant="light">
              Follow the route
            </ButtonLink>
          </div>
          <MediaFrame
            alt="Temporary development photo of people preparing food together"
            className="how-hero__media"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future documentary photography — a community rescue in motion"
            position="50% 50%"
            preload
            sizes="(max-width: 760px) 100vw, 58vw"
            tone="forest"
          />
          <RouteLine className="how-hero__route" variant="arc" />
        </Container>
      </section>

      <section className="how-journey" id="rescue-journey">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">One rescue, five stages</p>
            <h2>Good food moves through people.</h2>
            <p>
              The platform supports the route. Businesses, organizations, and
              volunteers make each rescue real.
            </p>
          </div>
          <div className="how-journey__field">
            <RouteLine className="how-journey__route" variant="vertical" />
            {stages.map((stage, index) => (
              <article
                className={`how-stage how-stage--${index % 2 ? "right" : "left"}`}
                data-reveal
                key={stage.number}
              >
                <header>
                  <span>{stage.number}</span>
                  <p>{stage.eyebrow}</p>
                </header>
                <MediaFrame
                  alt={stage.alt}
                  className="how-stage__media"
                  devSrc={stage.devSrc}
                  label={stage.label}
                  position="50% 50%"
                  sizes="(max-width: 720px) 100vw, 43vw"
                  tone={index % 3 === 0 ? "moss" : index % 3 === 1 ? "sage" : "ochre"}
                />
                <div className="how-stage__copy">
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="how-roles" data-reveal>
        <Container className="how-roles__inner">
          <div>
            <p className="eyebrow eyebrow--inverse">Built for every handoff</p>
            <h2>Find your place on the route.</h2>
          </div>
          <nav aria-label="Participant pathways">
            {[
              ["business", "Businesses", "/businesses"],
              ["organization", "Organizations", "/organizations"],
              ["volunteer", "Volunteers", "/volunteers"],
              ["school", "Schools", "/schools"],
            ].map(([icon, label, href]) => (
              <Link href={href} key={href}>
                <IconMark name={icon as "business" | "organization" | "volunteer" | "school"} />
                <span>{label}</span>
                <b aria-hidden="true">↗</b>
              </Link>
            ))}
          </nav>
        </Container>
      </section>
    </>
  );
}
