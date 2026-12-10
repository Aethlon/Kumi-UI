import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SpecimenFrame } from "./specimen-frame"
import { specimenFrameBodyVariants, specimenFrameVariants } from "./specimen-frame.variants"
import Example from "./examples/specimen-frame"

describe("SpecimenFrame", () => {
  it("renders index chip, label, meta and body as a section", () => {
    const { container } = render(
      <SpecimenFrame index="01" label="Latency probe" meta="184ms" actions={<button type="button">Open</button>}>
        <p>Specimen body</p>
      </SpecimenFrame>,
    )
    const root = container.querySelector('[data-slot="specimen-frame"]')
    expect(root?.tagName).toBe("SECTION")
    expect(root?.className).toContain("rounded-2xl")
    expect(container.querySelector('[data-slot="specimen-frame-index"]')?.textContent).toBe("01")
    expect(screen.getByText("Latency probe")).toBeTruthy()
    expect(screen.getByText("184ms")).toBeTruthy()
    expect(screen.getByText("Specimen body")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Open" })).toBeTruthy()
  })

  it("omits the header strip when no header props are given", () => {
    const { container } = render(<SpecimenFrame>bare</SpecimenFrame>)
    expect(container.querySelector('[data-slot="specimen-frame-header"]')).toBeNull()
    expect(screen.getByText("bare")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(specimenFrameVariants({})).toContain("border-border/35")
    expect(specimenFrameBodyVariants({ size: "sm" })).toContain("p-3")
  })
})

describe("SpecimenFrameExample", () => {
  it("cycles specimens and switches variant", () => {
    render(<Example />)
    expect(screen.getByText(/Specimen 01/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next specimen" }))
    expect(screen.getByText(/Specimen 02/)).toBeTruthy()
    expect(screen.getByText("Eval trace")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "muted" }))
    expect(screen.getByText(/variant muted/)).toBeTruthy()
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Next specimen" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("stages the header and pops the index chip on change", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="specimen-frame-header"]')?.className).toContain(
      "s02-list-in",
    )
    expect(container.querySelector('[data-slot="specimen-frame-index"]')?.className).toContain(
      "s02-check-pop",
    )
  })
})
