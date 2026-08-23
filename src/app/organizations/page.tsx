import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfiguredAction } from "@/components/ui/configured-action";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "For recipient organizations",
  description:
    "See how recipient organizations can set preferences, coordinate arrivals, and confirm food-rescue deliveries with Gather.",
};

const organizationSteps = [
  ["01", "Set preferences", "Describe the kinds of food, timing, and receiving context that fit your organization."],
  ["02", "See what is incoming", "Keep useful rescue details and expected timing in view."],
  ["03", "Coordinate arrival", "Communicate around the receiving handoff when context changes."],
  ["04", "Confirm delivery", "Close the route with a clear record of completion."],
  ["05", "Understand impact", "Review confirmed activity as reporting becomes available."],
];

export default function OrganizationsPage() {
  return (
    <>
      <section className="organization-hero">
        <Container className="organization-hero__inner">
          <div>
            <p className="eyebrow">For recipient organizations</p>
            <h1>Receive food you can put to good use.</h1>
            <p>
              Gather is designed to support recipient organizations with clearer
              preferences, arrival context, and confirmation from one rescue to the next.
            </p>
            <ConfiguredAction
              href={siteConfig.organizationInterestUrl}
              unavailableTitle="An organization interest destination has not been configured yet."
            >
              Express interest
            </ConfiguredAction>
          </div>
          <MediaFrame
            alt="Temporary development photo of a box of fresh food"
            className="organization-hero__media"
            devSrc="/dev-homepage-assets/home-food-box.jpg"
            label="Future recipient photography — food ready to be put to use"
            position="50% 52%"
            preload
            sizes="(max-width: 760px) 100vw, 48vw"
            tone="ochre"
          />
        </Container>
      </section>

      <section className="organization-strip" data-reveal>
        <Container className="organization-strip__inner">
          <p><span>Preferences</span><b aria-hidden="true">→</b></p>
          <p><span>Incoming rescue</span><b aria-hidden="true">→</b></p>
          <p><span>Arrival</span><b aria-hidden="true">→</b></p>
          <p><span>Confirmation</span></p>
        </Container>
      </section>

      <section className="organization-intro" data-reveal>
        <Container className="organization-intro__inner">
          <MediaFrame
            alt="Temporary development photo of a close food handoff"
            className="organization-intro__media"
            devSrc="/dev-homepage-assets/home-handoff-close.jpg"
            label="Future recipient photography — a respectful receiving handoff"
            position="50% 54%"
            sizes="(max-width: 760px) 100vw, 51vw"
            tone="forest"
          />
          <div>
            <p className="eyebrow">Useful by design</p>
            <h2>The right food starts with the right context.</h2>
            <p>
              Receiving organizations know their community, capacity, storage,
              and timing. The system should make room for that knowledge.
            </p>
          </div>
        </Container>
      </section>

      <section className="organization-steps">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">A calmer receiving flow</p>
            <h2>Know what is coming next.</h2>
          </div>
          <div className="organization-steps__grid">
            <RouteLine className="organization-steps__route" variant="vertical" />
            {organizationSteps.map(([number, title, copy]) => (
              <article data-reveal key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="organization-values" data-reveal>
        <Container>
          <div>
            <IconMark name="care" />
            <h3>Dignity</h3>
            <p>Receiving food should preserve choice, respect, and community context.</p>
          </div>
          <div>
            <IconMark name="record" />
            <h3>Safety</h3>
            <p>Useful information and explicit requirements belong in every handoff.</p>
          </div>
          <div>
            <IconMark name="route" />
            <h3>Communication</h3>
            <p>Participants should be able to understand where a rescue stands.</p>
          </div>
          <div>
            <IconMark name="community" />
            <h3>Reliable coordination</h3>
            <p>Clear expectations can make recurring participation easier to sustain.</p>
          </div>
        </Container>
      </section>

      <section className="organization-final" data-reveal>
        <Container>
          <p className="eyebrow eyebrow--inverse">Put good food to use</p>
          <h2>Build a clearer receiving route.</h2>
          <div>
            <ConfiguredAction
              href={siteConfig.organizationInterestUrl}
              unavailableTitle="An organization interest destination has not been configured yet."
              variant="light"
            >
              Express interest
            </ConfiguredAction>
            <ButtonLink href="/how-it-works" variant="light">How Gather works</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
