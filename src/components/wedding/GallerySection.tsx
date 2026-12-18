import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

type Item = (typeof wedding.gallery.items)[number];

// ── Lightbox ─────────────────────────────────────────────────────────────────
// Only fetches the image that is actually open — prev/next pre-fetch one ahead.

function Lightbox({
  items,
  index,
  onClose,
}: {
  items: readonly Item[];
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);
  const [loaded, setLoaded] = useState(false);

  const prev = useCallback(
    () => { setCurrent((c) => (c - 1 + items.length) % items.length); setLoaded(false); },
    [items.length],
  );
  const next = useCallback(
    () => { setCurrent((c) => (c + 1) % items.length); setLoaded(false); },
    [items.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const item = items[current];
  if (!item) return null;

  // Pre-fetch adjacent images in background (browser decides priority)
  const prevItem = items[(current - 1 + items.length) % items.length];
  const nextItem = items[(current + 1) % items.length];

  return (
    <motion.div
      className="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${item.caption}`}
    >
      {/* Hidden prefetch links for adjacent images */}
      {prevItem?.photo && <link rel="prefetch" href={prevItem.photo} as="image" />}
      {nextItem?.photo && <link rel="prefetch" href={nextItem.photo} as="image" />}

      <div
        className="lightbox-dialog lightbox-dialog--wide"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
          <X aria-hidden="true" />
        </button>

        <button
          type="button"
          className="lightbox-nav lightbox-nav--prev"
          onClick={prev}
          aria-label="Previous photo"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="lightbox-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {/* Skeleton shown while the full image loads */}
            {!loaded && <div className="lightbox-skeleton" aria-hidden="true" />}
            <img
              src={item.photo}
              alt={item.caption}
              className="lightbox-img"
              style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.25s ease" }}
              onLoad={() => setLoaded(true)}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          className="lightbox-nav lightbox-nav--next"
          onClick={next}
          aria-label="Next photo"
        >
          <ChevronRight aria-hidden="true" />
        </button>

        <p className="lightbox-caption">
          {item.caption}
          <span className="lightbox-counter">{current + 1} / {items.length}</span>
        </p>
      </div>
    </motion.div>
  );
}

// ── Gallery tile — uses IntersectionObserver to defer off-screen images ──────

function GalleryTile({
  item,
  index,
  onClick,
}: {
  item: Item;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  // First 6 tiles are eager (above the fold on most screens); rest are lazy
  const [visible, setVisible] = useState(index < 6);

  useEffect(() => {
    if (index < 6 || !ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry?.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { rootMargin: "200px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <motion.button
      ref={ref}
      type="button"
      className="gallery-photo-tile"
      onClick={onClick}
      aria-label={`Open photo: ${item.caption}`}
      whileHover={{ scale: 1.025 }}
      transition={{ duration: 0.3 }}
    >
      {visible ? (
        <img
          src={item.photo}
          alt={item.caption}
          loading={index < 4 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index < 2 ? "high" : "low"}
          className="gallery-photo-img"
        />
      ) : (
        // Lightweight skeleton until tile scrolls into view
        <div className="gallery-photo-skeleton" aria-hidden="true" />
      )}
      <span className="gallery-photo-overlay" aria-hidden="true">
        <span className="gallery-photo-caption">{item.caption}</span>
      </span>
    </motion.button>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = wedding.gallery.items;

  return (
    <section
      className="gallery-section section-pad section-wrap"
      id="gallery"
      aria-labelledby="gallery-heading"
      style={{ contentVisibility: "auto", containIntrinsicSize: "0 1200px" }}
    >
      <Reveal>
        <div className="section-heading">
          <span className="section-eyebrow">Cherished Moments</span>
          <div className="section-flourish" aria-hidden="true">
            <i /><b>❦</b><i />
          </div>
          <h2 id="gallery-heading">{wedding.gallery.heading}</h2>
          <p>Every picture holds a promise of forever.</p>
        </div>
      </Reveal>

      <div className="gallery-photo-grid">
        {items.map((item, index) => (
          <Reveal key={item.caption} delay={Math.min(0.05 * index, 0.3)}>
            <GalleryTile
              item={item}
              index={index}
              onClick={() => setOpenIndex(index)}
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={items}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
