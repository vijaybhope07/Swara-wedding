import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { wedding, buildWhatsAppShareUrl } from "@/config/wedding";
import { GaneshaIllustration, HeroPetals, MandapIllustration } from "./Ornaments";

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.22, 0.61, 0.36, 1] },
});

const NAV_LINKS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#couple",     label: "Couple" },
  { href: "#events",     label: "Events" },
  { href: "#venue",      label: "Venue" },
  { href: "#gallery",    label: "Gallery" },
  { href: "#share",      label: "Share" },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const motionProps = (delay: number) =>
    reduceMotion ? {} : stagger(delay);

  const shareOnWhatsApp = () => {
    const siteUrl = typeof window === "undefined" ? "" : window.location.origin;
    window.open(buildWhatsAppShareUrl(siteUrl), "_blank", "noopener,noreferrer");
  };

  const closeMenu = () => setMenuOpen(false);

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

        {/* Desktop nav */}
        <nav className="top-nav" aria-label="Wedding sections">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>

        <div className="header-right">
          <button type="button" className="header-cta" onClick={shareOnWhatsApp}>
            Share Invite
            <MessageCircle aria-hidden="true" />
          </button>
          {/* Hamburger — mobile only */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-label="Navigation">
          <div className="mobile-nav-backdrop" onClick={closeMenu} aria-hidden="true" />
          <nav className="mobile-nav" aria-label="Wedding sections">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="mobile-nav-link" onClick={closeMenu}>
                {l.label}
              </a>
            ))}
            <button type="button" className="mobile-nav-share" onClick={() => { shareOnWhatsApp(); closeMenu(); }}>
              <MessageCircle aria-hidden="true" />
              Share Invite
            </button>
          </nav>
        </div>
      )}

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
