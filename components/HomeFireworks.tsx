"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { isHomeFireworksActive } from "@/lib/home-fireworks";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const DATE_CHECK_MS = 60_000;
const MAX_PIXEL_RATIO = 2;

const SITE_COLORS = [
  ["--herb", "#d4ff00"],
  ["--wood", "#ff5c39"],
  ["--pool", "#00e5c0"],
  ["--bone", "#f2f0e8"],
] as const;

/** Half the width of the centered hero copy (max-w-lg). */
const COPY_HALF_WIDTH = 256;
const DRAG = 2.4;

type Zone = { x: [number, number]; y: [number, number]; rise: number };

/** Burst areas in pixels: the sky above the hero copy, plus the flanks when wide enough. */
function burstZones(width: number, height: number, radius: number): Zone[] {
  const skyTop = radius * 0.7;
  const skyBottom = Math.max(skyTop, height * 0.4 - radius * 0.8);
  const edge = Math.min(radius * 0.8, width / 4);
  const zones: Zone[] = [
    { x: [edge, width * 0.36], y: [skyTop, skyBottom], rise: height * 0.14 },
    { x: [width * 0.64, width - edge], y: [skyTop, skyBottom], rise: height * 0.14 },
  ];

  const flank = width / 2 - COPY_HALF_WIDTH;
  if (flank >= radius * 2) {
    const inner = flank - radius;
    const y: [number, number] = [height * 0.4, height * 0.68];
    zones.push(
      { x: [radius, inner], y, rise: height * 0.25 },
      { x: [width - inner, width - radius], y, rise: height * 0.25 }
    );
  } else {
    zones.push({
      x: [width * 0.4, width * 0.6],
      y: [skyTop, skyTop + (skyBottom - skyTop) / 2],
      rise: height * 0.12,
    });
  }
  return zones;
}

type Rocket = {
  x: number;
  startY: number;
  endY: number;
  age: number;
  duration: number;
  color: string;
  accent: string;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  color: string;
};

function random(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function subscribe(onChange: () => void) {
  const motion = window.matchMedia(REDUCED_MOTION_QUERY);
  motion.addEventListener("change", onChange);
  document.addEventListener("visibilitychange", onChange);
  const timer = isHomeFireworksActive()
    ? window.setInterval(onChange, DATE_CHECK_MS)
    : undefined;

  return () => {
    motion.removeEventListener("change", onChange);
    document.removeEventListener("visibilitychange", onChange);
    window.clearInterval(timer);
  };
}

function getClientSnapshot() {
  return (
    isHomeFireworksActive() &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function getServerSnapshot() {
  return false;
}

function readColors(element: Element) {
  const style = getComputedStyle(element);
  return SITE_COLORS.map(
    ([name, fallback]) => style.getPropertyValue(name).trim() || fallback
  );
}

/**
 * Decorative fireworks for the homepage hero. Place it inside the relatively
 * positioned hero, after the background layer and before the copy.
 */
export function HomeFireworks({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enabled = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!enabled || !canvas || !ctx) return;

    const colors = readColors(canvas);
    const rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let untilLaunch = 0.25;
    let colorIndex = Math.floor(Math.random() * colors.length);
    let lastZone = -1;
    let inView = false;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineCap = "round";
    }

    function burstRadius() {
      return Math.min(120, Math.max(60, Math.min(width, height * 1.4) * 0.13));
    }

    function launch() {
      const zones = burstZones(width, height, burstRadius());
      let zoneIndex = Math.floor(Math.random() * zones.length);
      if (zoneIndex === lastZone) zoneIndex = (zoneIndex + 1) % zones.length;
      lastZone = zoneIndex;
      const zone = zones[zoneIndex];

      const color = colors[colorIndex % colors.length];
      const offset = 1 + Math.floor(Math.random() * (colors.length - 1));
      const accent = colors[(colorIndex + offset) % colors.length];
      colorIndex += 1;

      const endY = random(...zone.y);
      rockets.push({
        x: random(...zone.x),
        startY: Math.min(height, endY + zone.rise),
        endY,
        age: 0,
        duration: random(0.7, 0.95),
        color,
        accent,
      });
    }

    function burst(rocket: Rocket) {
      const radius = burstRadius() * random(0.85, 1);
      const count = Math.round(random(34, 42));
      // With exponential drag, a spark travels about velocity / DRAG pixels.
      const speed = radius * DRAG;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + random(-0.06, 0.06);
        const inner = i % 3 === 0;
        const velocity = speed * (inner ? random(0.45, 0.6) : random(0.9, 1.05));
        sparks.push({
          x: rocket.x,
          y: rocket.endY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          age: 0,
          life: random(1.3, 1.8),
          size: random(2, 2.8),
          color: inner ? rocket.accent : rocket.color,
        });
      }
    }

    function step(dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      untilLaunch -= dt;
      if (untilLaunch <= 0 && width > 0 && height > 0) {
        launch();
        untilLaunch = width >= 1024 ? random(1.1, 2.2) : random(1.6, 2.8);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        rocket.age += dt;
        const progress = Math.min(1, rocket.age / rocket.duration);
        if (progress >= 1) {
          rockets.splice(i, 1);
          burst(rocket);
          continue;
        }
        const eased = 1 - (1 - progress) ** 2;
        const y = rocket.startY + (rocket.endY - rocket.startY) * eased;
        const tail = Math.min(rocket.startY, y + 28 * (1 - progress) + 6);
        ctx.globalAlpha = Math.min(1, progress * 4) * 0.8;
        ctx.strokeStyle = rocket.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(rocket.x, tail);
        ctx.lineTo(rocket.x, y);
        ctx.stroke();
      }

      const drag = Math.exp(-DRAG * dt);
      sparks = sparks.filter((spark) => spark.age + dt < spark.life);
      for (const spark of sparks) {
        spark.age += dt;
        spark.vx *= drag;
        spark.vy = spark.vy * drag + 38 * dt;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;

        const remaining = 1 - spark.age / spark.life;
        const alpha = Math.min(1, remaining * 1.5);
        const trail = Math.min(0.22, spark.age * 0.5);
        ctx.strokeStyle = spark.color;
        ctx.beginPath();
        ctx.moveTo(spark.x - spark.vx * trail, spark.y - spark.vy * trail);
        ctx.lineTo(spark.x, spark.y);
        ctx.globalAlpha = alpha * 0.18;
        ctx.lineWidth = spark.size * 3;
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = spark.size;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function tick(now: number) {
      const dt = Math.min(Math.max(0, now - lastTime) / 1000, 0.05);
      lastTime = now;
      step(dt);
      frame = window.requestAnimationFrame(tick);
    }

    function sync() {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && frame === 0) {
        lastTime = performance.now();
        frame = window.requestAnimationFrame(tick);
      } else if (!shouldRun && frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    />
  );
}
