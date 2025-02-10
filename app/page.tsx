"use client";

import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Roadmap } from "@/components/sections/Roadmap";
import { FAQ } from "@/components/sections/FAQ";
import { Navbar } from "@/components/Navbar";
import { RequestPitchDeck } from "@/components/modals/RequestPitchDeck";
import { ScheduleCall } from "@/components/modals/ScheduleCall";

export default function Home() {
  return (
    <main className="relative">
      <div className="gradient-bg" />
      <Navbar />
      <Hero />
      <Intro />
      <Roadmap />
      <FAQ />
      <RequestPitchDeck />
      <ScheduleCall />
    </main>
  );
}