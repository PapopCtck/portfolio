"use client";

import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-stagger";

/** An element is "in view" between these lines, as fractions of the viewport height. */
const ENTER_LINE = 0.75; // its top must rise above 75% of the viewport…
const EXIT_LINE = 0.05; // …and its bottom must stay below 5% from the top.

type RevealState = "in" | "out";
type Direction = "down" | "up";

/**
 * Drives the `.reveal` / `.reveal-stagger` entrance and exit animations.
 *
 * Each element gets `data-reveal="in" | "out"` as it moves into or out of the
 * band defined above, plus `data-reveal-dir` with the scroll direction, so CSS
 * can play a time-based animation that runs to completion and replays every
 * time the element comes back. Renders nothing.
 */
export const ScrollReveal = () => {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR),
    );
    let lastScrollY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;
      const direction: Direction = scrollY < lastScrollY ? "up" : "down";
      lastScrollY = scrollY;

      // The last elements on the page may never reach the enter line, so treat
      // anything on screen as in view once the bottom of the page is reached.
      const atPageEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;

      for (const element of elements) {
        const { top, bottom } = element.getBoundingClientRect();
        const inView =
          bottom > innerHeight * EXIT_LINE &&
          (top < innerHeight * ENTER_LINE || (atPageEnd && top < innerHeight));
        const next: RevealState = inView ? "in" : "out";
        const current = element.dataset.reveal as RevealState | undefined;

        // Never play an exit for something that has not entered yet.
        if (next === current || (next === "out" && current === undefined)) {
          continue;
        }
        element.dataset.revealDir = direction;
        element.dataset.reveal = next;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
};
