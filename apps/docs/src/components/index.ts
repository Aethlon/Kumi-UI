/*
 * Docs-site quality-of-life primitives.
 *
 * Mount these once in the app shell (or a page) — they are deliberately
 * independent of routing and do not own layout.
 */
export { BackToTop } from "./BackToTop"
export { ScrollProgress } from "./ScrollProgress"
export { ShortcutsDialog } from "./ShortcutsDialog"
export { prefersReducedMotion } from "./reducedMotion"
export {
  useCopyFeedback,
  copyShortcut,
  COPY_FEEDBACK_MS,
  type CopyState,
} from "./useCopy"
