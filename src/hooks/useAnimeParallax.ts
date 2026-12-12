"use client";

/**
 * useAnimeParallax — Scroll-linked parallax and entrance animations via Anime.js.
 *
 * Usage:
 *   const ref = useParallaxY(-0.25);  // element drifts up at 25% scroll speed
 *   const ref = useScrollReveal({ delay: 100, stagger: 80 });
 */

import { useEffect, useRef, RefObject } from "react";

// ─────────────────────────────────────────────
// 1. Scroll-linked parallax translateY
// ─────────────────────────────────────────────
export function useParallaxY<T extends HTMLElement>(
  speed: number = -0.2    // negative = moves up slower (classical parallax)
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf: number;
    const tick = () => {
      const rect = el.getBoundingClientRect();
      const viewMid = window.innerHeight / 2;
      const elMid = rect.top + rect.height / 2;
      const delta = (elMid - viewMid) * speed;
      el.style.transform = `translateY(${delta}px)`;
      el.style.willChange = "transform";
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (el) el.style.willChange = "auto";
    };
  }, [speed]);

  return ref;
}

// ─────────────────────────────────────────────
// 2. Entrance reveal (fade + translateY) via IntersectionObserver + Anime.js
// ─────────────────────────────────────────────
interface RevealOptions {
  delay?: number;        // ms before first element animates
  stagger?: number;      // ms between each child (0 = whole element)
  translateY?: number;   // px to start below (default 40)
  duration?: number;     // ms (default 900)
  once?: boolean;        // only trigger once (default true)
  childSelector?: string; // if set, stagger children matching this selector
}

export function useScrollReveal<T extends HTMLElement>(
  opts: RevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const {
    delay = 0,
    stagger = 80,
    translateY = 40,
    duration = 900,
    once = true,
    childSelector,
  } = opts;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Determine targets
    const targets: Element[] = childSelector
      ? Array.from(container.querySelectorAll(childSelector))
      : [container];

    // Set initial hidden state
    targets.forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = `translateY(${translateY}px)`;
    });

    const animate = async () => {
      // Dynamic import so SSR stays clean
      const anime = (await import("animejs/lib/anime.es.js")).default;
      anime({
        targets,
        opacity: [0, 1],
        translateY: [translateY, 0],
        duration,
        delay: anime.stagger(stagger, { start: delay }),
        easing: "easeOutExpo",
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            if (once) observer.unobserve(container);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [delay, stagger, translateY, duration, once, childSelector]);

  return ref;
}

// ─────────────────────────────────────────────
// 3. Text character / word stagger reveal
// ─────────────────────────────────────────────
export function useTextReveal<T extends HTMLElement>(
  splitBy: "words" | "chars" = "words",
  delay: number = 0
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const original = el.innerText;
    const tokens =
      splitBy === "words"
        ? original.split(" ").map((w) => `<span class="_tw" style="display:inline-block;opacity:0;transform:translateY(28px)">${w}&nbsp;</span>`)
        : original.split("").map((c) =>
            c === " "
              ? " "
              : `<span class="_tc" style="display:inline-block;opacity:0;transform:translateY(18px)">${c}</span>`
          );

    el.innerHTML = tokens.join("");

    const targets = el.querySelectorAll("._tw, ._tc");

    const animate = async () => {
      const anime = (await import("animejs/lib/anime.es.js")).default;
      anime({
        targets,
        opacity: [0, 1],
        translateY: [splitBy === "words" ? 28 : 18, 0],
        duration: 700,
        delay: anime.stagger(splitBy === "words" ? 55 : 25, { start: delay }),
        easing: "easeOutExpo",
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [splitBy, delay]);

  return ref;
}

// ─────────────────────────────────────────────
// 4. Number count-up
// ─────────────────────────────────────────────
export function useCountUp<T extends HTMLElement>(
  to: number,
  suffix: string = "",
  duration: number = 1800
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${to}${suffix}`;
      return;
    }

    el.textContent = `0${suffix}`;

    const animate = async () => {
      const anime = (await import("animejs/lib/anime.es.js")).default;
      const obj = { val: 0 };
      anime({
        targets: obj,
        val: [0, to],
        duration,
        easing: "easeOutExpo",
        round: 1,
        update: () => {
          el.textContent = `${obj.val}${suffix}`;
        },
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to, suffix, duration]);

  return ref;
}

// ─────────────────────────────────────────────
// 5. Mouse-tracking tilt (subtle — 2–4 deg max)
// ─────────────────────────────────────────────
export function useMouseTilt<T extends HTMLElement>(
  maxDeg: number = 3
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = async (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / (rect.height / 2)) * -maxDeg;
      const ry = ((e.clientX - cx) / (rect.width / 2)) * maxDeg;

      const anime = (await import("animejs/lib/anime.es.js")).default;
      anime({
        targets: el,
        rotateX: rx,
        rotateY: ry,
        duration: 400,
        easing: "easeOutQuad",
      });
    };

    const onLeave = async () => {
      const anime = (await import("animejs/lib/anime.es.js")).default;
      anime({
        targets: el,
        rotateX: 0,
        rotateY: 0,
        duration: 600,
        easing: "easeOutElastic(1, .8)",
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.style.transformStyle = "preserve-3d";
    el.style.willChange = "transform";

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (el) el.style.willChange = "auto";
    };
  }, [maxDeg]);

  return ref;
}

