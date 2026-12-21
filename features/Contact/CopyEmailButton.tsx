"use client";

import { useEffect, useRef, useState } from "react";

const RESET_AFTER_MS = 1800;

export const CopyEmailButton = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the address
      // is still visible and selectable next to the button.
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_AFTER_MS);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="border-paper text-paper min-h-11 cursor-pointer border bg-transparent px-3.5 font-mono text-xs tracking-[0.06em] uppercase"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
};
