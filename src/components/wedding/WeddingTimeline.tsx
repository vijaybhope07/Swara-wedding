import { Clock, MapPin } from "lucide-react";

import type { ReactElement } from "react";

import { wedding, type WeddingEvent } from "@/config/wedding";
import {
  EngagementIllustration,
  HaldiIllustration,
  SupariIllustration,
  WeddingCeremonyIllustration,
} from "./EventIllustrations";
import { Reveal } from "./Reveal";

const eventIllustrations: Record<WeddingEvent["icon"], () => ReactElement> = {
  flower: SupariIllustration,
  gem: EngagementIllustration,
  sun: HaldiIllustration,
  heart: WeddingCeremonyIllustration,
};

function EventCard({ event, delay }: { event: WeddingEvent; delay: number }) {
  const Illustration = eventIllustrations[event.icon];

  return (
    <Reveal delay={delay} className={event.featured ? "event-reveal--featured" : undefined}>
      <article className={`event-card${event.featured ? " event-card--featured" : ""}`}>
        <p className="event-number">{event.number}</p>

        {/* Rich illustrated icon */}
        <div className="event-illustration" aria-hidden="true">
          <Illustration />
        </div>

        <h3>{event.title}</h3>
        <p className="event-date">{event.date}</p>
        <p className="event-time">
          <Clock aria-hidden="true" />
          {event.time}
          {event.featured ? " · Muhurat" : ""}
        </p>
        <p className="event-description">{event.description}</p>
        {event.featured ? (
          <p className="event-muhurta">Shripati Mangal Karyalaya</p>
        ) : null}
      </article>
    </Reveal>
  );
}

export function WeddingTimeline() {
  return (
    <section
      className="events-section section-pad section-wrap"
      id="events"
      aria-labelledby="events-heading"
    >
      <Reveal>
        <div className="section-heading">
          <span className="section-eyebrow">The Wedding Celebrations</span>
          <div className="section-flourish" aria-hidden="true">
            <i />
            <b>❦</b>
            <i />
          </div>
          <h2 id="events-heading">A Day Filled With Rituals &amp; Love</h2>
          <p>A Day Filled With Love, Rituals &amp; Beautiful Memories.</p>
        </div>
      </Reveal>

      <div className="events-grid">
        {wedding.events.map((event, index) => (
          <EventCard key={event.title} event={event} delay={0.08 * index} />
        ))}
      </div>

      <Reveal delay={0.15}>
        <p className="events-venue-note">
          <MapPin aria-hidden="true" />
          Shripati Mangal Karyalaya · Pune-Bangalore Highway, Nisrale Phata
          (Khodad), Satara
        </p>
      </Reveal>
    </section>
  );
}
