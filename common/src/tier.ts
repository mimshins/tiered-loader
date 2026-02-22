export const Tier = {
  CRITICAL_PATH: "CRITICAL_PATH",
  DISPLAY_CRITICAL: "DISPLAY_CRITICAL",
  POST_DISPLAY: "POST_DISPLAY",
} as const;

export type Tier = (typeof Tier)[keyof typeof Tier];
