import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";

export const metadata: Metadata = {
  title: "About Gather",
  description:
    "Learn about Gather's student-founded, community-driven mission to make food rescue easier to join and understand.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <Container className="about-hero__inner">
          <div className="about-hero__copy">
            <p className="eyebrow">The people behind the idea</p>
            <h1>Student-founded. Community-driven.</h1>
            <p>
              Gather began with students looking closely at two realities that
              too often sit beside each other: good food going unused and people
              ready to help without a clear way in.
            </p>
            <ButtonLink href="#our-story">Read our story</ButtonLink>
          </div>
          <MediaFrame
            alt="Temporary development photo of a group working with food together"
            className="about-hero__media"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future founder photography — students behind Gather"
            position="50% 48%"
            preload
            sizes="(max-width: 760px) 100vw, 49vw"
            tone="moss"
          />
        </Container>
      </section>

      <section className="about-origin" id="our-story">
        <Container className="about-origin__inner">
          <div className="about-origin__index" aria-hidden="true">01</div>
          <div data-reveal>
            <p className="eyebrow">The origin</p>
            <h2>A simple question became a bigger system.</h2>
          </div>
          <div className="about-origin__essay" data-reveal>
            <p>
              What would it take to make helping with local food rescue feel
              understandable, useful, and possible within an ordinary day?
            </p>
            <p>
              Gather’s answer is not a single act of generosity. It is a clearer
              route connecting businesses with surplus, organizations that can use
              it, and volunteers willing to move it.
            </p>
          </div>
          <MediaFrame
            alt=""
            className="about-origin__media"
            label="Future editorial photography — observing food systems up close"
            sizes="(max-width: 760px) 100vw, 42vw"
            tone="ochre"
          />
        </Container>
      </section>

      <section className="about-mission" data-reveal>
        <Container className="about-mission__inner">
          <p className="eyebrow eyebrow--inverse">Our mission</p>
          <h2>Reduce food waste. Fight hunger. Make helping your community easier.</h2>
          <div className="about-mission__values">
            <article><span>01</span><h3>Dignity</h3><p>Design around respect, choice, and useful coordination.</p></article>
            <article><span>02</span><h3>Clarity</h3><p>Make the next step understandable for every participant.</p></article>
            <article><span>03</span><h3>Movement</h3><p>Turn good intentions into visible, completed action.</p></article>
          </div>
        </Container>
      </section>

      <section className="about-beliefs">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">What shapes the work</p>
            <h2>Built by listening to the route.</h2>
          </div>
          <div className="about-beliefs__strip" data-reveal>
            <MediaFrame alt="" label="Future photography — local food prepared with care" sizes="33vw" tone="moss" />
            <div>
              <IconMark name="care" />
              <h3>Human dignity first</h3>
              <p>Food rescue should never reduce people to a promotional story.</p>
            </div>
            <MediaFrame alt="" label="Future photography — a volunteer on a local route" sizes="33vw" tone="forest" />
          </div>
          <div className="about-beliefs__notes">
            <article><h3>Operational learning</h3><p>Product decisions should reflect how handoffs work in real places, not just how they look on a screen.</p></article>
            <article><h3>Community influence</h3><p>Businesses, recipient organizations, volunteers, and student groups each bring a different view of what makes a route useful.</p></article>
          </div>
        </Container>
      </section>

      <section className="about-future" data-reveal>
        <Container className="about-future__inner">
          <div>
            <p className="eyebrow eyebrow--inverse">Looking ahead</p>
            <h2>Start close. Learn carefully. Grow with purpose.</h2>
            <p>
              Gather is initially focused around Colorado and designed to expand
              later. The next chapter depends on real community relationships,
              thoughtful operations, and honest evidence.
            </p>
            <ButtonLink href="/get-involved" variant="light">Join the movement</ButtonLink>
          </div>
          <aside>
            <p className="eyebrow eyebrow--inverse">Partners</p>
            <h3>A place for future relationships.</h3>
            <p>No organizations are listed until a partnership is confirmed for public use.</p>
          </aside>
        </Container>
      </section>
    </>
  );
}
