import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ButtonRow } from "./button-row"
import { buttonRowVariants } from "./button-row.variants"
import Example from "./examples/button-row"

describe("ButtonRow", () => {
  it("aligns children and forwards clicks to child buttons", () => {
    const onSave = vi.fn()
    const { container } = render(
      <ButtonRow align="between">
        <button type="button">Cancel</button>
        <button type="button" onClick={onSave}>
          Save
        </button>
      </ButtonRow>,
    )
    const root = container.querySelector('[data-slot="button-row"]')
    expect(root?.className).toContain("justify-between")
    expect(root?.className).toContain("flex-wrap")
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledTimes(1)
  })

  it("adds a hairline rule in the bordered variant", () => {
    const bordered = render(
      <ButtonRow variant="bordered">
        <button type="button">Go</button>
      </ButtonRow>,
    )
    expect(
      bordered.container.querySelector('[data-slot="button-row"]')?.className,
    ).toContain("border-border/35")
  })

  it("exposes token-only variants", () => {
    expect(buttonRowVariants({ align: "center" })).toContain("justify-center")
    expect(buttonRowVariants({ gap: "lg" })).toContain("gap-3")
    expect(buttonRowVariants({ wrap: false })).toContain("flex-nowrap")
    expect(buttonRowVariants({ wrap: false })).toContain("overscroll-x-contain")
    expect(buttonRowVariants()).toContain("pointer-coarse:[&_[data-slot=button]]:min-h-11")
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

describe("ButtonRow living example", () => {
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

describe("ButtonRowExample", () => {
  it("switches alignment, toggles the rule and counts saves", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "between" }))
    expect(screen.getByText(/Align between/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Save draft" }))
    expect(screen.getByText(/saved 1x/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Rule off/ }))
    expect(screen.getByRole("button", { name: /Rule on/ })).toBeTruthy()
  })
})
