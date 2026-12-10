import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Stepper } from "./stepper"
import Example from "./examples/stepper"

const STEPS = ["Dispatch", "Retrieve", "Synthesize", "Respond"]

describe("stepper", () => {
  it("marks done, active and upcoming states with aria-current", () => {
    const { container } = render(<Stepper steps={STEPS} current={1} />)
    const items = container.querySelectorAll("li")
    expect(items[0]?.getAttribute("data-state")).toBe("done")
    expect(items[1]?.getAttribute("data-state")).toBe("active")
    expect(items[1]?.getAttribute("aria-current")).toBe("step")
    expect(items[2]?.getAttribute("data-state")).toBe("upcoming")
    expect(items[2]?.hasAttribute("aria-current")).toBe(false)
  })

  it("fills the rail up to the current step and animates it", () => {
    const { container, rerender } = render(<Stepper steps={STEPS} current={1} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails[0]?.getAttribute("data-rail")).toBe("filled")
    expect(rails[1]?.getAttribute("data-rail")).toBe("empty")
    const fill = rails[0]
    rerender(<Stepper steps={STEPS} current={2} />)
    expect(container.querySelectorAll("[data-rail]")[0]).toBe(fill)
    expect(container.querySelectorAll("[data-rail]")[1]?.getAttribute("data-rail")).toBe("filled")
    expect(container.querySelector('[data-rail="filled"]')?.className).toContain(
      "transition-[height]",
    )
  })

  it("runs the rail through the node centers across the row gap", () => {
    const { container } = render(<Stepper steps={STEPS} current={1} />)
    const connectors = container.querySelectorAll("[data-connector]")
    expect(connectors).toHaveLength(STEPS.length - 1)
    const node = container.querySelector("li span[class*='size-6']")
    // Class math only (jsdom has no layout): node size-6 (24px) centers at 12px; items-center + left-1/2 -translate-x-1/2 centers the 1px rail on the same axis.
    const nodeSize = Number(node?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    expect(Number(connectors[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(nodeSize / 2)
    expect(connectors[0]?.className).toContain("left-1/2")
    expect(connectors[0]?.className).toContain("-translate-x-1/2")
    // +1rem crosses the gap-4 between rows, landing on the next node center.
    expect(connectors[0]?.className).toContain("h-[calc(100%+1rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-4")
  })

  it("advances from the interactive example", () => {
    render(<Example />)
    expect(screen.getByText("STEP 3 / 4")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next step" }))
    expect(screen.getByText("STEP 4 / 4")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(screen.getByText("STEP 3 / 4")).toBeTruthy()
  })
})
