import { cva, type VariantProps } from "class-variance-authority"

/* Presence phases drive eased opacity/transform tweens (no spring physics):
   enter decelerates on --ease-smooth, exit accelerates on --ease-exit. */
export const presenceVariants = cva(
  "transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      effect: {
        fade: "",
        slide: "",
        scale: "",
        none: "transition-none",
      },
      phase: {
        entering: "opacity-0",
        entered: "opacity-100",
        exiting: "opacity-0",
        exited: "opacity-0",
      },
    },
    compoundVariants: [
      { effect: "slide", phase: "entering", class: "translate-y-2" },
      { effect: "slide", phase: "exiting", class: "translate-y-2" },
      { effect: "slide", phase: "exited", class: "translate-y-2" },
      { effect: "scale", phase: "entering", class: "scale-[0.98]" },
      { effect: "scale", phase: "exiting", class: "scale-[0.98]" },
      { effect: "scale", phase: "exited", class: "scale-[0.98]" },
    ],
    defaultVariants: { effect: "fade", phase: "entered" },
  },
)

export type PresenceVariantProps = VariantProps<typeof presenceVariants>
