import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Explore Gather's honest, data-ready approach to measuring food rescue, service, and community reach.",
};

const measures = [
  ["Food moved", "The amount of usable surplus carried through completed rescues."],
  ["Rescues completed", "Confirmed routes from an available source to a receiving destination."],
  ["Volunteer service", "Time and completed activity connected to eligible service records."],
  ["Community reach", "Participation across businesses, organizations, volunteers, and programs."],
];

export default function ImpactPage() {
  return (
    <>
      <section className="impact-hero">
        <div aria-hidden="true" className="impact-hero__landscape">
          <span />
          <span />
          <span />
        </div>
        <Container className="impact-hero__inner">
          <p className="eyebrow eyebrow--inverse">Impact with integrity</p>
          <h1>Every rescue leaves a mark.</h1>
          <p>
            Gather is building the connective record behind food moved, service
            completed, and community participation—one confirmed rescue at a time.
          </p>
          <ButtonLink href="#impact-measures" variant="light">See what we plan to measure</ButtonLink>
        </Container>
      </section>

      <section className="impact-measures" id="impact-measures">
        <Container>
          <header>
            <p className="eyebrow eyebrow--inverse">A transparent baseline</p>
            <h2>Real numbers belong here when real reporting is ready.</h2>
            <p>
              These fields are intentionally data-ready and intentionally empty.
              Gather will not publish estimates as established impact.
            </p>
          </header>
          <div className="impact-measures__grid">
            {measures.map(([label, detail], index) => (
              <article key={label} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>—</strong>
                <h3>{label}</h3>
                <p>{detail}</p>
                <small>Reporting will appear as verified data becomes available.</small>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="impact-outcomes" data-reveal>
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">What a rescue can create</p>
            <h2>One route. Several kinds of value.</h2>
          </div>
          <div className="impact-outcomes__grid">
            <article>
              <IconMark name="food" />
              <h3>Food put to use</h3>
              <p>Usable surplus has a clearer path away from waste.</p>
            </article>
            <article>
              <IconMark name="volunteer" />
              <h3>Service made visible</h3>
              <p>Completed activity can become a useful, reviewable record.</p>
            </article>
            <article>
              <IconMark name="community" />
              <h3>Community connected</h3>
              <p>Local participants can see how their part relates to the whole.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="impact-reporting" data-reveal>
        <Container className="impact-reporting__inner">
          <MediaFrame
            alt=""
            className="impact-reporting__media"
            label="Future reporting visual — a clear record of confirmed rescues"
            sizes="(max-width: 760px) 100vw, 50vw"
            tone="sage"
          />
          <div>
            <p className="eyebrow eyebrow--inverse">Reporting principles</p>
            <h2>Clarity before scale.</h2>
            <ul>
              <li>Count confirmed activity, not aspiration.</li>
              <li>Explain what each measure includes.</li>
              <li>Keep community dignity ahead of promotional storytelling.</li>
              <li>Improve reporting as the operating model matures.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="impact-future" data-reveal>
        <Container className="impact-future__inner">
          <div>
            <p className="eyebrow">Where the route begins</p>
            <h2>Rooted in Colorado. Built to grow with community.</h2>
            <p>
              Gather’s early direction is shaped by Colorado communities. Future
              growth should follow real local readiness, relationships, and need.
            </p>
          </div>
          <div aria-hidden="true" className="colorado-field">
            <RouteLine variant="wide" />
            <span>CO</span>
          </div>
        </Container>
      </section>
    </>
  );
}
