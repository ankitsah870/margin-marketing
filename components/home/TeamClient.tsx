"use client";

import { useState } from "react";
import { Comment, type CommentData } from "../pins/Comment";

const dana = { name: "Dana Okafor", side: "Client" } as const;
const sam = { name: "Sam Ortiz", side: "Team" } as const;
const lee = { name: "Lee Park", side: "Team" } as const;

const thread: CommentData = {
  n: 9,
  author: dana,
  body: "Can we use the darker photo on the About page?",
  status: "In progress",
  replies: [
    { author: sam, internal: true, body: "That photo isn’t licensed for web. Let’s offer another." },
    { author: sam, body: "Good call. We’ll swap in a darker shot from the same shoot." },
    { author: lee, internal: true, body: "Found one in the licensed set." },
  ],
};

type View = "team" | "client";

/** Bento card: the same thread seen by the team and by the client. */
export function TeamClientCard() {
  const [view, setView] = useState<View>("team");
  const visible: CommentData =
    view === "team" ? thread : { ...thread, replies: thread.replies?.filter((r) => !r.internal) };

  return (
    <div className="flex h-full flex-col rounded-3xl bg-card p-6 sm:p-7">
      <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">Team notes stay with the team</h3>
      <p className="mt-2 text-base text-ink-soft">
        Every reply is shared with the client or kept internal. Switch views to see what each side sees.
      </p>

      <fieldset className="mt-5">
        <legend className="sr-only">See the thread as</legend>
        <div className="inline-flex rounded-full bg-white p-1">
          {(["team", "client"] as const).map((v) => (
            <label
              key={v}
              className={[
                "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-pin",
                view === v ? "bg-ink text-white" : "text-ink-soft hover:text-ink",
              ].join(" ")}
            >
              <input
                type="radio"
                name="thread-view"
                value={v}
                checked={view === v}
                onChange={() => setView(v)}
                className="sr-only"
              />
              {v === "team" ? "Your team" : "Your client"}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-4 text-sm text-ink-faint" aria-live="polite">
        {view === "team" ? "Sam sees everything, including 2 internal notes." : "Dana sees the shared replies only."}
      </p>
      <div className="mt-3 flex-1">
        <Comment key={view} data={visible} className="animate-note-in border-transparent!" />
      </div>
    </div>
  );
}
