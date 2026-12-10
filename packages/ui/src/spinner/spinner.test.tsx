import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Spinner } from "./spinner"
import Example from "./examples/spinner"

describe("spinner", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("exposes a named status role and static reduced-motion fallback", () => {
    render(<Spinner />)
    const status = screen.getByRole("status", { name: "Loading" })
    expect(status.getAttribute("data-slot")).toBe("spinner")
    const classes = status.getAttribute("class") ?? ""
    expect(classes).toContain("animate-spin")
    expect(classes).toContain("motion-reduce:animate-none")
    expect(classes).toContain("pointer-events-none")
  })

  it("keeps the phase text and progress fill in sync with the loop state", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Indexing relays")).toBeTruthy()
    const fill = container.querySelector('[data-phase] > span') as HTMLElement
    expect(fill.style.width).toBe("33.33333333333333%")
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root as HTMLElement)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
