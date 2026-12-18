import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { CoupleSection } from "@/components/wedding/CoupleSection";
import { CountdownTimer } from "@/components/wedding/CountdownTimer";
import { DivineIntro } from "@/components/wedding/DivineIntro";
import { FamilySection } from "@/components/wedding/FamilySection";
import { FooterSection } from "@/components/wedding/FooterSection";
import { GallerySection } from "@/components/wedding/GallerySection";
import { HeroSection } from "@/components/wedding/HeroSection";
import { InvitationMessage } from "@/components/wedding/InvitationMessage";
import { ShareSection } from "@/components/wedding/ShareSection";
import { VenueSection } from "@/components/wedding/VenueSection";
import { WeddingTimeline } from "@/components/wedding/WeddingTimeline";

export const Route = createFileRoute("/")({
  head: () => ({
    title: "Swaranjali & Saurabh · Wedding Invitation · 01 January 2027",
    meta: [
      {
        name: "description",
        content:
          "Swaranjali Jadhav weds Saurabh Ahirekar — Friday, 1 January 2027 at 3:43 PM, Shripati Mangal Karyalaya, Satara. Invitation from the Jadhav & Ahirekar Family.",
      },
      {
        property: "og:title",
        content: "Swaranjali & Saurabh — Wedding Invitation",
      },
      {
        property: "og:description",
        content:
          "Join us on Friday, 1 January 2027 · 3:43 PM at Shripati Mangal Karyalaya, Satara, Maharashtra.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WeddingInvitation,
});

function WeddingInvitation() {
  const [introDone, setIntroDone] = useState(false);

  // Single Audio instance shared between DivineIntro (which starts it on the
  // Enter button tap) and the page (which keeps it looping forever after).
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/wedding-song.mp3");
    audio.loop = true;
    audio.volume = 1;
    audio.preload = "auto";
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  return (
    <>
      {/* Intro: Phase 1 = "Enter" splash (starts audio), Phase 2 = mandap animation */}
      <DivineIntro audioRef={audioRef} onComplete={() => setIntroDone(true)} />

      {/* Main site — rendered immediately but hidden until intro finishes */}
      <div
        style={{
          opacity: introDone ? 1 : 0,
          transition: "opacity 0.7s ease",
          pointerEvents: introDone ? "auto" : "none",
        }}
        aria-hidden={!introDone}
      >
        <HeroSection />
        <InvitationMessage />
        <CoupleSection />
        <WeddingTimeline />
        <CountdownTimer />
        <VenueSection />
        <FamilySection />
        <GallerySection />
        <ShareSection />
        <FooterSection />
      </div>
    </>
  );
}
