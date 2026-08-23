import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="home-hero">
      <Container className="home-hero__container">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow">Food rescue, connected.</p>
          <h1 id="home-hero-title">
            Keep good food <em>moving.</em>
          </h1>
          <p className="home-hero__lede">
            Gather connects surplus food with nearby organizations through
            volunteers ready to help.
          </p>
          <div className="home-hero__actions">
            <ButtonLink href="/how-it-works">See how Gather works</ButtonLink>
            <ButtonLink href="/get-involved" variant="secondary">
              Join the movement
            </ButtonLink>
          </div>
          <Link className="home-hero__business-link" href="/businesses">
            <span aria-hidden="true" />
            Have food to donate?
            <b aria-hidden="true">↗</b>
          </Link>
        </div>

        <div className="home-hero__visual">
          <MediaFrame
            alt="Temporary development photo of food being packed in a kitchen"
            className="home-hero__frame home-hero__frame--source"
            devSrc="/dev-homepage-assets/home-business-packing.jpg"
            label="Future documentary photography — food prepared for rescue"
            position="54% 48%"
            preload
            sizes="(max-width: 700px) 76vw, (max-width: 1024px) 43vw, 27vw"
            tone="moss"
          />
          <MediaFrame
            alt="Temporary development photo of a food handoff"
            className="home-hero__frame home-hero__frame--handoff"
            devSrc="/dev-homepage-assets/home-handoff-close.jpg"
            label="Future documentary photography — a careful handoff"
            position="50% 55%"
            sizes="(max-width: 700px) 48vw, (max-width: 1024px) 30vw, 18vw"
            tone="ochre"
          />
          <MediaFrame
            alt="Temporary development photo of people packing food together"
            className="home-hero__frame home-hero__frame--community"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future documentary photography — community in motion"
            position="50% 50%"
            sizes="(max-width: 700px) 48vw, (max-width: 1024px) 30vw, 18vw"
            tone="forest"
          />
          <RouteLine className="home-hero__route home-hero__route--desktop" />
          <RouteLine
            className="home-hero__route home-hero__route--mobile"
            variant="hero-mobile"
          />
          <p className="home-hero__sequence">
            <span>Prepared</span>
            <i aria-hidden="true" />
            <span>Connected</span>
            <i aria-hidden="true" />
            <span>Shared</span>
          </p>
        </div>
      </Container>
      <div aria-hidden="true" className="home-hero__landform">
        <span />
      </div>
    </section>
  );
}
