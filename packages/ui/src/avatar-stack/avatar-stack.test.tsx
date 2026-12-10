import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AvatarStack } from "./avatar-stack"
import { avatarStackFallbackVariants } from "./avatar-stack.variants"
import Example from "./examples/avatar-stack"

const PEOPLE = [
  { name: "Miko Tanaka", initials: "MT", tone: "sky" as const },
  { name: "Grace Hopper", initials: "GH", tone: "emerald" as const },
  { name: "Ada Lovelace", initials: "AL", tone: "violet" as const },
  { name: "Alan Turing", initials: "AT", tone: "amber" as const },
]

describe("AvatarStack", () => {
  it("renders people overlapped with a +N count chip", () => {
    const { container } = render(
      <AvatarStack people={PEOPLE} max={2} label="Members" />,
    )
    expect(container.querySelector('[data-slot="avatar-stack"]')?.getAttribute("aria-label")).toBe("Members")
    // Each person is stamped avatar-stack-item (overriding the Avatar slot)
    expect(container.querySelectorAll('[data-slot="avatar-stack-item"]')).toHaveLength(2)
    const count = container.querySelector('[data-slot="avatar-stack-overflow"]')
    expect(count?.textContent).toContain("+2")
    expect(screen.getByText("MT")).toBeTruthy()
  })

  it("uses an explicit overflowCount for preview lists", () => {
    const { container } = render(
      <AvatarStack people={PEOPLE.slice(0, 2)} overflowCount={9} />,
    )
    const count = container.querySelector('[data-slot="avatar-stack-overflow"]')
    expect(count?.textContent).toContain("+9")
  })

  it("renders nothing for empty people", () => {
    const { container } = render(<AvatarStack people={[]} />)
    expect(container.querySelector('[data-slot="avatar-stack"]')).toBeNull()
  })

  it("exposes token-only fallback tones", () => {
    expect(avatarStackFallbackVariants({ tone: "emerald" })).toContain("bg-rx-emerald/15")
    expect(avatarStackFallbackVariants({})).toContain("bg-muted")
  })

  it("reveals people with a bounded stagger and re-keys the overflow count", () => {
    const { container } = render(
      <AvatarStack people={PEOPLE} max={2} label="Members" />,
    )
    const items = Array.from(
      container.querySelectorAll('[data-slot="avatar-stack-item"]'),
    ) as HTMLElement[]
    expect(items[0]?.className).toContain("s02-reveal")
    expect(items[0]?.style.animationDelay).toBe("0ms")
    expect(items[1]?.style.animationDelay).toBe("60ms")

    const count = container.querySelector('[data-slot="avatar-stack-count"]') as HTMLElement
    expect(count.className).toContain("s02-reveal")
    expect(count.style.animationDuration).toBe("250ms")
    expect(
      container.querySelector('[data-slot="avatar-stack-overflow"]')?.getAttribute("data-count"),
    ).toBe("2")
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

describe("AvatarStack living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")
  })
})

describe("AvatarStackExample", () => {
  it("changes the visible count and size", () => {
    render(<Example />)
    expect(screen.getByText(/Showing 3 of 6/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show 2" }))
    expect(screen.getByText(/Showing 2 of 6/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "lg" }))
    expect(screen.getByText(/size lg/)).toBeTruthy()
  })
})
