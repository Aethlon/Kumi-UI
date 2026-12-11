import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { EcgLine } from "./ecg-line"

afterEach(cleanup)

describe("EcgLine", () => {
  it("renders the trace with a sweep segment by default", () => {
    const { container } = render(<EcgLine />)
    expect(container.querySelector('[data-slot="ecg-line"]')).toBeTruthy()
    expect(screen.getByRole("img", { name: "ECG trace" })).toBeTruthy()
    expect(container.querySelector("[data-ecg-sweep]")).toBeTruthy()
    expect(container.querySelector('[data-slot="ecg-line"]')?.getAttribute("data-animated")).toBe("true")
  })

  it("renders a static full trace when animated is false", () => {
    const { container } = render(<EcgLine animated={false} label="Held trace" />)
    expect(screen.getByRole("img", { name: "Held trace" })).toBeTruthy()
    expect(container.querySelector("[data-ecg-sweep]")).toBeNull()
    expect(container.querySelector('[data-slot="ecg-line"]')?.hasAttribute("data-animated")).toBe(false)
  })

  it("parks the sweep under reduced motion via scoped CSS", () => {
    const { container } = render(<EcgLine animated />)
    const css = container.querySelector("style")?.textContent ?? ""
    expect(css).toContain("@media (prefers-reduced-motion: reduce)")
    expect(css).toContain("kumi-ecg-sweep")
  })

  it("draws the base trace in once and parks the draw under reduced motion", () => {
    const { container } = render(<EcgLine animated={false} />)
    const base = container.querySelector("path")
    expect(base?.className.baseVal ?? base?.getAttribute("class")).toContain("kumi-ecg-line-draw")
    const css = container.querySelector("style")?.textContent ?? ""
    expect(css).toContain("kumi-ecg-draw")
    expect(css).toContain(".kumi-ecg-line-draw { animation: none;")
  })

  it("applies the tone and can hide the grid", () => {
    const { container } = render(<EcgLine tone="emerald" showGrid={false} />)
    expect(container.querySelector('[data-slot="ecg-line"]')?.getAttribute("data-tone")).toBe("emerald")
    expect(container.querySelectorAll("line").length).toBe(0)
  })
})

describe("EcgLine example", () => {
  it("holds and resumes the sweep", async () => {
    const { default: Example } = await import("./examples/ecg-line")
    const { container } = render(<Example />)
    expect(container.querySelector("[data-ecg-sweep]")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hold trace" }))
    expect(container.querySelector("[data-ecg-sweep]")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Resume sweep" }))
    fireEvent.click(screen.getByRole("button", { name: "Next tone" }))
    expect(screen.getByText(/SWEEPING/)).toBeTruthy()
  })
})
