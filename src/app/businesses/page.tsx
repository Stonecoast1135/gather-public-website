import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfiguredAction } from "@/components/ui/configured-action";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { RouteLine } from "@/components/ui/route-line";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "For food businesses",
  description:
    "See how restaurants, grocery stores, cafés, farms, and producers can prepare surplus food for a coordinated local rescue.",
};

const businessFlow = [
  ["Post", "Describe what is available and when it can be collected."],
  ["Match", "Make the opportunity visible to the right local participants."],
  ["Volunteer", "A volunteer can claim the route and prepare for pickup."],
  ["Delivery", "Food moves to an organization that can put it to use."],
  ["Complete", "The receiving handoff is confirmed."],
  ["History", "The business keeps a record of completed rescue activity."],
];

export default function BusinessesPage() {
  return (
    <>
      <section className="business-hero">
        <Container className="business-hero__inner">
          <div className="business-hero__copy">
            <p className="eyebrow">For food businesses</p>
            <h1>Good surplus deserves a better destination.</h1>
            <p>
              Gather is designed for restaurants, grocery stores, cafés, farms,
              and producers that want a clearer path for usable surplus food.
            </p>
            <ConfiguredAction
              href={siteConfig.businessInterestUrl}
              unavailableTitle="A business interest destination has not been configured yet."
            >
              Express interest
            </ConfiguredAction>
          </div>
          <MediaFrame
            alt="Temporary development photo of food being packed in a kitchen"
            className="business-hero__media"
            devSrc="/dev-homepage-assets/home-business-packing.jpg"
            label="Future business photography — surplus prepared for rescue"
            position="52% 48%"
            preload
            sizes="(max-width: 760px) 100vw, 52vw"
            tone="moss"
          />
        </Container>
      </section>

      <section className="business-flow">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">The business route</p>
            <h2>Post once. Follow the food through.</h2>
          </div>
          <div className="business-flow__track">
            <RouteLine className="business-flow__route" variant="wide" />
            {businessFlow.map(([title, copy], index) => (
              <article data-reveal key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="business-product" data-reveal>
        <Container className="business-product__inner">
          <div>
            <p className="eyebrow eyebrow--inverse">Operational clarity</p>
            <h2>Keep the handoff specific.</h2>
            <p>
              Useful pickup details make it easier for a volunteer to arrive
              prepared and for staff to complete the handoff with less ambiguity.
            </p>
            <ul>
              <li>Food description and handling context</li>
              <li>Pickup window and access notes</li>
              <li>Progress from available to complete</li>
            </ul>
          </div>
          <PhoneFrame
            eyebrow="New rescue"
            items={["Describe the food", "Set the pickup window", "Review before posting"]}
            status="Draft rescue"
            title="Share surplus clearly"
          />
        </Container>
      </section>

      <section className="business-value" data-reveal>
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">Business value</p>
            <h2>Less uncertainty around every rescue.</h2>
          </div>
          <div className="business-value__grid">
            <article><IconMark name="route" /><h3>Clearer coordination</h3><p>Keep route details and handoff context in view.</p></article>
            <article><IconMark name="record" /><h3>Rescue history</h3><p>Maintain a useful record of confirmed completed activity.</p></article>
            <article><IconMark name="community" /><h3>Local participation</h3><p>Make a business’s role in the movement easier to understand.</p></article>
          </div>
        </Container>
      </section>

      <section className="business-integrations" data-reveal>
        <Container className="business-integrations__inner">
          <div>
            <p className="eyebrow">Future direction</p>
            <h2>Designed to grow into real operations.</h2>
            <p>
              Future integrations may reduce duplicate work for participating
              businesses. No integrations are represented as available today.
            </p>
          </div>
          <div className="business-integrations__status">
            <span>Future integration architecture</span>
            <strong>Not yet available</strong>
          </div>
        </Container>
      </section>

      <section className="business-final" data-reveal>
        <Container>
          <p className="eyebrow eyebrow--inverse">A better destination</p>
          <h2>Give good food somewhere useful to go.</h2>
          <div>
            <ConfiguredAction
              href={siteConfig.businessInterestUrl}
              unavailableTitle="A business interest destination has not been configured yet."
              variant="light"
            >
              Express interest
            </ConfiguredAction>
            <ButtonLink href="/how-it-works" variant="light">See how Gather works</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
