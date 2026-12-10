import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CtaBand } from "./cta-band"
import Example from "./examples/cta-band"

describe("CtaBand", () => {
  it("renders the example band with both action slots", () => {
    const { container } = render(<Example />)
    const band = container.querySelector('[data-slot="cta-band"]')
    expect(band?.getAttribute("data-variant")).toBe("default")
    expect(screen.getByRole("heading", { name: "Ship the next relay tonight" })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Start free/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Talk to us" })).toBeTruthy()
    expect(screen.getByText("Clicks / 0")).toBeTruthy()
  })

  it("counts primary clicks and hands the living example over", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /Start free/ }))
    expect(screen.getByText("Clicks / 1")).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("maps the brand surface to the brand token", () => {
    const { container } = render(<CtaBand variant="brand" title="Brand band" />)
    const band = container.querySelector('[data-slot="cta-band"]')
    expect(band?.getAttribute("data-variant")).toBe("brand")
    expect(band?.className).toContain("bg-brand")
  })

  it("renders without actions when slots are empty", () => {
    const { container } = render(<CtaBand title="Quiet band" />)
    expect(container.querySelector('[data-slot="cta-band"]')).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })
})
