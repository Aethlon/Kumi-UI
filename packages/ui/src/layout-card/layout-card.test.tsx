import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LayoutCard } from "./layout-card"
import type { LayoutPattern } from "./layout-card.types"
import { layoutCardVariants, layoutCardWireframeVariants } from "./layout-card.variants"
import Example from "./examples/layout-card"

const SIGNATURE_BLOCK: Record<LayoutPattern, string> = {
  "hero-left": "media",
  "hero-center": "eyebrow",
  split: "panel",
  grid: "cell",
}

describe("LayoutCard", () => {
  it("renders the layout name, description and default breakpoint meta", () => {
    const { container } = render(
      <LayoutCard
        name="Landing hero"
        description="Copy leads left; media anchors right."
        pattern="hero-left"
      />,
    )

    expect(screen.getByText("Landing hero")).toBeTruthy()
    expect(screen.getByText("Copy leads left; media anchors right.")).toBeTruthy()
    expect(screen.getByText("DESKTOP · ≥1024")).toBeTruthy()

    const root = container.querySelector('[data-slot="layout-card"]')
    expect(root?.getAttribute("data-pattern")).toBe("hero-left")
    expect(root?.getAttribute("data-selected")).toBe("false")
    expect(
      screen.getByRole("img", { name: "Landing hero layout preview" }).getAttribute("data-pattern"),
    ).toBe("hero-left")
  })

  for (const pattern of Object.keys(SIGNATURE_BLOCK) as LayoutPattern[]) {
    it(`renders the ${pattern} wireframe signature blocks`, () => {
      const { container } = render(<LayoutCard name="Preset" pattern={pattern} />)
      const wireframe = container.querySelector('[data-slot="layout-card-wireframe"]')

      expect(wireframe?.getAttribute("data-pattern")).toBe(pattern)
      expect(wireframe?.querySelectorAll(`[data-block="${SIGNATURE_BLOCK[pattern]}"]`).length).toBeGreaterThan(0)
      if (pattern === "grid") {
        expect(wireframe?.querySelectorAll('[data-block="cell"]').length).toBe(6)
      }
      if (pattern === "split") {
        expect(wireframe?.querySelectorAll('[data-block="panel"]').length).toBe(2)
      }
    })
  }

  it("shows a breakpoint override instead of the pattern default", () => {
    render(<LayoutCard name="Preset" pattern="grid" breakpoint="TABLET · ≥768" />)

    expect(screen.getByText("TABLET · ≥768")).toBeTruthy()
    expect(screen.queryByText("RESPONSIVE · 320–1440")).toBeNull()
  })

  it("selects on button activation and reports the pattern", () => {
    const onSelect = vi.fn()
    const { container } = render(
      <LayoutCard name="Landing hero" pattern="hero-left" onSelect={onSelect} />,
    )
    const root = container.querySelector('[data-slot="layout-card"]')
    const button = screen.getByRole("button", { name: "Select Landing hero layout" })

    expect(button.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(button)

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith("hero-left")
    expect(root?.getAttribute("data-selected")).toBe("true")
    expect(screen.getByRole("button", { name: "Landing hero layout selected" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Landing hero layout selected" }).textContent).toContain("Selected")
  })

  it("honours defaultSelected and controlled selected state", () => {
    const onSelect = vi.fn()
    const { container } = render(
      <LayoutCard name="Preset" pattern="split" defaultSelected onSelect={onSelect} />,
    )
    const root = container.querySelector('[data-slot="layout-card"]')

    expect(root?.getAttribute("data-selected")).toBe("true")
    expect(screen.getByRole("button", { name: "Preset layout selected" }).getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Preset layout selected" }))
    expect(onSelect).toHaveBeenCalledWith("split")
  })

  it("toggles back off on a second press and keeps a 44px target", () => {
    const { container } = render(<LayoutCard name="Landing hero" pattern="hero-left" />)
    const root = container.querySelector('[data-slot="layout-card"]')
    const button = screen.getByRole("button", { name: "Select Landing hero layout" })

    expect(button.className).toContain("min-h-11")

    fireEvent.click(button)
    expect(root?.getAttribute("data-selected")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Landing hero layout selected" }))
    expect(root?.getAttribute("data-selected")).toBe("false")
    expect(screen.getByRole("button", { name: "Select Landing hero layout" }).getAttribute("aria-pressed")).toBe(
      "false",
    )
  })

  it("disables selection while disabled", () => {
    const onSelect = vi.fn()
    render(<LayoutCard name="Locked" pattern="grid" disabled onSelect={onSelect} />)

    const button = screen.getByRole("button", { name: "Select Locked layout" }) as HTMLButtonElement
    expect(button.disabled).toBe(true)

    fireEvent.click(button)

    expect(onSelect).not.toHaveBeenCalled()
  })

  it("exposes token-only variant maps", () => {
    expect(layoutCardVariants({ variant: "quiet", size: "sm" })).toContain("bg-muted/40")
    expect(layoutCardVariants({})).toContain("border-border/35")
    expect(layoutCardWireframeVariants({ tone: "accent" })).toContain("bg-accent")
    expect(layoutCardWireframeVariants({ tone: "muted" })).toContain("bg-muted")
  })
})

describe("LayoutCardExample", () => {
  it("starts on the hero-left wireframe with a not-selected status", () => {
    const { container } = render(<Example />)
    const firstCard = container.querySelector('[data-slot="layout-card"]')

    expect(firstCard?.getAttribute("data-pattern")).toBe("hero-left")
    expect(screen.getByText("Landing hero")).toBeTruthy()
    expect(screen.getByRole("img", { name: "Landing hero layout preview" })).toBeTruthy()
    expect(screen.getByText(/Not selected/)).toBeTruthy()
    expect(screen.queryByText("Card grid")).toBeNull()
  })

  it("marks the card selected from the example status line", () => {
    render(<Example />)

    fireEvent.click(screen.getByRole("button", { name: "Select Landing hero layout" }))

    expect(screen.getByText(/Hero left · Selected/)).toBeTruthy()
  })

  it("shows a disabled compact edge card", () => {
    render(<Example />)

    const button = screen.getByRole("button", { name: "Select Grid (locked) layout" }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
  })
})
