import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolArgumentsView } from "./tool-arguments-view"
import { ToolArgumentsViewExample } from "./examples/tool-arguments-view"

describe("ToolArgumentsView", () => {
  it("renders argument rows in dotmatrix type", () => {
    const { container } = render(<ToolArgumentsView args={{ relay: "RELAY-0420", limit: 250 }} />)
    expect(screen.getByText("relay")).toBeTruthy()
    expect(screen.getByText("RELAY-0420")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-arguments-view"]')).toBeTruthy()
  })

  it("collapses rows past maxRows into a reveal and expands on demand", () => {
    const { container } = render(
      <ToolArgumentsView args={{ a: "1", b: "2", c: "3", d: "4", e: "5" }} maxRows={2} />,
    )
    const reveal = container.querySelector("[data-reveal]")
    expect(reveal?.getAttribute("data-reveal")).toBe("closed")
    expect(reveal?.getAttribute("aria-hidden")).toBe("true")
    expect(reveal?.hasAttribute("inert")).toBe(true)

    const toggle = screen.getByRole("button", { name: /Show 3 more arguments/ })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(toggle.getAttribute("aria-controls")).toBe(reveal?.id)

    fireEvent.click(toggle)
    expect(container.querySelector("[data-reveal]")?.getAttribute("data-reveal")).toBe("open")
    expect(container.querySelector("[data-reveal]")?.getAttribute("aria-hidden")).toBe("false")
    expect(screen.getByText("e")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Show fewer arguments/ }).getAttribute("aria-expanded")).toBe("true")
  })

  it("animates the reveal with reduced-motion fallbacks", () => {
    const { container } = render(
      <ToolArgumentsView args={{ a: "1", b: "2", c: "3" }} maxRows={1} />,
    )
    const reveal = container.querySelector("[data-reveal]")
    expect(reveal?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal?.className).toContain("motion-reduce:transition-none")
    expect(reveal?.className).toContain("grid-rows-[0fr]")

    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Show 2 more arguments/ }).className).toContain("min-h-11")
    expect(container.querySelector(".overscroll-contain")).toBeTruthy()
  })

  it("shows the empty label for no arguments", () => {
    const { container } = render(<ToolArgumentsViewExample />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("No arguments recorded.")).toBeTruthy()
  })
})
