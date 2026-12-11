/* Dotted stage shared by the card previews and the expanded dialog
   (20px grid, crisp obsidian dots) — same canvas as DemoFrame. */
export const STAGE_DOTS = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--foreground) 13%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const
