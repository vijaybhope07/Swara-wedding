import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";

import { wedding, buildWhatsAppShareUrl } from "@/config/wedding";
import { GaneshaIllustration, HeroPetals, MandapIllustration } from "./Ornaments";

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.22, 0.61, 0.36, 1] },
});

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const motionProps = (delay: number) =>
    reduceMotion ? {} : stagger(delay);

  const shareOnWhatsApp = () => {
    const siteUrl = typeof window === "undefined" ? "" : window.location.origin;
    window.open(buildWhatsAppShareUrl(siteUrl), "_blank", "noopener,noreferrer");
  };

  return (
    <header className="wedding-page" id="top">
      <div className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Back to top">
          <span className="brand-monogram">
            S<span>&amp;</span>S
          </span>
          <span className="brand-caption">
            Swaranjali &amp; Saurabh
            <br />
            01 · 01 · 2027
          </span>
        </a>
        <nav className="top-nav" aria-label="Wedding sections">
          <a href="#invitation">Invitation</a>
          <a href="#couple">Couple</a>
          <a href="#events">Events</a>
          <a href="#venue">Venue</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <button type="button" className="header-cta" onClick={shareOnWhatsApp}>
          Share Invite
          <MessageCircle aria-hidden="true" />
        </button>
      </div>

      <section className="hero-section" aria-label="Wedding welcome">
        <HeroPetals />

        <div className="hero-content">
          <div className="hero-copy">
            <motion.div {...motionProps(0.1)}>
              <GaneshaIllustration className="ganesha-illustration" />
              <p className="ganesha-mantra">{wedding.mantras.ganesh}</p>
            </motion.div>

            <motion.p className="hero-kicker" {...motionProps(0.35)}>
              Together With Their Families
            </motion.p>

            <motion.h1 className="hero-title" {...motionProps(0.55)}>
              <span>Swaranjali</span>
              <em>&amp;</em>
              <span>Saurabh</span>
            </motion.h1>

            <motion.p className="hero-subtitle" {...motionProps(0.75)}>
              A Celebration of Love, Tradition &amp; Forever
            </motion.p>

            <motion.div {...motionProps(0.9)}>
              <div className="hero-rule" aria-hidden="true">
                <i />
                <span>❦</span>
                <i />
              </div>
              <p className="hero-save-date">Save The Date</p>
              <p className="hero-date">01 January 2027</p>
              <p className="hero-time">
                Friday <span>•</span> 3:43 PM Muhurat
              </p>
              <p className="hero-venue">
                Shripati Mangal Karyalaya
                <span> Satara, Maharashtra</span>
              </p>
            </motion.div>

            <motion.div {...motionProps(1.05)}>
              <a className="button button-primary hero-button" href="#invitation">
                Open Wedding Invitation
                <ChevronDown aria-hidden="true" />
              </a>
              <p className="hero-family">
                Invitation From · Jadhav &amp; Ahirekar Family
              </p>
            </motion.div>
          </div>

          <motion.div
            className="hero-art"
            {...(reduceMotion
              ? {}
              : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.4, delay: 0.35, ease: [0.22, 0.61, 0.36, 1] } })}
          >
            <MandapIllustration className="mandap-illustration" />
            <p className="hero-art-note">Shripati Mangal Karyalaya</p>
            <p className="hero-side-note" aria-hidden="true">
              Satara · 01 · 01 · 2027
            </p>
          </motion.div>
        </div>

        <a className="scroll-cue" href="#invitation">
          Scroll
          <ChevronDown aria-hidden="true" />
        </a>
      </section>
    </header>
  );
}
