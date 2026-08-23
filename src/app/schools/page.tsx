import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfiguredAction } from "@/components/ui/configured-action";
import { Container } from "@/components/ui/container";
import { IconMark } from "@/components/ui/icon-mark";
import { MediaFrame } from "@/components/ui/media-frame";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "For schools and service programs",
  description:
    "Explore how schools, NHS chapters, service clubs, youth groups, and community programs can make local service activity easier to see.",
};

export default function SchoolsPage() {
  return (
    <>
      <section className="schools-hero">
        <Container className="schools-hero__inner">
          <div>
            <p className="eyebrow">For schools and service programs</p>
            <h1>Turn service into visible community impact.</h1>
            <p>
              Gather is designed to help schools, NHS chapters, service clubs,
              youth groups, and community programs organize and understand local food-rescue activity.
            </p>
            <ConfiguredAction
              href={siteConfig.schoolInterestUrl}
              unavailableTitle="A school interest destination has not been configured yet."
            >
              Express interest
            </ConfiguredAction>
          </div>
          <MediaFrame
            alt="Temporary development photo of a group packing food together"
            className="schools-hero__media"
            devSrc="/dev-homepage-assets/home-community-team.jpg"
            label="Future student photography — a service group working together"
            position="50% 50%"
            preload
            sizes="(max-width: 760px) 100vw, 50vw"
            tone="moss"
          />
        </Container>
      </section>

      <section className="schools-value" data-reveal>
        <Container>
          <article><span>01</span><IconMark name="volunteer" /><h3>Flexible participation</h3><p>Students can choose opportunities that fit their availability.</p></article>
          <article><span>02</span><IconMark name="record" /><h3>Visible service</h3><p>Completed activity can be organized into a clearer record.</p></article>
          <article><span>03</span><IconMark name="community" /><h3>Local connection</h3><p>Service stays connected to needs and relationships nearby.</p></article>
          <article><span>04</span><IconMark name="route" /><h3>Program context</h3><p>Leaders can understand participation without managing every route.</p></article>
        </Container>
      </section>

      <section className="schools-dashboard" data-reveal>
        <Container className="schools-dashboard__inner">
          <div className="schools-dashboard__copy">
            <p className="eyebrow">Program view</p>
            <h2>A clearer picture of community service.</h2>
            <p>
              A future school-facing view can organize verified activity without
              implying that any institution or program has accepted Gather records.
            </p>
          </div>
          <div className="program-dashboard" aria-label="Example data-ready program dashboard with no reported values">
            <header><span>Program overview</span><b>Example framework</b></header>
            <dl>
              <div><dt>Participants</dt><dd>—</dd></div>
              <div><dt>Completed rescues</dt><dd>—</dd></div>
              <div><dt>Eligible service time</dt><dd>—</dd></div>
              <div><dt>Food moved</dt><dd>—</dd></div>
            </dl>
            <div className="program-dashboard__chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <p>Values appear only when verified program data is available.</p>
          </div>
        </Container>
      </section>

      <section className="schools-programs">
        <Container>
          <div className="section-heading section-heading--offset">
            <p className="eyebrow">Program fit</p>
            <h2>One platform, several service settings.</h2>
          </div>
          <div className="schools-programs__list" data-reveal>
            <article><span>01</span><h3>School service groups</h3><p>Coordinate around local opportunities with clearer participation records.</p></article>
            <article><span>02</span><h3>NHS chapters</h3><p>Use Gather activity as documentation only when it meets the chapter’s own review requirements.</p></article>
            <article><span>03</span><h3>Youth organizations</h3><p>Connect service experiences to tangible community logistics.</p></article>
            <article><span>04</span><h3>Community programs</h3><p>Give participants a more understandable way to find and complete local service.</p></article>
          </div>
        </Container>
      </section>

      <section className="schools-note" data-reveal>
        <Container>
          <IconMark name="school" />
          <p>
            Schools, NHS chapters, clubs, and programs set their own eligibility,
            supervision, documentation, and acceptance requirements. Gather does not
            represent participation or service records as officially accepted without confirmation.
          </p>
        </Container>
      </section>

      <section className="schools-final" data-reveal>
        <Container>
          <p className="eyebrow eyebrow--inverse">Make service visible</p>
          <h2>Explore a future program route with Gather.</h2>
          <div>
            <ConfiguredAction
              href={siteConfig.schoolInterestUrl}
              unavailableTitle="A school interest destination has not been configured yet."
              variant="light"
            >
              Express interest
            </ConfiguredAction>
            <ButtonLink href="/volunteers" variant="light">See the volunteer experience</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
