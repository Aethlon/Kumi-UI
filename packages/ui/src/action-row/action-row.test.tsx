import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ActionRow } from "./action-row"
import { actionRowVariants } from "./action-row.variants"
import Example from "./examples/action-row"

describe("ActionRow", () => {
  it("renders leading status opposite the actions", () => {
    const { container } = render(
      <ActionRow leading={<span>Unsaved changes</span>}>
        <button type="button">Discard</button>
        <button type="button">Save</button>
      </ActionRow>,
    )
    const root = container.querySelector('[data-slot="action-row"]')
    expect(root?.className).toContain("border-border/35")
    expect(root?.className).toContain("flex-col")
    expect(container.querySelector('[data-slot="action-row-leading"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="action-row-actions"]')).toBeTruthy()
    expect(screen.getByText("Unsaved changes")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy()
  })

  it("omits the leading slot when not given", () => {
    const { container } = render(
      <ActionRow align="end">
        <button type="button">Only actions</button>
      </ActionRow>,
    )
    expect(container.querySelector('[data-slot="action-row-leading"]')).toBeNull()
    expect(screen.getByRole("button", { name: "Only actions" })).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(actionRowVariants({ variant: "boxed" })).toContain("rounded-lg")
    expect(actionRowVariants({ align: "start" })).toContain("sm:justify-start")
    expect(actionRowVariants()).toContain("pointer-coarse:[&_[data-slot=button]]:min-h-11")
  })

  it("tweens the status dot and reveals the status label", () => {
    const { container } = render(<Example />)
    const dot = container.querySelector('[data-slot="action-row-status-dot"]')
    expect(dot?.className).toContain("transition-colors")
    expect(dot?.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-reveal")?.textContent).toBe("Unsaved changes")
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

describe("ActionRow living example", () => {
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

describe("ActionRowExample", () => {
  it("updates the leading status when actions are clicked", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }))
    expect(screen.getAllByText(/Saved - 08:42/).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Boxed" }))
    expect(screen.getByText(/Status:/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Discard" }))
    expect(screen.getAllByText(/Discarded/).length).toBeGreaterThan(0)
  })
})
