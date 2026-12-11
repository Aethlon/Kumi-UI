import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { defaultIconPack, IconProvider, type IconPack } from "@kumi/icons"

import { TipsPanel } from "./tips-panel"
import Example from "./examples/tips-panel"

function CustomArrowRightGlyph() {
  return <span data-testid="custom-arrow-right-icon" />
}

const customPack: IconPack = {
  id: "tips-panel-test",
  name: "Tips Panel Test Pack",
  icons: { ...defaultIconPack.icons, "arrow-right": CustomArrowRightGlyph },
}

const TIPS = [
  { id: "a", title: "Alpha", description: "First tip", actionLabel: "Apply alpha" },
  { id: "b", title: "Beta", description: "Second tip", actionLabel: "Apply beta" },
]

describe("TipsPanel", () => {
  it("applies and un-applies a tip with tweened state", () => {
    const onApply = vi.fn()
    const { container } = render(<TipsPanel tips={TIPS} onApply={onApply} />)
    const progress = screen.getByRole("progressbar", { name: "Tips applied" })
    expect(progress.getAttribute("aria-valuenow")).toBe("0")

    fireEvent.click(screen.getByRole("button", { name: "Apply alpha" }))

    expect(onApply).toHaveBeenCalledWith("a")
    expect(screen.getByRole("button", { name: "Done" }).getAttribute("aria-pressed")).toBe("true")
    expect(progress.getAttribute("aria-valuenow")).toBe("1")
    expect(screen.getByText("1/2 applied")).toBeTruthy()
    expect(container.querySelector('[data-slot="tips-panel-item"]')?.getAttribute("data-applied")).toBe(
      "true",
    )
    expect(container.querySelector<HTMLElement>('[data-slot="tips-panel-progress"]')?.style.width).toBe(
      "50%",
    )

    fireEvent.click(screen.getByRole("button", { name: "Done" }))

    expect(progress.getAttribute("aria-valuenow")).toBe("0")
    expect(screen.getByRole("button", { name: "Apply alpha" })).toBeTruthy()
    expect(onApply).toHaveBeenCalledTimes(1)
  })

  it("resolves the action glyph through the active icon pack", () => {
    render(
      <IconProvider pack={customPack}>
        <TipsPanel tips={TIPS} />
      </IconProvider>,
    )
    expect(screen.getAllByTestId("custom-arrow-right-icon").length).toBeGreaterThan(0)
  })

  it("stagger-enters the cards and tweens the progress fill", () => {
    const { container } = render(<TipsPanel tips={TIPS} />)
    const grid = container.querySelector(".s02-list-in")
    expect(grid).toBeTruthy()
    const fill = container.querySelector('[data-slot="tips-panel-progress"]')
    expect(fill?.className).toContain("transition-[width]")
    expect(fill?.className).toContain("bg-rx-emerald")
    expect(fill?.className).toContain("motion-reduce:transition-none")
  })

  it("renders an empty panel without dividing by zero", () => {
    render(<TipsPanel tips={[]} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuemax")).toBe("0")
    expect(screen.getByText("0/0 applied")).toBeTruthy()
  })
})

describe("TipsPanelExample", () => {
  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Tips applied" })).toBeTruthy()
  })
})
