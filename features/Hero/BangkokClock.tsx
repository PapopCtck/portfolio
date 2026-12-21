"use client";

import { useSyncExternalStore } from "react";
import { SITE } from "@ppaop/config/site";

const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
// Second-resolution snapshot so React only re-renders when the text changes.
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

const format = (seconds: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone,
    ...options,
  }).format(seconds * 1000);

export const BangkokClock = () => {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const time =
    now === null
      ? "--.--.--"
      : format(now, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).replace(/:/g, ".");
  const date =
    now === null
      ? "--.--.----"
      : format(now, {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }).replace(/\//g, ".");

  return (
    <div className="px-gutter mt-3 flex justify-between gap-4 font-mono text-[13px] tracking-[0.04em] tabular-nums">
      <span className="inline-flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="bg-accent motion-safe:animate-blink inline-block size-1.5"
        />
        <span>
          <span className="sr-only">Local time in Bangkok: </span>
          {time}
        </span>
      </span>
      <span>{date}</span>
    </div>
  );
};
