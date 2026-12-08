import type { Transition, Variants } from "motion/react"

/* Kumi motion — mirrored from src/styles/system02.css (§3); keep in sync.
   easeSpring is an overshoot curve on a tween, not spring physics. */

export const easeSnappy: Transition = {
  type: "tween",
  ease: [0.25, 1, 0.5, 1],
  duration: 0.25,
}

export const easeSmooth: Transition = {
  type: "tween",
  ease: [0.22, 1, 0.36, 1],
  duration: 0.55,
}

export const easeExit: Transition = {
  type: "tween",
  ease: [0.55, 0, 1, 0.45],
  duration: 0.32,
}

export const easeSpring: Transition = {
  type: "tween",
  ease: [0.34, 1.4, 0.64, 1],
  duration: 0.45,
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: easeSmooth },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: easeSmooth },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: easeSpring },
}
