import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StarterPromptsRow } from "./starter-prompts-row"

const PROMPTS = [
  { id: "plan", title: "Plan a launch", description: "A week-by-week plan.", meta: "PLANNING" },
  { id: "review", title: "Review my draft" },
]

describe("StarterPromptsRow", () => {
  it("renders starter cards and reports selection", () => {
    const onSelect = vi.fn()
    render(<StarterPromptsRow prompts={PROMPTS} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole("button", { name: /plan a launch/i }))
    expect(onSelect).toHaveBeenCalledWith(PROMPTS[0])
    expect(screen.getByRole("button", { name: /plan a launch/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("shows the empty label when there are no prompts", () => {
    render(<StarterPromptsRow prompts={[]} emptyLabel="Nothing to start with." />)
    expect(screen.getByText("Nothing to start with.")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StarterPromptsRow prompts={PROMPTS} />)
    expect(container.querySelector('[data-slot="starter-prompts-row"]')).toBeTruthy()
  })

  it("honours a controlled activeId as the pressed state", () => {
    const { container } = render(<StarterPromptsRow prompts={PROMPTS} activeId="review" />)
    expect(screen.getByRole("button", { name: /review my draft/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    expect(screen.getByRole("button", { name: /plan a launch/i })).toHaveAttribute(
      "aria-pressed",
      "false",
    )
    expect(
      container.querySelector('[data-slot="starter-prompts-row"]')?.getAttribute("data-active-id"),
    ).toBe("review")
  })

  it("shows the arrow on the selected card, not only on hover", () => {
    render(<StarterPromptsRow prompts={PROMPTS} activeId="plan" />)
    const button = screen.getByRole("button", { name: /plan a launch/i })
    expect(button.className).toContain("active:scale-[0.985]")
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("focus-visible:bg-accent")
  })
})

describe("StarterPromptsRowExample", () => {
  it("autoplay stays static under reduced motion (jsdom default)", async () => {
    const { default: Example } = await import("./examples/starter-prompts-row")
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
    expect(screen.getByRole("button", { name: /plan a launch/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("autoplay pauses on hover and hands over on interaction", async () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { default: Example } = await import("./examples/starter-prompts-row")
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
