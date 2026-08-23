import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { RouteLine } from "@/components/ui/route-line";

export const metadata: Metadata = {
  title: "Volunteer with Gather",
  description:
    "See how volunteers can discover, claim, complete, and record local food-rescue opportunities with Gather.",
};

const volunteerSteps = [
  ["01", "Discover", "See an available rescue and the practical details that come with it."],
  ["02", "Claim", "Choose an opportunity that fits your availability and route."],
  ["03", "Pick up", "Follow the source instructions for a clear, respectful handoff."],
  ["04", "Deliver", "Bring the food to the receiving destination and coordinate arrival."],
  ["05", "Verify", "Confirm completion so the rescue has a reliable outcome."],
  ["06", "Record", "Keep a useful history of completed activity and eligible service."],
];

export default function VolunteersPage() {
  return (
    <>
      <section className="volunteer-hero">
        <Container className="volunteer-hero__inner">
          <div>
            <p className="eyebrow">Volunteer on your terms</p>
            <h1>Help when it fits your day.</h1>
            <p>
              Discover nearby rescues, choose the ones that work for you, and see
              the difference your time makes.
            </p>
            <div className="volunteer-hero__actions">
              <ButtonLink href="/download">Download</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">How it works</ButtonLink>
            </div>
          </div>
          <MediaFrame
            alt="Temporary development photo of a food handoff"
            className="volunteer-hero__media"
            devSrc="/dev-homepage-assets/home-handoff-close.jpg"
            label="Future volunteer photography — a local rescue handoff"
            position="50% 54%"
            preload
            sizes="(max-width: 760px) 100vw, 48vw"
            tone="forest"
          />
        </Container>
      </section>

      <section className="volunteer-journey">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">Your rescue journey</p>
            <h2>From available to completed.</h2>
          </div>
          <div className="volunteer-journey__flow">
            <RouteLine className="volunteer-journey__route" variant="wide" />
            {volunteerSteps.map(([number, title, copy]) => (
              <article data-reveal key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="volunteer-product" data-reveal>
        <Container className="volunteer-product__inner">
          <PhoneFrame
            eyebrow="Available nearby"
            items={["Review details", "Claim the route", "Follow each handoff"]}
            status="Opportunity details"
            title="A rescue that fits"
          />
          <div>
            <p className="eyebrow eyebrow--inverse">Clear before you commit</p>
            <h2>Know what the rescue asks of you.</h2>
            <p>
              Availability, pickup context, destination information, and handoff
              guidance belong in view before a volunteer claims a route.
            </p>
            <ul>
              <li>Choose; do not get assigned.</li>
              <li>See the route before accepting.</li>
              <li>Keep coordination in one place.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="volunteer-record" data-reveal>
        <Container className="volunteer-record__inner">
          <div>
            <IconMark name="record" />
            <p className="eyebrow">Service record</p>
            <h2>Your time should be easier to understand.</h2>
            <p>
              Gather is designed to keep a record of completed activity. How that
              record is accepted by a school, club, NHS chapter, or other program
              depends on that program’s own requirements.
            </p>
          </div>
          <dl>
            <div><dt>Completed rescues</dt><dd>—</dd></div>
            <div><dt>Eligible service time</dt><dd>—</dd></div>
            <div><dt>Food moved</dt><dd>—</dd></div>
          </dl>
        </Container>
      </section>

      <section className="volunteer-final" data-reveal>
        <Container className="volunteer-final__inner">
          <MediaFrame
            alt="Temporary development photo of people working together around food"
            className="volunteer-final__media"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future volunteer photography — community effort in motion"
            position="50% 50%"
            sizes="(max-width: 760px) 100vw, 46vw"
            tone="moss"
          />
          <div>
            <p className="eyebrow eyebrow--inverse">Carry the movement</p>
            <h2>One available hour can move good food forward.</h2>
            <ButtonLink href="/download" variant="light">Explore the app</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
