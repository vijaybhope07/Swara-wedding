import { wedding } from "@/config/wedding";
import { GaneshaIllustration } from "./Ornaments";
import { Reveal } from "./Reveal";

export function InvitationMessage() {
  return (
    <section className="invitation-section section-wrap" id="invitation" aria-labelledby="invitation-heading">
      <Reveal>
        <div className="invitation-card">
          <span className="invitation-corner invitation-corner--tl" aria-hidden="true">❧</span>
          <span className="invitation-corner invitation-corner--tr" aria-hidden="true">❧</span>
          <span className="invitation-corner invitation-corner--bl" aria-hidden="true">❧</span>
          <span className="invitation-corner invitation-corner--br" aria-hidden="true">❧</span>

          <GaneshaIllustration className="ganesha-illustration" />

          <div className="section-heading">
            <span className="section-eyebrow" id="invitation-heading">
              {wedding.invitation.heading}
            </span>
            <div className="section-flourish" aria-hidden="true">
              <i />
              <b>❦</b>
              <i />
            </div>
            <h2>Swaranjali &amp; Saurabh</h2>
          </div>

          {wedding.invitation.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="invitation-message">
              {paragraph}
            </p>
          ))}

          <p className="family-signature">
            <i aria-hidden="true" />
            Jadhav Family <em>&amp;</em> Ahirekar Family
            <i aria-hidden="true" />
          </p>
        </div>
      </Reveal>
    </section>
  );
}
