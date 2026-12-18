import { CalendarPlus, MessageCircle } from "lucide-react";

import { buildGoogleCalendarUrl, buildWhatsAppShareUrl, wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

export function ShareSection() {
  const shareOnWhatsApp = () => {
    const siteUrl = typeof window === "undefined" ? "" : window.location.origin;
    window.open(buildWhatsAppShareUrl(siteUrl), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="share-section" id="share" aria-labelledby="share-heading">
      <Reveal>
        <div className="share-card section-wrap">
          <span className="share-ornament" aria-hidden="true">✦</span>
          <span className="section-eyebrow">Share The Joy</span>
          <h2 id="share-heading">Invite Your Loved Ones</h2>
          <p>
            Send the wedding invitation to your family and friends, and save the
            sacred muhurat to your calendar.
          </p>

          <div className="share-actions">
            <button
              type="button"
              className="button button-primary share-btn"
              onClick={shareOnWhatsApp}
            >
              Invite Your Loved Ones
              <MessageCircle aria-hidden="true" />
            </button>
            <a
              className="button button-outline share-btn"
              href={buildGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add To Calendar
              <CalendarPlus aria-hidden="true" />
            </a>
          </div>

          <p className="share-note">{wedding.invitationFrom} welcomes you.</p>
        </div>
      </Reveal>
    </section>
  );
}
