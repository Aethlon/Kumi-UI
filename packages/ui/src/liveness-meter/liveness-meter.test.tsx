import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { LivenessMeter } from "./liveness-meter"

afterEach(() => {
  cleanup()
})

describe("LivenessMeter", () => {
  it("renders the value, word and threshold tick", () => {
    const { container } = render(<LivenessMeter label="API liveness" value={98} threshold={95} />)
    expect(container.querySelector('[data-slot="liveness-meter"]')).toBeTruthy()
    expect(screen.getByText("98")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("THRESHOLD 95%")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("API liveness 98 percent")
    expect(container.querySelector("[data-threshold-tick]")).toBeTruthy()
  })

  it("derives degraded and down tones from the threshold", () => {
    const { container, rerender } = render(<LivenessMeter value={70} threshold={95} />)
    expect(container.querySelector('[data-slot="liveness-meter"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText("Degraded")).toBeTruthy()

    rerender(<LivenessMeter value={20} threshold={95} />)
    expect(container.querySelector('[data-slot="liveness-meter"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Down")).toBeTruthy()
  })

  it("clamps out-of-range values", () => {
    render(<LivenessMeter value={140} />)
    expect(screen.getByText("100")).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("100")
  })

  it("animates value, fill and threshold tick with reduced-motion safety", () => {
    const { container, rerender } = render(<LivenessMeter value={98} threshold={95} />)
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain("500ms")
    expect(container.querySelector("[data-threshold-tick]")?.className).toContain("transition-[left]")
    const pops = [...container.querySelectorAll(".s02-pop-in")].map((node) => node.textContent)
    expect(pops).toContain("98")
    expect(pops).toContain("Live")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")

    rerender(<LivenessMeter value={40} threshold={95} />)
    expect(screen.getByText("40")).toBeTruthy()
    expect(container.querySelector('[data-slot="liveness-meter"]')?.getAttribute("data-tone")).toBe("rose")
  })
})
