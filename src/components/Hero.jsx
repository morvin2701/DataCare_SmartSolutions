import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";
import { SITE } from "../config.js";
import { prefersReducedMotion, useCountUp, whenReady } from "../hooks.js";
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

/* The world is drawn at a fixed size and scaled to fit its panel. */
const WORLD = 530;

/* A box standing on the floor: footprint w × d at (x, y), height h.
   Faces are real planes, so the browser sorts them in depth. */
function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  className = "",
  delay,
  children,
  ...rest
}) {
  const s = (v) => `${v}px`;
  return (
    <div
      className={`box ${className}`}
      style={{
        left: s(x),
        top: s(y),
        width: s(w),
        height: s(d),
        transform: z ? `translateZ(${z}px)` : undefined,
        "--bd": delay == null ? undefined : `${delay}ms`,
      }}
      {...rest}
    >
      <i
        className="f f-top"
        style={{ width: s(w), height: s(d), transform: `translateZ(${h}px)` }}
      />
      <i
        className="f f-front"
        style={{
          width: s(w),
          height: s(h),
          top: s(d - h),
          transform: "rotateX(-90deg)",
        }}
      />
      <i
        className="f f-back"
        style={{
          width: s(w),
          height: s(h),
          top: s(-h),
          transform: "rotateX(-90deg)",
        }}
      />
      <i
        className="f f-right"
        style={{
          width: s(h),
          height: s(d),
          left: s(w - h),
          transform: "rotateY(90deg)",
        }}
      />
      <i
        className="f f-left"
        style={{
          width: s(h),
          height: s(d),
          left: s(-h),
          transform: "rotateY(90deg)",
        }}
      />
      {children}
    </div>
  );
}

/* Layout of the counter: three velvet trays, each with a 3 x 4 grid of pieces. */
const TRAYS = [95, 245, 395].map((x, t) => ({
  id: t,
  x,
  label: ["Tray 1 · Rings", "Tray 2 · Chains", "Tray 3 · Bangles"][t],
  pieces: Array.from({ length: 12 }, (_, i) => ({
    x: x + 16 + (i % 3) * 36,
    y: 222 + Math.floor(i / 3) * 38,
  })),
}));

const PIECE_W = 22;
const SWEEP_FROM = 60;
const SWEEP_TO = 540;

/* Build-in timing (ms): the counter rises, trays drop in, pieces pop in a wave. */
const BUILD = {
  counter: 200,
  tray: (t) => 520 + t * 220,
  piece: (t, i) => 900 + t * 220 + i * 32,
  reader: 2100,
};

function Tray({ tray }) {
  return (
    <>
      <Box
        x={tray.x}
        y={205}
        z={36}
        w={130}
        d={170}
        h={10}
        className="box-tray"
        delay={BUILD.tray(tray.id)}
      >
        <i className="tray-velvet" />
      </Box>
      {tray.pieces.map((pc, i) => (
        <Box
          key={i}
          x={pc.x}
          y={pc.y}
          z={46}
          w={PIECE_W}
          d={PIECE_W}
          h={9}
          className="box-piece"
          delay={BUILD.piece(tray.id, i)}
          data-x={pc.x + PIECE_W / 2}
        >
          <i className="piece-stone" />
        </Box>
      ))}
      <span
        className="tray-pill"
        data-tray={tray.id}
        style={{ left: tray.x + 65, top: 290 }}
      >
        <Icon name="check" size={10} /> 12 / 12 · {tray.label.split(" · ")[1]}
      </span>
    </>
  );
}

function Scene() {
  return (
    <div className="world">
      <div className="floor" />

      {/* Glass counter */}
      <Box
        x={60}
        y={176}
        w={480}
        d={228}
        h={36}
        className="box-counter"
        delay={BUILD.counter}
      />

      {TRAYS.map((t) => (
        <Tray key={t.id} tray={t} />
      ))}

      {/* Handheld reader sweeping across the trays. */}
      <div className="reader">
        <i className="reader-glow" />
        <i className="reader-curtain" />
        <Box
          x={-22}
          y={-16}
          z={98}
          w={44}
          d={32}
          h={14}
          className="box-reader-head"
        >
          <i className="reader-led" />
        </Box>
        <Box
          x={-9}
          y={14}
          z={98}
          w={18}
          d={26}
          h={12}
          className="box-reader-grip"
        />
      </div>
    </div>
  );
}

function useSceneMotion(panelRef, tiltRef, worldRef) {
  useEffect(() => {
    const panel = panelRef.current;
    const tilt = tiltRef.current;
    const world = worldRef.current;
    if (!panel || !tilt || !world) return;

    // Fit the fixed-size world to the panel.
    const fit = () =>
      world.style.setProperty("--s", (panel.clientWidth / WORLD).toFixed(3));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(panel);

    // The reader sweeps left to right; each piece lights up as it passes.
    const reader = world.querySelector(".reader");
    const pieces = [...world.querySelectorAll(".box-piece")].map((el) => ({
      el,
      x: Number(el.dataset.x),
      lit: false,
    }));
    const pills = [...world.querySelectorAll(".tray-pill")];
    const trayDone = (t) =>
      TRAYS[t].pieces.every((pc) => pc.x + PIECE_W / 2 <= rx - 8);
    let rx = SWEEP_FROM;
    let sweepRaf = 0;
    let t0 = Infinity;
    const offReady = whenReady(() => {
      t0 = performance.now() + BUILD.reader;
    });
    const CYCLE = 8200;
    const ease = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
    const setLit = (pc, on) => {
      if (pc.lit === on) return;
      pc.lit = on;
      pc.el.style.setProperty("--g", on ? "1" : "0");
    };
    const sweepFrame = (now) => {
      sweepRaf = requestAnimationFrame(sweepFrame);
      if (now < t0) return;
      const u = ((now - t0) % CYCLE) / CYCLE;
      let x;
      if (u < 0.58) x = SWEEP_FROM + (SWEEP_TO - SWEEP_FROM) * ease(u / 0.58);
      else if (u < 0.86) x = SWEEP_TO;
      else x = SWEEP_FROM - 60;
      rx = x;
      reader.style.transform = `translateX(${x.toFixed(1)}px)`;
      reader.style.opacity = u >= 0.86 ? "0" : "1";
      pieces.forEach((pc) => setLit(pc, pc.x <= rx - 8));
      pills.forEach((pill, t) =>
        pill.classList.toggle("is-done", u < 0.86 && trayDone(t)),
      );
    };
    if (prefersReducedMotion()) {
      reader.style.transform = `translateX(${SWEEP_TO}px)`;
      reader.style.opacity = "1";
      pieces.forEach((pc) => setLit(pc, true));
      pills.forEach((pill) => pill.classList.add("is-done"));
    } else {
      sweepRaf = requestAnimationFrame(sweepFrame);
    }
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(sweepRaf);
      else if (!prefersReducedMotion()) {
        t0 = performance.now();
        sweepRaf = requestAnimationFrame(sweepFrame);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    const stopSweep = () => {
      offReady();
      cancelAnimationFrame(sweepRaf);
      document.removeEventListener("visibilitychange", onVis);
    };

    if (
      prefersReducedMotion() ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return () => {
        ro.disconnect();
        stopSweep();
      };
    }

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
      target = { x: -py * 7, y: px * 9 };
      schedule();
    };
    const onLeave = () => {
      target = { x: 0, y: 0 };
      schedule();
    };
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);
    return () => {
      ro.disconnect();
      stopSweep();
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [panelRef, tiltRef, worldRef]);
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
  const worldRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [row, setRow] = useState(0);
  const count = useCountUp(48, mounted, { delay: 1100 });

  useSceneMotion(panelRef, tiltRef, worldRef);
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
          <div className="panel" ref={panelRef}>
            <div className="panel-glow" aria-hidden="true" />
            <div className="scene-tilt" ref={tiltRef} aria-hidden="true">
              <div className="world-scale" ref={worldRef}>
                <Scene />
              </div>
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
