"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/ui/media-frame";
import { RouteLine } from "@/components/ui/route-line";

const roles = [
  {
    name: "Volunteer",
    copy: "Give your time. Move food. Strengthen your community.",
    cta: "Explore volunteering",
    href: "/volunteers",
    devSrc: "/dev-homepage-assets/home-handoff-close.jpg",
    alt: "Temporary development photo of a close food handoff",
    label: "Photo direction: a volunteer completes a handoff",
    position: "50% 54%",
  },
  {
    name: "Business",
    copy: "Put useful surplus to better use.",
    cta: "For businesses",
    href: "/businesses",
    devSrc: "/dev-homepage-assets/home-business-packing.jpg",
    alt: "Temporary development photo of food being packed in a kitchen",
    label: "Photo direction: a business prepares useful surplus",
    position: "50% 48%",
  },
  {
    name: "Organization",
    copy: "Receive food your community can use.",
    cta: "For organizations",
    href: "/organizations",
    devSrc: "/dev-homepage-assets/home-food-box.jpg",
    alt: "Temporary development photo of a box of fresh food",
    label: "Photo direction: useful food arrives at its destination",
    position: "50% 52%",
  },
  {
    name: "School or program",
    copy: "Make meaningful service easier to discover.",
    cta: "For schools & programs",
    href: "/schools",
    devSrc: "/dev-homepage-assets/home-community-team.jpg",
    alt: "Temporary development photo of people packing food together",
    label: "Photo direction: students take part in a local rescue",
    position: "50% 50%",
  },
  {
    name: "Support Gather",
    copy: "Help more rescues happen.",
    cta: "Support Gather",
    href: "/support",
    devSrc: "/dev-homepage-assets/home-handoff-close.jpg",
    alt: "Temporary development photo of a food handoff",
    label: "Photo direction: support powers the next handoff",
    position: "50% 57%",
  },
] as const;

export function HomeJoinSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = roles[activeIndex];

  return (
    <>
      <div className="home-join__desktop">
        <div className="home-join__media-field">
          {roles.map((role, index) => (
            <MediaFrame
              alt={role.alt}
              className={`home-join__media${index === activeIndex ? " home-join__media--active" : ""}`}
              devSrc={role.devSrc}
              key={role.href}
              label={role.label}
              position={role.position}
              sizes="(max-width: 980px) 62vw, 49vw"
              tone={index % 2 ? "moss" : "forest"}
            />
          ))}
          <div className="home-join__media-shade" />
          <RouteLine className="home-join__route" variant="home-join" />
          <div aria-live="polite" className="home-join__active-copy">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span>
            <p>{active.copy}</p>
            <ButtonLink href={active.href} variant="light">{active.cta}</ButtonLink>
          </div>
        </div>
        <div className="home-join__role-list" aria-label="Choose a way to get involved">
          {roles.map((role, index) => (
            <button
              aria-pressed={index === activeIndex}
              key={role.href}
              onClick={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              type="button"
            >
              <span>{role.name}</span>
              <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
            </button>
          ))}
        </div>
      </div>

      <div className="home-join__mobile">
        <MediaFrame
          alt="Temporary development photo of a food handoff"
          className="home-join__mobile-photo"
          devSrc="/dev-homepage-assets/home-handoff-close.jpg"
          label="Photo direction: a community handoff in motion"
          position="50% 54%"
          sizes="92vw"
          tone="forest"
        />
        {roles.map((role, index) => (
          <Link href={role.href} key={role.href}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{role.name}</h3><p>{role.copy}</p></div>
            <b aria-hidden="true">↗</b>
          </Link>
        ))}
      </div>
    </>
  );
}
