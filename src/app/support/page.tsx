import type { Metadata } from "next";
import { ConfiguredAction } from "@/components/ui/configured-action";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Support Gather",
  description:
    "Explore future ways individuals, companies, foundations, and community partners can help power Gather's food-rescue work.",
};

const ways = [
  {
    number: "01",
    title: "Individual support",
    copy: "Help strengthen the tools and coordination that make future rescues possible.",
    icon: "support" as const,
  },
  {
    number: "02",
    title: "Local company",
    copy: "Explore mission-aligned support rooted in the communities where your team works.",
    icon: "business" as const,
  },
  {
    number: "03",
    title: "Foundation",
    copy: "Support thoughtful growth, learning, and transparent impact infrastructure.",
    icon: "record" as const,
  },
  {
    number: "04",
    title: "Community partner",
    copy: "Bring local knowledge and relationships to the design of stronger rescue routes.",
    icon: "community" as const,
  },
];

export default function SupportPage() {
  return (
    <>
      <section className="support-hero">
        <Container className="support-hero__inner">
          <div>
            <p className="eyebrow">Support the movement</p>
            <h1>Power the next rescue.</h1>
            <p>
              Support can help Gather build and sustain the coordination behind
              food rescue—from reliable tools to stronger community relationships.
            </p>
            <ConfiguredAction
              href={siteConfig.supportUrl}
              unavailableTitle="A public support destination has not been configured yet."
            >
              Support Gather
            </ConfiguredAction>
          </div>
          <MediaFrame
            alt="Temporary development photo of a box filled with fresh food"
            className="support-hero__media"
            devSrc="/dev-homepage-assets/home-food-box.jpg"
            label="Future campaign photography — support behind the next rescue"
            position="50% 50%"
            preload
            sizes="(max-width: 760px) 100vw, 50vw"
            tone="ochre"
          />
          <RouteLine className="support-hero__route" variant="arc" />
        </Container>
      </section>

      <section className="support-ways">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">Ways to take part</p>
            <h2>Support can meet the route in different ways.</h2>
          </div>
          <div className="support-ways__grid">
            {ways.map((way) => (
              <article data-reveal key={way.number}>
                <span>{way.number}</span>
                <IconMark name={way.icon} />
                <h3>{way.title}</h3>
                <p>{way.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="support-possibilities" data-reveal>
        <Container className="support-possibilities__inner">
          <div>
            <p className="eyebrow">What support can strengthen</p>
            <h2>Infrastructure for a community movement.</h2>
          </div>
          <div className="support-possibilities__list">
            <article><IconMark name="route" /><h3>Rescue coordination</h3><p>Clearer tools for the participants in each handoff.</p></article>
            <article><IconMark name="record" /><h3>Impact reporting</h3><p>Responsible systems for confirmed activity and service.</p></article>
            <article><IconMark name="community" /><h3>Community readiness</h3><p>Learning and relationship-building before expansion.</p></article>
          </div>
        </Container>
      </section>

      <section className="support-recognition" data-reveal>
        <Container className="support-recognition__inner">
          <div>
            <p className="eyebrow eyebrow--inverse">Recognition</p>
            <h2>Reserved for confirmed supporters.</h2>
            <p>
              This space is ready for future acknowledgement, with no placeholder
              logos or implied relationships.
            </p>
          </div>
          <div className="support-recognition__empty" aria-label="No public supporters are listed yet">
            <span>Recognition field</span>
            <p>Confirmed names can be added here when they are approved for public use.</p>
          </div>
        </Container>
      </section>

      <section className="support-final" data-reveal>
        <Container>
          <p className="eyebrow eyebrow--inverse">Keep good food moving</p>
          <h2>Help build the route behind the next rescue.</h2>
          <ConfiguredAction
            href={siteConfig.supportUrl}
            unavailableTitle="A public support destination has not been configured yet."
            variant="light"
          >
            Support Gather
          </ConfiguredAction>
        </Container>
      </section>
    </>
  );
}
