import type { ReviewTypeSlug } from "@/content/reviewTypes";
import type { CommentData } from "../pins/Comment";

const dana = { name: "Dana Okafor", side: "Client" } as const;
const sam = { name: "Sam Ortiz", side: "Team" } as const;
const lee = { name: "Lee Park", side: "Team" } as const;

/** The example comment shown beside each kind of work. */
export const stageComments: Record<ReviewTypeSlug, CommentData> = {
  websites: {
    n: 5,
    author: dana,
    body: "Make the Growth plan the one that stands out. It’s the one we want people to pick.",
    status: "To do",
  },
  "web-apps": {
    n: 17,
    author: dana,
    body: "Can the revenue chart start at zero? The dip in July looks bigger than it is.",
    status: "In review",
    replies: [{ author: sam, body: "Updated. The axis starts at zero now." }],
  },
  "mobile-apps": {
    n: 6,
    author: lee,
    body: "Continue is hard to tap on smaller phones. Can it be taller?",
    status: "In progress",
    replies: [{ author: sam, body: "Going to 48px. Will share the new screen." }],
  },
  images: {
    n: 7,
    author: dana,
    body: "The shadow under the bottle feels heavy. Softer?",
    status: "In review",
    replies: [{ author: sam, body: "Softened and lifted it a little. Have a look." }],
  },
  pdfs: {
    n: 8,
    author: dana,
    body: "Page 3: swap the second paragraph and the quote.",
    status: "To do",
  },
};
