import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BlockBuilder } from "./block-builder"
import BlockBuilderDemo from "./examples/block-builder"

function blockRows(container: HTMLElement) {
  return [...container.querySelectorAll('[data-slot="block-builder-block"]')]
}

describe("BlockBuilder", () => {
  it("renders the palette and the default canvas blocks", () => {
    const { container } = render(<BlockBuilder />)

    for (const label of ["Hero", "CTA", "Features", "Pricing"]) {
      expect(screen.getByRole("button", { name: label })).toBeTruthy()
    }
    expect(blockRows(container)).toHaveLength(2)
    expect(blockRows(container).map((row) => row.getAttribute("data-type"))).toEqual([
      "hero",
      "features",
    ])
    expect(screen.getByText(/02 BLOCKS/)).toBeTruthy()
    expect(container.querySelector('[data-slot="block-builder-palette"]')).toBeTruthy()
  })

  it("appends a block when a palette button is clicked", () => {
    const { container } = render(<BlockBuilder />)
    const canvas = container.querySelector('[data-slot="block-builder-canvas"]') as HTMLElement

    fireEvent.click(screen.getByRole("button", { name: "Pricing" }))

    expect(blockRows(container)).toHaveLength(3)
    expect(blockRows(container).at(-1)?.getAttribute("data-type")).toBe("pricing")
    expect(canvas.textContent).toContain("Pricing")
    expect(screen.getByText(/03 BLOCKS/)).toBeTruthy()
  })

  it("removes a block with its remove button and shows the empty state", () => {
    const { container } = render(
      <BlockBuilder defaultBlocks={[{ id: "only-hero", type: "hero", visible: true }]} />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Remove Hero block" }))

    expect(blockRows(container)).toHaveLength(0)
    expect(screen.getByText(/No blocks yet/)).toBeTruthy()
    expect(screen.getByText(/00 BLOCKS/)).toBeTruthy()
  })

  it("reorders blocks with the up/down buttons", () => {
    const { container } = render(<BlockBuilder />)

    fireEvent.click(screen.getByRole("button", { name: "Move Features block up" }))

    expect(blockRows(container).map((row) => row.getAttribute("data-type"))).toEqual([
      "features",
      "hero",
    ])
  })

  it("toggles block visibility with its switch", () => {
    const { container } = render(<BlockBuilder />)

    fireEvent.click(screen.getByRole("switch", { name: "Show Hero block" }))

    expect(blockRows(container)[0]?.getAttribute("data-visible")).toBe("false")
    expect(screen.getByText(/01 VISIBLE/)).toBeTruthy()
  })

  it("switches the canvas width with the device toggle", () => {
    const { container } = render(<BlockBuilder />)
    const canvas = container.querySelector('[data-slot="block-builder-canvas"]') as HTMLElement

    expect(canvas.className).toContain("transition-[max-width]")
    expect(canvas.className).toContain("max-w-2xl")
    expect(canvas.getAttribute("data-device")).toBe("desktop")

    fireEvent.click(screen.getByRole("button", { name: /Mobile/ }))

    expect(canvas.className).toContain("max-w-[390px]")
    expect(canvas.getAttribute("data-device")).toBe("mobile")

    fireEvent.click(screen.getByRole("button", { name: /Desktop/ }))

    expect(canvas.className).toContain("max-w-2xl")
    expect(canvas.getAttribute("data-device")).toBe("desktop")
  })

  it("shows a printed visibility dot and gates rows behind a staged list", () => {
    const { container } = render(
      <BlockBuilder
        defaultBlocks={[
          { id: "vis-hero", type: "hero", visible: true },
          { id: "hid-cta", type: "cta", visible: false },
        ]}
      />,
    )
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const dots = [...container.querySelectorAll('[data-slot="block-builder-visibility-dot"]')]
    expect(dots).toHaveLength(2)
    expect(dots[0]?.className).toContain("bg-rx-emerald")
    expect(dots[1]?.className).toContain("bg-muted-foreground/40")
    expect(screen.getByText("(hidden)")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<BlockBuilderDemo />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders the interactive example with a hidden block", () => {
    const { container } = render(<BlockBuilderDemo />)

    expect(blockRows(container)).toHaveLength(3)
    expect(blockRows(container).map((row) => row.getAttribute("data-visible"))).toEqual([
      "true",
      "true",
      "false",
    ])
    expect(screen.getByText(/02 VISIBLE/)).toBeTruthy()
  })
})
