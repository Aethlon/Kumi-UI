import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StageFrame } from "./stage-frame"
import Example from "./examples/stage-frame"

describe("StageFrame", () => {
  it("renders the example with label, meta and footer", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="stage-frame"]')).toBeTruthy()
    expect(screen.getByText(/Stage \/ Preview/i)).toBeTruthy()
    expect(screen.getByText("LIVE")).toBeTruthy()
    expect(screen.getByText("CANVAS / 20PX")).toBeTruthy()
    expect(screen.getByText("Preview surface")).toBeTruthy()
  })

  it("collapses and reopens the body with a stateful inline reveal", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle stage content" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    const wrapper = () =>
      container.querySelector('[data-slot="stage-frame-body-wrapper"]') as HTMLElement

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(wrapper().getAttribute("data-state")).toBe("closed")
    expect(wrapper().getAttribute("aria-hidden")).toBe("true")
    expect(wrapper().hasAttribute("inert")).toBe(true)
    expect(wrapper().className).toContain("grid-rows-[0fr]")
    expect(toggle.getAttribute("aria-controls")).toBe(wrapper().id)

    fireEvent.click(toggle)
    expect(wrapper().getAttribute("data-state")).toBe("open")
    expect(wrapper().getAttribute("aria-hidden")).toBeNull()
    expect(wrapper().hasAttribute("inert")).toBe(false)
    expect(wrapper().className).toContain("grid-rows-[1fr]")
  })

  it("renders header actions when supplied", () => {
    render(<StageFrame label="S" actions={<span>ACT</span>} />)
    expect(screen.getByText("ACT")).toBeTruthy()
  })

  it("does not render a toggle when not collapsible", () => {
    render(<StageFrame label="S">body</StageFrame>)
    expect(screen.queryByRole("button", { name: "Toggle stage content" })).toBeNull()
    expect(screen.getByText("body")).toBeTruthy()
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Toggle stage content" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
