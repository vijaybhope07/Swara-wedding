import { CalendarDays, Clock, MapPin, Navigation } from "lucide-react";

import { wedding } from "@/config/wedding";
import { MandapIllustration } from "./Ornaments";
import { Reveal } from "./Reveal";

export function VenueSection() {
  return (
    <section
      className="venue-section section-pad section-wrap"
      id="venue"
      aria-labelledby="venue-heading"
    >
      <div className="venue-wrap">
        <Reveal>
          <div className="venue-art-card">
            <p className="venue-art-kicker">The Wedding Destination</p>
            <div className="venue-art">
              <MandapIllustration className="mandap-illustration" />
            </div>
            <p className="venue-art-caption">Where forever begins</p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="venue-copy">
            <span className="section-eyebrow">Satara · Maharashtra</span>
            <div className="section-flourish section-flourish--left" aria-hidden="true">
              <i />
              <b>❦</b>
              <i />
            </div>
            <h2 id="venue-heading">{wedding.venue.name}</h2>
            <address>
              {wedding.venue.addressLines.map((line) => (
                <span key={line} style={{ display: "block" }}>{line}</span>
              ))}
            </address>

            <div className="venue-meta">
              <div>
                <CalendarDays aria-hidden="true" />
                Friday, 1 January 2027
              </div>
              <div>
                <Clock aria-hidden="true" />
                Wedding Muhurat · 3:43 PM IST
              </div>
              <div>
                <MapPin aria-hidden="true" />
                Nisrale Phata (Khodad), Satara
              </div>
            </div>

            <div className="venue-actions">
              <a
                className="button button-primary"
                href={wedding.venue.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <Navigation aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={wedding.venue.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
                <MapPin aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="venue-map">
          <iframe
            title="Map to Shripati Mangal Karyalaya"
            src={wedding.venue.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Reveal>
    </section>
  );
}
