import { wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

export function FamilySection() {
  return (
    <section
      className="family-section section-pad section-wrap"
      id="family"
      aria-labelledby="family-heading"
    >
      <Reveal>
        <div className="family-card">
          <span className="section-eyebrow">{wedding.family.eyebrow}</span>
          <div className="section-flourish" aria-hidden="true">
            <i />
            <b>❦</b>
            <i />
          </div>
          <h2 id="family-heading">{wedding.family.heading}</h2>
          <p className="family-invitation-message">
            {wedding.families.heading}
          </p>
          <p className="family-invitation-message">{wedding.family.message}</p>
          <p className="family-invitation-message">
            {wedding.family.messageSecond}
          </p>

          <p className="family-signature family-signature--large">
            <i aria-hidden="true" />
            Jadhav Family <em>&amp;</em> Ahirekar Family
            <i aria-hidden="true" />
          </p>

          {/* Editable placeholders: replace each note with the real names. */}
          <div className="family-placeholder-grid">
            {wedding.family.placeholders.map((placeholder) => (
              <div className="family-placeholder" key={placeholder.title}>
                <i aria-hidden="true" />
                {placeholder.title}
                <small>
                  <em>{placeholder.note}</em>
                </small>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
