import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RewindControls } from "./rewind-controls"
import Example from "./examples/rewind-controls"

const STEPS = [
  { id: "s1", label: "Plan approved", time: "00:01:12" },
  { id: "s2", label: "Files mapped", time: "00:03:40" },
  { id: "s3", label: "First patch applied", time: "00:06:05" },
]

describe("rewind-controls", () => {
  it("renders the example at the controlled step", () => {
    render(<Example />)
    expect(screen.getByText("Files mapped")).toBeTruthy()
    expect(screen.getByText(/STEP 2/)).toBeTruthy()
  })

  it("step forward and back move the inspected step", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Step forward" }))
    expect(screen.getByText("First patch applied")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Step back" }))
    expect(screen.getByText(/STEP 2/)).toBeTruthy()
  })

  it("rewind reports the inspected step and stages the readout", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Rewind here/ }))
    expect(screen.getByText(/Rewound to s2/)).toBeTruthy()
    expect(container.querySelector('[data-slot="rewind-controls"]')?.getAttribute("data-rewound")).toBe("true")
  })

  it("toggles play state with an animated icon swap", () => {
    const { container } = render(<RewindControls steps={STEPS} defaultValue={0} />)
    const root = container.querySelector('[data-slot="rewind-controls"]')
    expect(root?.getAttribute("data-state")).toBe("paused")
    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(root?.getAttribute("data-state")).toBe("playing")
    const pause = screen.getByRole("button", { name: "Pause" })
    expect(pause.querySelector(".s02-pop-in")).toBeTruthy()
    fireEvent.click(pause)
    expect(root?.getAttribute("data-state")).toBe("paused")
  })

  it("keeps touch targets, dot transitions and reduced-motion fallbacks", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<RewindControls steps={STEPS} defaultValue={1} />)
    expect(screen.getByRole("slider").className).toContain("h-11")
    expect(screen.getByRole("button", { name: "Step to start" }).className).toContain("size-11")
    expect(screen.getByRole("button", { name: "Step forward" }).className).toContain("min-h-11")

    const label = container.querySelector(".s02-pop-in")
    expect(label).toBeTruthy()
    expect(label?.className).toContain("motion-reduce:animate-none")

    const dots = container.querySelectorAll('[aria-hidden] > span')
    const active = Array.from(dots).find((dot) => dot.className.includes("scale-125"))
    expect(active).toBeTruthy()
    expect(active?.className).toContain("transition-[background-color,transform]")
    // Final state is rendered even with animation collapsed.
    expect(screen.getByText("Files mapped")).toBeTruthy()
  })

  it("renders an empty state with no steps", () => {
    render(<RewindControls steps={[]} />)
    expect(screen.getByText(/No steps to rewind/)).toBeTruthy()
  })
})
