import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";
import { SITE } from "../config.js";
import { prefersReducedMotion, useCountUp } from "../hooks.js";
import { Words } from "./Reveal.jsx";

const READS = [
  ["Ring R-1042", "Found"],
  ["Chain C-0388", "Found"],
  ["Bangle B-0217", "Found"],
  ["Earring E-0533", "Found"],
  ["Pendant P-0109", "Found"],
];

const HERO_STATS = [
  { n: 865, suffix: "–867 MHz", label: "UHF band used in India" },
  { n: 100, suffix: "s", label: "of pieces counted in one sweep" },
  { n: 1, suffix: " tag", label: "per piece, with item-level history" },
];

/* A gentle parallax tilt of the hero photo as the pointer moves across it. */
function useSceneMotion(panelRef, tiltRef) {
  useEffect(() => {
    const panel = panelRef.current;
    const tilt = tiltRef.current;
    if (!panel || !tilt) return;
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches)
      return;

    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let raf = 0;
    const frame = () => {
      raf = 0;
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      tilt.style.setProperty("--tx", `${current.x.toFixed(2)}deg`);
      tilt.style.setProperty("--ty", `${current.y.toFixed(2)}deg`);
      if (
        Math.abs(target.x - current.x) > 0.02 ||
        Math.abs(target.y - current.y) > 0.02
      )
        schedule();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e) => {
      const b = panel.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width - 0.5;
      const py = (e.clientY - b.top) / b.height - 0.5;
      target = { x: -py * 4, y: px * 5 };
      schedule();
    };
    const onLeave = () => {
      target = { x: 0, y: 0 };
      schedule();
    };
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);
    return () => {
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [panelRef, tiltRef]);
}

/* Scroll through the hero: --py drives the parallax layers, --hp (0 to 1) the camera. */
function useHeroParallax(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const span = Math.max(section.offsetHeight, 1);
      section.style.setProperty("--py", `${Math.min(y, 900)}px`);
      section.style.setProperty(
        "--hp",
        Math.min(1, Math.max(0, y / span)).toFixed(4),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [sectionRef]);
}

export function Hero() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const tiltRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [row, setRow] = useState(0);
  const count = useCountUp(48, mounted, { delay: 1100 });

  useSceneMotion(panelRef, tiltRef);
  useHeroParallax(sectionRef);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setRow((r) => r + 1), 2400);
    return () => clearInterval(id);
  }, []);

  const rows = [0, 1, 2].map((i) => READS[(row + i) % READS.length]);

  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      ref={sectionRef}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ "--d": "0ms" }}>
            RFID for jewellery · Ahmedabad, Gujarat
          </p>
          <h1 id="hero-title" className="hero-title in">
            <Words text="Count every piece in minutes," tail={0} />{' '}
            <span className="accent">
              <Words text="without touching a single one." tail={2} start={5} />
            </span>
          </h1>
          <p className="lead hero-in" style={{ "--d": "180ms" }}>
            {SITE.name} supplies RFID tags, label printers and readers for
            jewellery showrooms and manufacturers, and installs the complete
            system around them: a counting application for your staff,
            integrated with the <strong>{SITE.erpName}</strong> jewellery ERP.
          </p>
          <div className="hero-actions hero-in" style={{ "--d": "280ms" }}>
            <a href="#contact" className="btn btn-primary btn-lg btn-glow">
              Request a quote <Icon name="arrow" size={18} />
            </a>
            <a href="#products" className="btn btn-outline btn-lg">
              Browse products
            </a>
          </div>
          <ul className="hero-points hero-in" style={{ "--d": "380ms" }}>
            <li>
              <Icon name="check" size={16} /> Tags, hardware and software from
              one supplier
            </li>
            <li>
              <Icon name="check" size={16} /> Installed and supported from
              Ahmedabad
            </li>
          </ul>
          <dl className="hero-stats hero-in" style={{ "--d": "480ms" }}>
            {HERO_STATS.map((s, i) => (
              <HeroStat
                key={s.label}
                {...s}
                start={mounted}
                delay={700 + i * 150}
              />
            ))}
          </dl>
        </div>

        <div className="hero-visual hero-in" style={{ "--d": "240ms" }}>
          <div className="panel panel-photo-frame" ref={panelRef}>
            <div className="panel-glow" aria-hidden="true" />
            <div className="scene-tilt" ref={tiltRef}>
              <img
                className="panel-photo"
                src="/assets/store-display.jpg"
                alt="Fine jewellery laid out across display trays in a showroom counter"
                width="1600"
                height="2400"
                fetchPriority="high"
              />
            </div>
            <div className="panel-hud" aria-hidden="true">
              <span className="hud-grid" />
              <span className="hud-beam" />
              <span className="hud-corner hud-tl" />
              <span className="hud-corner hud-tr" />
              <span className="hud-corner hud-bl" />
              <span className="hud-corner hud-br" />
              <span className="hud-marker hud-m1" style={{ left: "33%", top: "43%" }}>
                <i className="hud-ping" />
                <b className="hud-label">
                  <svg viewBox="0 0 24 24" className="hud-ok" aria-hidden="true">
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Chain&nbsp;C-0388
                </b>
              </span>
              <span className="hud-marker hud-m2" style={{ left: "57%", top: "63%" }}>
                <i className="hud-ping" />
                <b className="hud-label">
                  <svg viewBox="0 0 24 24" className="hud-ok" aria-hidden="true">
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Bangle&nbsp;B-0217
                </b>
              </span>
              <span className="hud-marker hud-m3" style={{ left: "83%", top: "34%" }}>
                <i className="hud-ping" />
                <b className="hud-label">
                  <svg viewBox="0 0 24 24" className="hud-ok" aria-hidden="true">
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Ring&nbsp;R-1042
                </b>
              </span>
              <span className="hud-readout">
                <i className="hud-radar" />
                <span className="hud-readout-txt">
                  Scanning tray<span className="hud-dots"><i /><i /><i /></span>
                </span>
              </span>
            </div>
            <span className="panel-chip panel-chip-tl">
              UHF RFID · 865 to 867 MHz
            </span>
            <span className="panel-chip panel-chip-tr">
              <i className="live-dot" /> Showroom counter
            </span>
            <span className="panel-caption">
              Every piece carries a tag. One sweep over the tray counts them
              all.
            </span>
          </div>

          <div className="hero-card-wrap">
            <div className="hero-card" aria-live="polite">
              <div className="hero-card-head">
                <span>Opening tally · Counter 1</span>
                <span className="live">
                  <span className="live-dot" /> Counting
                </span>
              </div>
              <p className="hero-card-stat">
                <strong>{count}</strong> pieces counted in 1.2 seconds
              </p>
              <ul className="hero-card-list">
                {rows.map(([name, status]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span className="ok">{status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ n, suffix, label, start, delay }) {
  const v = useCountUp(n, start, { delay, duration: 1400 });
  return (
    <div>
      <dt>
        {v}
        {suffix}
      </dt>
      <dd>{label}</dd>
    </div>
  );
}
