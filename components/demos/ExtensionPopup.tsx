"use client";

import { useState } from "react";
import { Wordmark } from "../brand/Wordmark";

type Mode = "idle" | "reviewing" | "paused";

/** A working stand-in for the extension popup: start, resume or end a review. */
export function ExtensionPopup() {
  const [mode, setMode] = useState<Mode>("idle");
  const pins = mode === "idle" ? 0 : 3;

  return (
    <div
      role="group"
      aria-label="Margin extension popup (example)"
      className="w-full max-w-[20rem] rounded-2xl border border-line bg-surface p-4 shadow-[0_18px_40px_-20px_rgba(26,29,46,0.35)]"
    >
      <div className="flex items-center justify-between">
        <Wordmark className="scale-90 origin-left" />
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
          <span className="size-2 rounded-full bg-done" aria-hidden />
          Connected
        </span>
      </div>
      <div className="mt-4 rounded-xl bg-paper p-3">
        <p className="text-xs text-ink-faint">This tab</p>
        <p className="truncate text-sm font-medium text-ink">northwind-studio.com/pricing</p>
        <p className="mt-1 text-xs text-ink-soft" aria-live="polite">
          {mode === "idle" && "No review running"}
          {mode === "reviewing" && `Reviewing. ${pins} pins on this page.`}
          {mode === "paused" && `Paused. ${pins} pins saved.`}
        </p>
      </div>
      <div className="mt-4 grid gap-2">
        {mode === "idle" && (
          <button
            type="button"
            onClick={() => setMode("reviewing")}
            className="cursor-pointer rounded-full bg-pin py-2.5 text-sm font-bold text-white hover:bg-pin-deep"
          >
            Start review
          </button>
        )}
        {mode === "reviewing" && (
          <button
            type="button"
            onClick={() => setMode("paused")}
            className="cursor-pointer rounded-full border border-line py-2.5 text-sm font-bold text-ink hover:bg-paper"
          >
            Pause review
          </button>
        )}
        {mode === "paused" && (
          <button
            type="button"
            onClick={() => setMode("reviewing")}
            className="cursor-pointer rounded-full bg-pin py-2.5 text-sm font-bold text-white hover:bg-pin-deep"
          >
            Resume review
          </button>
        )}
        {mode !== "idle" && (
          <button
            type="button"
            onClick={() => setMode("idle")}
            className="cursor-pointer rounded-full py-2 text-sm font-medium text-ink-soft hover:text-ink"
          >
            End review
          </button>
        )}
      </div>
    </div>
  );
}
