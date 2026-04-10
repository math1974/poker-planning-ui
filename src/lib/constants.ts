import { VotingType } from "./types";

export const ROOMS = [
  {
    id: "undefined",
    name: "Undefined",
    emoji: "\u{1F52E}",
    description: "Ideal para estimativas rapidas sem contexto definido.",
  },
  {
    id: "rebase",
    name: "Rebase",
    emoji: "\u{1F504}",
    description: "Decida os rumos tecnicos da sprint atual com precisao.",
  },
  {
    id: "the-404",
    name: "404",
    emoji: "\u{1F50D}",
    description: "Sala para debugar e estimar tarefas complexas.",
  },
] as const;

export const VOTING_OPTIONS: Record<VotingType, (string | number)[]> = {
  "story-points-dev": [1, 2, 3, 5, 8, 13, 21, "?"],
  "story-points-qa": [1, 2, 3, 5, 8, 13, 21, "?"],
  tshirt: ["XS", "S", "M", "L", "XL", "XXL", "?"],
};

export const VOTING_TYPE_LABELS: Record<VotingType, string> = {
  "story-points-dev": "Story Points (DEV)",
  "story-points-qa": "Story Points (QA)",
  tshirt: "T-Shirt Sizing",
};

export const MIN_NICKNAME_LENGTH = 2;
export const MAX_NICKNAME_LENGTH = 20;
export const DISCONNECT_DEBOUNCE_MS = 5000;
export const MAX_HISTORY = 5;
export const TOAST_DURATION_MS = 4000;
export const MAX_TOASTS = 5;
