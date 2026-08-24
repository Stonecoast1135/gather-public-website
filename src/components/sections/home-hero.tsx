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
          <p className="eyebrow home-hero__eyebrow">Food rescue. Community power.</p>
          <h1 id="home-hero-title">
            <span>Keep</span>
            <span>good food</span>
            <span>moving.</span>
          </h1>
          <p className="home-hero__lede">
            Gather connects surplus food with nearby organizations through volunteers ready to help.
          </p>
          <div className="home-hero__actions">
            <ButtonLink href="/how-it-works">See how Gather works</ButtonLink>
            <ButtonLink href="/get-involved" variant="secondary">Join the movement</ButtonLink>
          </div>
          <Link className="home-hero__business-link" href="/businesses">
            Have food to donate? <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div aria-label="A rescue moving from surplus to community" className="home-hero__visual">
          <figure className="home-hero__stage home-hero__stage--source">
            <MediaFrame
              alt="Temporary development photo of food being packed in a kitchen"
              className="home-hero__frame home-hero__frame--source"
              devSrc="/dev-homepage-assets/home-business-packing.jpg"
              label="Photo direction: a business packs useful surplus"
              position="52% 47%"
              preload
              sizes="(max-width: 700px) 92vw, (max-width: 1024px) 55vw, 29vw"
              tone="moss"
            />
            <figcaption><span>01</span> Surplus prepared</figcaption>
          </figure>
          <figure className="home-hero__stage home-hero__stage--volunteer">
            <MediaFrame
              alt="Temporary development photo of people moving packed food"
              className="home-hero__frame home-hero__frame--volunteer"
              devSrc="/dev-homepage-assets/home-community-team.jpg"
              eager
              label="Photo direction: a volunteer moves the rescue"
              position="52% 51%"
              sizes="(max-width: 700px) 68vw, (max-width: 1024px) 36vw, 19vw"
              tone="forest"
            />
            <figcaption><span>02</span> Volunteer connected</figcaption>
          </figure>
          <figure className="home-hero__stage home-hero__stage--handoff">
            <MediaFrame
              alt="Temporary development photo of a food handoff"
              className="home-hero__frame home-hero__frame--handoff"
              devSrc="/dev-homepage-assets/home-handoff-close.jpg"
              eager
              label="Photo direction: food reaches the people who can use it"
              position="48% 55%"
              sizes="(max-width: 700px) 55vw, (max-width: 1024px) 32vw, 17vw"
              tone="ochre"
            />
            <figcaption><span>03</span> Delivered with care</figcaption>
          </figure>
          <RouteLine className="home-hero__route" variant="home-hero" />
        </div>
      </Container>
      <div aria-hidden="true" className="home-hero__transition"><i /><i /></div>
    </section>
  );
}
