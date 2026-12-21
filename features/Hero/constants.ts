import type { CSSProperties } from "react";

type Blob = {
  animation:
    | "motion-safe:animate-blob-1"
    | "motion-safe:animate-blob-2"
    | "motion-safe:animate-blob-3";
  color: string;
  style: CSSProperties;
};

/** Soft colour fields that drift behind the hero band. */
export const HERO_BLOBS: Blob[] = [
  {
    animation: "motion-safe:animate-blob-2",
    color: "#6e0b07",
    style: { left: "-6%", top: "18%", width: "52%", height: "110%" },
  },
  {
    animation: "motion-safe:animate-blob-1",
    color: "var(--color-accent)",
    style: { left: "42%", top: "-18%", width: "60%", height: "124%" },
  },
  {
    animation: "motion-safe:animate-blob-3",
    color: "#ff4a3a",
    style: {
      left: "70%",
      top: "34%",
      width: "34%",
      height: "80%",
      animationDuration: "13s",
      animationDirection: "alternate-reverse",
    },
  },
  {
    animation: "motion-safe:animate-blob-3",
    color: "#ffffff",
    style: {
      left: "54%",
      top: "-4%",
      width: "34%",
      height: "62%",
      animationDuration: "10s",
    },
  },
  {
    animation: "motion-safe:animate-blob-2",
    color: "#f4efec",
    style: {
      left: "6%",
      top: "56%",
      width: "24%",
      height: "48%",
      animationDuration: "14s",
      animationDirection: "alternate-reverse",
    },
  },
  {
    animation: "motion-safe:animate-blob-2",
    color: "#000000",
    style: {
      left: "20%",
      top: "-14%",
      width: "40%",
      height: "84%",
      animationDuration: "16s",
      animationDirection: "alternate-reverse",
    },
  },
  {
    animation: "motion-safe:animate-blob-1",
    color: "#000000",
    style: {
      left: "80%",
      top: "62%",
      width: "34%",
      height: "74%",
      animationDuration: "15s",
    },
  },
  {
    animation: "motion-safe:animate-blob-3",
    color: "#1fd1d6",
    style: { left: "30%", top: "60%", width: "14%", height: "30%" },
  },
];
