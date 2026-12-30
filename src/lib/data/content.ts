import type {
  CurrentFocus,
  JournalCategory,
  JournalMoment,
  JournalPost,
  Milestone,
} from "./types";

export const categories: JournalCategory[] = [
  { slug: "academic", name: "Academic" },
  { slug: "campus-organization", name: "Campus & Organization" },
  { slug: "technology-learning", name: "Technology & Learning" },
  { slug: "projects-experiments", name: "Projects & Experiments" },
  { slug: "personal-notes", name: "Personal Notes" },
  { slug: "events-documentation", name: "Events & Documentation" },
];

export const posts: JournalPost[] = [];
export const milestones: Milestone[] = [];
export const moments: JournalMoment[] = [];
export const currentFocus: CurrentFocus | null = null;
