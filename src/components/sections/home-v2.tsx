import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";
import { HomeJoinSelector } from "@/components/sections/home-join-selector";

const journey = [
  {
    number: "01",
    label: "Surplus",
    devSrc: "/dev-homepage-assets/home-business-packing.jpg",
    alt: "Temporary development photo of food being packed in a kitchen",
    direction: "Photo direction: useful surplus is prepared for pickup",
    position: "52% 47%",
    tone: "moss" as const,
  },
  {
    number: "02",
    label: "Connected",
    devSrc: "/dev-homepage-assets/home-community-team.jpg",
    alt: "Temporary development photo of people organizing food together",
    direction: "Photo direction: the right people get connected",
    position: "50% 50%",
    tone: "sage" as const,
  },
  {
    number: "03",
    label: "Moved",
    devSrc: "/dev-homepage-assets/home-food-box.jpg",
    alt: "Temporary development photo of a packed box of food",
    direction: "Photo direction: a volunteer moves the rescue",
    position: "50% 55%",
    tone: "forest" as const,
  },
  {
    number: "04",
    label: "Delivered",
    devSrc: "/dev-homepage-assets/home-handoff-close.jpg",
    alt: "Temporary development photo of a food handoff",
    direction: "Photo direction: food is delivered with care",
    position: "48% 56%",
    tone: "ochre" as const,
  },
];

const measures = [
  "Food rescued",
  "Rescues completed",
  "Volunteer hours",
  "Participating businesses",
  "Recipient organizations",
];

export function HomeJoin() {
  return (
    <section aria-labelledby="home-join-title" className="home-join" data-reveal>
      <Container className="home-join__inner">
        <div className="home-join__heading">
          <div>
            <p className="eyebrow eyebrow--inverse">One movement. Many ways in.</p>
            <h2 id="home-join-title">Join the movement</h2>
          </div>
          <p>There’s more than one way to keep good food moving.</p>
        </div>
        <HomeJoinSelector />
      </Container>
      <div aria-hidden="true" className="home-join__transition"><i /></div>
    </section>
  );
}

export function HomeHow() {
  return (
    <section aria-labelledby="home-how-title" className="home-how" data-reveal>
      <Container className="home-how__inner">
        <header className="home-how__heading">
          <div>
            <p className="eyebrow">How Gather works</p>
            <h2 id="home-how-title">A better path for good food.</h2>
          </div>
          <div>
            <p>
              Gather helps connect surplus food, volunteers, and recipient organizations in one clear rescue journey.
            </p>
            <ButtonLink href="/how-it-works" variant="text">See the full story</ButtonLink>
          </div>
        </header>

        <div className="home-how__journey" aria-label="The four moments in a Gather rescue">
          <RouteLine className="home-how__route" variant="home-process" />
          {journey.map((step, index) => (
            <article className={`home-how__step home-how__step--${index + 1}`} key={step.number}>
              <MediaFrame
                alt={step.alt}
                className="home-how__photo"
                devSrc={step.devSrc}
                label={step.direction}
                position={step.position}
                sizes="(max-width: 700px) 82vw, (max-width: 1100px) 42vw, 20vw"
                tone={step.tone}
              />
              <div><span>{step.number}</span><h3>{step.label}</h3></div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeMission() {
  return (
    <section aria-labelledby="home-mission-title" className="home-mission" data-reveal>
      <Container className="home-mission__inner">
        <MediaFrame
          alt="Temporary development photo of fresh food being handed to another person"
          className="home-mission__photo"
          devSrc="/dev-homepage-assets/home-handoff-close.jpg"
          label="Photo direction: a dignified food handoff in the community"
          position="50% 52%"
          sizes="(max-width: 760px) 100vw, 92vw"
          tone="ochre"
        />
        <div className="home-mission__panel">
          <p className="eyebrow eyebrow--inverse">Why Gather exists</p>
          <h2 id="home-mission-title">Good food deserves somewhere to go.</h2>
          <p>
            Useful surplus should not be thrown away when organizations nearby can use it—and community members are ready to help move it.
          </p>
        </div>
      </Container>
    </section>
  );
}

export function HomeImpact() {
  return (
    <section aria-labelledby="home-impact-title" className="home-impact" data-reveal>
      <Container className="home-impact__inner">
        <div className="home-impact__story">
          <div className="home-impact__copy">
            <p className="eyebrow eyebrow--inverse">Transparent by design</p>
            <h2 id="home-impact-title">Every rescue leaves a mark.</h2>
            <p>
              Gather intends impact reporting to grow from real completed rescue activity—not estimates presented as fact.
            </p>
            <ButtonLink href="/impact" variant="light">Explore impact</ButtonLink>
          </div>
          <MediaFrame
            alt="Temporary development photo of fresh food prepared for community use"
            className="home-impact__photo"
            devSrc="/dev-homepage-assets/home-food-box.jpg"
            label="Photo direction: food ready to create community impact"
            position="50% 54%"
            sizes="(max-width: 800px) 100vw, 42vw"
            tone="forest"
          />
          <RouteLine className="home-impact__route" variant="home-impact" />
        </div>
        <div className="home-impact__metrics-intro">
          <p>Live community metrics will appear here as Gather grows.</p>
        </div>
        <dl className="home-impact__measures">
          {measures.map((measure) => (
            <div key={measure}><dd aria-label="No value reported yet">—</dd><dt>{measure}</dt></div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function HomeSupport() {
  return (
    <section aria-labelledby="home-support-title" className="home-support" data-reveal>
      <Container className="home-support__inner">
        <MediaFrame
          alt="Temporary development photo of people working together around food"
          className="home-support__photo"
          devSrc="/dev-homepage-assets/home-community-team.jpg"
          label="Photo direction: a community brought together by a rescue"
          position="50% 49%"
          sizes="(max-width: 760px) 100vw, 68vw"
          tone="moss"
        />
        <div className="home-support__copy">
          <p className="eyebrow">Keep the route moving</p>
          <h2 id="home-support-title">Power the next rescue.</h2>
          <p>Your support helps Gather connect more food, more volunteers, and more communities.</p>
          <div>
            <ButtonLink href="/support">Support Gather</ButtonLink>
            <ButtonLink href="/support" variant="secondary">Partner with Gather</ButtonLink>
          </div>
        </div>
        <div aria-hidden="true" className="home-support__signal"><span /><i /></div>
      </Container>
    </section>
  );
}
