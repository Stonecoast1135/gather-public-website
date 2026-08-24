import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import {
  HomeHow,
  HomeImpact,
  HomeJoin,
  HomeMission,
  HomeSupport,
} from "@/components/sections/home-v2";

export const metadata: Metadata = {
  title: "Keep good food moving",
  description:
    "See how Gather helps surplus food move from local businesses to organizations that can put it to good use.",
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeJoin />
      <HomeHow />
      <HomeMission />
      <HomeImpact />
      <HomeSupport />
    </>
  );
}
