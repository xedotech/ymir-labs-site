"use client";

import { useEffect, useRef } from "react";
import styles from "./LivingStrata.module.css";

// The Home hero's strata: five layers in the logo's amber, orange and rust,
// drifting sideways at different slow speeds while their shape changes a little,
// like rock or heat layers. Each path spans two identical tiles, so a drift of
// exactly one tile wraps with no visible seam. One rAF loop writes transforms
// and one layer's path data per frame; it pauses off screen or in a hidden tab,
// and does nothing under prefers-reduced-motion.

const W = 1440;
const H = 200;
const N = 48; // points per tile

// [base y, amplitude, wavenumber, ripple amplitude, ripple wavenumber, seconds per cycle, depth]
const LAYERS = [
  [34, 15, 1, 6, 3, 180, 0.25],
  [66, 16, 2, 5, 3, 150, 0.45],
  [98, 13, 1, 7, 4, 120, 0.65],
  [130, 12, 2, 5, 5, 90, 0.85],
  [162, 9, 1, 4, 3, 60, 1],
];

function wave(l: number[], t: number): string {
  const [b, a, k, r, kr] = l as [number, number, number, number, number];
  const amp = a * (1 + 0.2 * Math.sin(t * 0.045 + b));
  const ph = t * 0.035 * (1 + b / 200);
  let s = "";
  let px = 0;
  let py = 0;
  for (let i = 0; i <= N * 2; i++) {
    const x = (i * W) / N;
    const u = (2 * Math.PI * x) / W;
    const y = b + amp * Math.sin(k * u + b) + r * Math.sin(kr * u + ph);
    s += i ? `Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + x) / 2).toFixed(1)} ${((py + y) / 2).toFixed(1)}` : `M0 ${y.toFixed(1)}`;
    px = x;
    py = y;
  }
  return `${s}L${2 * W} ${py.toFixed(1)}V${H + 60}H0Z`;
}

export function LivingStrata({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLDivElement>("[data-layer]"));
    const paths = layers.map((l) => l.querySelector("path")!);
    const cur = LAYERS.map(() => ({ x: 0, y: 0 }));
    let px = 0;
    let py = 0;
    let t = 0;
    let last = 0;
    let frame = 0;
    let raf = 0;
    let visible = true;

    const tick = (now: number) => {
      t += Math.min(now - (last || now), 50) / 1000;
      last = now;
      const sy = Math.min(scrollY, 800);
      LAYERS.forEach((l, i) => {
        const depth = l[6]!;
        const c = cur[i]!;
        c.x += (px * depth - c.x) * 0.06;
        c.y += (py * depth + sy * depth * 0.05 - c.y) * 0.06;
        const drift = ((t / l[5]!) % 1) * 50;
        layers[i]!.style.transform = `translate3d(${-drift}%,0,0) translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0)`;
        // One layer's shape per frame, round-robin, keeps each frame's work small.
        if (frame % LAYERS.length === i) paths[i]!.setAttribute("d", wave(l, t));
      });
      frame++;
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      run();
    });
    // Start once the page has finished loading, so the loop never competes with it.
    let start = 0;
    const begin = () => {
      start = window.setTimeout(() => io.observe(el), 600);
    };
    if (document.readyState === "complete") begin();
    else addEventListener("load", begin, { once: true });
    const onPointer = (e: PointerEvent) => {
      px = (e.clientX / innerWidth - 0.5) * -16;
      py = (e.clientY / innerHeight - 0.5) * -6;
    };
    const fine = matchMedia("(pointer: fine)").matches;
    if (fine) addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", run);
    return () => {
      clearTimeout(start);
      removeEventListener("load", begin);
      cancelAnimationFrame(raf);
      io.disconnect();
      if (fine) removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return (
    <div ref={root} className={`${styles.strata} ${className ?? ""}`} aria-hidden="true">
      {LAYERS.map((l, i) => (
        <div key={i} data-layer className={styles.layer}>
          <svg viewBox={`0 0 ${2 * W} ${H}`} preserveAspectRatio="none" focusable="false">
            <path className={styles[`l${i}`]} d={wave(l, 0)} />
          </svg>
        </div>
      ))}
    </div>
  );
}
