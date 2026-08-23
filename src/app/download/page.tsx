import type { Metadata } from "next";
import { ButtonLink, DisabledAction } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { RouteLine } from "@/components/ui/route-line";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Download Gather",
  description:
    "Explore the Gather app experience for discovering, coordinating, and recording food-rescue activity. Mobile availability is coming soon.",
};

export default function DownloadPage() {
  return (
    <>
      <section className="download-hero">
        <Container className="download-hero__inner">
          <div className="download-hero__copy">
            <p className="eyebrow eyebrow--inverse">The Gather experience</p>
            <h1>Carry the movement with you.</h1>
            <p>
              Discover available rescues, understand each handoff, and keep a
              record of completed activity in one focused experience.
            </p>
            <div className="download-hero__actions">
              <span>iOS · Coming soon</span>
              <span>Android · Coming soon</span>
            </div>
          </div>
          <div className="download-hero__phones">
            <PhoneFrame
              className="phone-frame--rear"
              eyebrow="Nearby"
              items={["Pickup window", "Destination context", "Route details"]}
              status="Available rescue"
              title="Find a rescue"
            />
            <PhoneFrame
              className="phone-frame--front"
              eyebrow="In progress"
              items={["Prepare", "Pick up", "Deliver"]}
              status="Next: pickup"
              title="Follow the handoff"
            />
            <RouteLine className="download-hero__route" variant="arc" />
          </div>
        </Container>
      </section>

      <section className="download-workflow">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">Built around the rescue</p>
            <h2>One clear flow from discovery to record.</h2>
          </div>
          <div className="download-workflow__grid">
            <article data-reveal><span>01</span><IconMark name="route" /><h3>Discover</h3><p>See an opportunity and the practical context behind it.</p></article>
            <article data-reveal><span>02</span><IconMark name="volunteer" /><h3>Choose</h3><p>Claim a rescue when it fits your availability and route.</p></article>
            <article data-reveal><span>03</span><IconMark name="care" /><h3>Complete</h3><p>Move through pickup and delivery with clear handoff information.</p></article>
            <article data-reveal><span>04</span><IconMark name="record" /><h3>Record</h3><p>Keep confirmed activity together after the rescue is complete.</p></article>
          </div>
        </Container>
      </section>

      <section className="download-platforms" data-reveal>
        <Container className="download-platforms__inner">
          <header>
            <p className="eyebrow">Availability</p>
            <h2>Choose the platform when it is ready.</h2>
            <p>No store badge or download link is shown before a real destination exists.</p>
          </header>
          <div className="download-platforms__options">
            <article>
              <span aria-hidden="true">iOS</span>
              <h3>Gather for iPhone</h3>
              <p>Coming soon</p>
              <DisabledAction title="An App Store destination is not available yet." variant="secondary">App Store coming soon</DisabledAction>
            </article>
            <article>
              <span aria-hidden="true">Android</span>
              <h3>Gather for Android</h3>
              <p>Coming soon</p>
              <DisabledAction title="A Google Play destination is not available yet." variant="secondary">Google Play coming soon</DisabledAction>
            </article>
            <article>
              <span aria-hidden="true">Web</span>
              <h3>Gather on the web</h3>
              <p>{siteConfig.appUrl ? "Available from the configured Gather app URL." : "A public web app destination is not configured."}</p>
              {siteConfig.appUrl ? (
                <ButtonLink href={siteConfig.appUrl} variant="secondary">Open web app</ButtonLink>
              ) : (
                <DisabledAction title="The Gather web app URL is not configured." variant="secondary">Web app unavailable</DisabledAction>
              )}
            </article>
          </div>
        </Container>
      </section>

      <section className="download-final" data-reveal>
        <Container>
          <p className="eyebrow eyebrow--inverse">Keep good food moving</p>
          <h2>The route is bigger than the screen.</h2>
          <p>The app supports the handoff. People carry the movement.</p>
          <ButtonLink href="/get-involved" variant="light">Find your place</ButtonLink>
        </Container>
      </section>
    </>
  );
}
