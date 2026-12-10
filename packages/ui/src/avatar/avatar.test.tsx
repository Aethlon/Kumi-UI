/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Avatar, AvatarBadge, AvatarFallback } from "./avatar"
import { avatarBadgeVariants } from "./avatar.variants"
import Example from "./examples/avatar"

const Story = () => <Example />

describe("avatar", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("avatar motion states", () => {
  it("tweens badge tones with a one-shot pop and no spring", () => {
    expect(avatarBadgeVariants({ tone: "emerald" })).toContain("bg-rx-emerald")
    expect(avatarBadgeVariants()).toContain("transition-[background-color,box-shadow,transform]")
    expect(avatarBadgeVariants()).toContain("motion-reduce:transition-none")
    expect(avatarBadgeVariants()).toContain("s02-check-pop")
  })

  it("marks the presence badge with its tone", () => {
    render(
      <Avatar>
        <AvatarFallback>MK</AvatarFallback>
        <AvatarBadge tone="amber" />
      </Avatar>,
    )
    const badge = document.querySelector('[data-slot="avatar-badge"]')
    expect(badge?.getAttribute("data-tone")).toBe("amber")
    expect(badge?.className).toContain("bg-rx-amber")
  })

  it("living example is static under reduced motion and hands over", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("living example pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})
