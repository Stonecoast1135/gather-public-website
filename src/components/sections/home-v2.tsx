import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

const pathways = [
  {
    name: "Volunteer",
    detail: "Move food when it fits your day.",
    href: "/volunteers",
    icon: "volunteer" as const,
  },
  {
    name: "Business",
    detail: "Give good surplus a better destination.",
    href: "/businesses",
    icon: "business" as const,
  },
  {
    name: "Organization",
    detail: "Receive food your community can use.",
    href: "/organizations",
    icon: "organization" as const,
  },
  {
    name: "School",
    detail: "Make local service easier to see.",
    href: "/schools",
    icon: "school" as const,
  },
];

const steps = [
  ["01", "Surplus is shared", "A business describes food that is ready to move."],
  ["02", "The right people connect", "Nearby participants can coordinate around a rescue."],
  ["03", "A volunteer moves it", "Pickup and delivery stay clear from one handoff to the next."],
  ["04", "The rescue is recorded", "Completion creates a useful record of community action."],
];

export function HomeJoin() {
  return (
    <section className="home-join" data-reveal>
      <Container className="home-join__inner">
        <div className="home-join__intro">
          <p className="eyebrow eyebrow--inverse">Join the movement</p>
          <h2>There is a place for you on the route.</h2>
          <p>
            Gather is designed around the people and organizations already doing
            the work—making each handoff easier to understand and easier to join.
          </p>
        </div>
        <div className="home-join__pathways">
          {pathways.map((pathway, index) => (
            <Link href={pathway.href} key={pathway.href}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <IconMark name={pathway.icon} />
              <h3>{pathway.name}</h3>
              <p>{pathway.detail}</p>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
        <div className="home-join__support">
          <span>Not moving food today?</span>
          <p>Support can help strengthen the route around every rescue.</p>
          <ButtonLink href="/support" variant="light">
            Support Gather
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function HomeHow() {
  return (
    <section className="home-how" data-reveal>
      <Container>
        <div className="section-heading section-heading--offset">
          <p className="eyebrow">How Gather works</p>
          <h2>A better path for good food.</h2>
          <p>
            One connected flow keeps the source, volunteer, recipient, and
            outcome in view.
          </p>
        </div>
        <div className="home-how__journey">
          <RouteLine className="home-how__route" variant="wide" />
          {steps.map(([number, title, detail]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <div className="home-how__closing">
          <MediaFrame
            alt="Temporary development photo of a box of fresh food"
            className="home-how__photo"
            devSrc="/dev-homepage-assets/home-food-box.jpg"
            label="Future documentary photography — good food ready to move"
            position="50% 52%"
            sizes="(max-width: 720px) 100vw, 44vw"
            tone="ochre"
          />
          <div>
            <IconMark name="route" />
            <p>
              Gather is the connective layer. Food still moves through people,
              trust, and careful coordination.
            </p>
            <ButtonLink href="/how-it-works" variant="text">
              Follow a rescue from start to finish
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomeImpact() {
  return (
    <section className="home-impact" data-reveal>
      <Container className="home-impact__inner">
        <div className="home-impact__copy">
          <p className="eyebrow eyebrow--inverse">Impact, made visible</p>
          <h2>Every rescue leaves a mark.</h2>
          <p>
            Gather is building toward a clear record of food moved, service
            completed, organizations supported, and waste avoided—without making
            claims before the data is ready.
          </p>
          <ButtonLink href="/impact" variant="light">
            Explore the impact approach
          </ButtonLink>
        </div>
        <dl className="home-impact__measures">
          <div>
            <dt>Food moved</dt>
            <dd>—</dd>
          </div>
          <div>
            <dt>Rescues completed</dt>
            <dd>—</dd>
          </div>
          <div>
            <dt>Volunteer service</dt>
            <dd>—</dd>
          </div>
          <div>
            <dt>Community reach</dt>
            <dd>—</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}

export function HomeSupport() {
  return (
    <section className="home-support" data-reveal>
      <Container className="home-support__inner">
        <div className="home-support__copy">
          <p className="eyebrow">Power the next rescue</p>
          <h2>Help the movement go farther.</h2>
          <p>
            Support can help Gather strengthen the tools, coordination, and
            community relationships behind future rescues.
          </p>
          <ButtonLink href="/support">See ways to support</ButtonLink>
        </div>
        <div className="home-support__media">
          <MediaFrame
            alt="Temporary development photo of a close food handoff"
            className="home-support__photo"
            devSrc="/dev-homepage-assets/home-handoff-close.jpg"
            label="Future documentary photography — the next handoff"
            position="50% 55%"
            sizes="(max-width: 760px) 100vw, 48vw"
            tone="forest"
          />
          <RouteLine className="home-support__route" variant="arc" />
        </div>
      </Container>
    </section>
  );
}
