import { wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

function PortraitFrame({
  photo,
  name,
  initial,
}: {
  photo: string | null;
  name: string;
  initial: string;
}) {
  return (
    <div className="portrait-frame">
      {photo ? (
        <img
          src={photo}
          alt={`${name} — portrait`}
          loading="lazy"
          decoding="async"
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <div className="portrait-placeholder">
          <div className="portrait-orbit" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
          <span className="portrait-monogram" aria-hidden="true">{initial}</span>
          <span className="portrait-placeholder-label">Replace with photo</span>
        </div>
      )}
    </div>
  );
}

export function CoupleSection() {
  return (
    <section
      className="couple-section section-pad section-wrap"
      id="couple"
      aria-labelledby="couple-heading"
    >
      <Reveal>
        <div className="section-heading">
          <span className="section-eyebrow">The Bride &amp; The Groom</span>
          <div className="section-flourish" aria-hidden="true">
            <i /><b>❦</b><i />
          </div>
          <h2 id="couple-heading">Two Hearts, One Destiny</h2>
          <p>Bound by love, blessed by tradition.</p>
        </div>
      </Reveal>

      <div className="couple-grid">
        {/* ── Bride ── */}
        <Reveal delay={0.1}>
          <div className="couple-person">
            <PortraitFrame
              photo={wedding.bride.photo ?? null}
              name={wedding.bride.fullName}
              initial={wedding.bride.firstName.charAt(0)}
            />
            <p className="couple-role">{wedding.bride.role}</p>
            <h3>{wedding.bride.fullName}</h3>
            <p className="photo-edit-note">Jadhav Family</p>
          </div>
        </Reveal>

        <span className="couple-ampersand" aria-hidden="true">&amp;</span>

        {/* ── Groom ── */}
        <Reveal delay={0.25}>
          <div className="couple-person couple-person--groom">
            <PortraitFrame
              photo={wedding.groom.photo ?? null}
              name={wedding.groom.fullName}
              initial={wedding.groom.firstName.charAt(0)}
            />
            <p className="couple-role">{wedding.groom.role}</p>
            <h3>{wedding.groom.fullName}</h3>
            <p className="photo-edit-note">Ahirekar Family</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
