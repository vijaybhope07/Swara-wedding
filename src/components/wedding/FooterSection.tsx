import { wedding } from "@/config/wedding";
import { GaneshaIllustration } from "./Ornaments";
import { Reveal } from "./Reveal";

export function FooterSection() {
  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <div className="section-wrap">
        <Reveal>
          <div className="footer-ornament" aria-hidden="true">
            <i />
            <span>❦</span>
            <i />
          </div>
          <span className="section-eyebrow">{wedding.footer.heading}</span>
          <p className="footer-message">{wedding.footer.message}</p>

          <p className="footer-couple">
            Swaranjali <em>&amp;</em> Saurabh
          </p>
          <p className="footer-date">{wedding.date.displayShort}</p>
          <p className="footer-family">Jadhav &amp; Ahirekar Family</p>

          <GaneshaIllustration className="ganesha-illustration" />
          <p className="footer-mantra">{wedding.mantras.closing}</p>

          <nav className="footer-nav" aria-label="Wedding sections">
            <a href="#invitation">Invitation</a>
            <a href="#couple">Couple</a>
            <a href="#events">Events</a>
            <a href="#venue">Venue</a>
            <a href="#gallery">Gallery</a>
            <a href="#share">Share</a>
          </nav>
        </Reveal>
      </div>
    </footer>
  );
}
