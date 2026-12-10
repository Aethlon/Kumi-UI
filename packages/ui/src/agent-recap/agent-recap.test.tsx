import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentRecap } from "./agent-recap"
import Example from "./examples/agent-recap"

afterEach(cleanup)

const PROPS = {
  timeAway: "2H 14M",
  needsYou: [{ id: "deploy", label: "Approve production deploy" }],
  failed: [{ id: "checkout", label: "Checkout suite timed out" }],
  done: [{ id: "eval", label: "Nightly eval sweep complete" }],
}

describe("AgentRecap", () => {
  it("renders the three sections with their counts and telemetry", () => {
    render(<AgentRecap {...PROPS} />)
    expect(screen.getAllByText("Needs you").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("Approve production deploy")).toBeTruthy()
    expect(screen.getByText("Checkout suite timed out")).toBeTruthy()
    expect(screen.getByText("Nightly eval sweep complete")).toBeTruthy()
    expect(screen.getByText("2H 14M")).toBeTruthy()
  })

  it("reports an action and swaps the button for an animated check", () => {
    const onAction = vi.fn()
    const { container } = render(<AgentRecap {...PROPS} onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    expect(onAction).toHaveBeenCalledWith("needs", "deploy")
    expect(screen.getByLabelText("Done")).toBeTruthy()
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy()
  })

  it("animates the activity bars once on mount and renders final heights under reduced motion", () => {
    const { container } = render(<AgentRecap {...PROPS} activity={[1, 4, 2]} />)
    const bars = [...container.querySelectorAll<HTMLElement>('[data-slot="agent-recap-activity-bar"]')]
    expect(bars).toHaveLength(3)
    for (const bar of bars) {
      expect(bar.className).toContain("transition-[height]")
      expect(bar.className).toContain("motion-reduce:transition-none")
      // The test environment reports reduced motion: the final height must
      // render immediately, never gated behind the entrance tween.
      expect(bar.style.height).not.toBe("0%")
      expect(bar.style.transitionDelay).toBe("")
    }
  })

  it("keeps action buttons at a 44px touch target", () => {
    render(<AgentRecap {...PROPS} />)
    expect(screen.getByRole("button", { name: "Open" }).className).toContain("pointer-coarse:min-h-11")
  })

  it("colors the section indicators by meaning next to their titles", () => {
    const { container } = render(<AgentRecap {...PROPS} />)
    // needs → amber, failed → rose, done → emerald: hue on the icon, word on the section.
    expect(container.querySelector(".text-rx-amber")).toBeTruthy()
    expect(container.querySelector(".text-rx-rose")).toBeTruthy()
    expect(container.querySelector(".text-rx-emerald")).toBeTruthy()
    expect(container.textContent).toContain("Needs you")
    expect(container.textContent).toContain("Failed")
    expect(container.textContent).toContain("Completed")
  })
})

describe("AgentRecapExample", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="agent-recap-activity-bar"]').length).toBe(12)
  })
})
