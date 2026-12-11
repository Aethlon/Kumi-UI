import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressNav } from "./progress-nav"

const items = [
  { id: "a", label: "Workspace" },
  { id: "b", label: "Relay" },
  { id: "c", label: "Launch" },
]

describe("ProgressNav", () => {
  it("derives the percentage from the current index", () => {
    render(<ProgressNav items={items} current={1} />)
    const bar = screen.getByRole("progressbar")
    expect(bar).toHaveAttribute("aria-valuenow", "50")
    expect(screen.getByText(/01|02 \/ 03 - 50%/)).toBeTruthy()
  })

  it("marks the current item and calls onSelect", () => {
    const onSelect = vi.fn()
    render(<ProgressNav items={items} current={1} onSelect={onSelect} />)
    const current = screen.getByRole("button", { name: /relay/i })
    expect(current).toHaveAttribute("aria-current", "step")
    fireEvent.click(screen.getByRole("button", { name: /workspace/i }))
    expect(onSelect).toHaveBeenCalledWith(0, items[0])
  })

  it("honours an explicit value override", () => {
    render(<ProgressNav items={items} current={0} value={25} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25")
  })

  it("tweens the fill, marks complete steps in emerald with a printed word, and presses at 44px", () => {
    const { container } = render(<ProgressNav items={items} current={1} onSelect={() => {}} />)
    const root = container.querySelector('[data-slot="progress"]')
    expect(root?.className).toContain("bg-brand")
    expect(root?.className).toContain("duration-500")
    const workspace = screen.getByRole("button", { name: /workspace/i })
    expect(workspace.className).toContain("min-h-11")
    expect(workspace.className).toContain("active:scale-[0.98]")
    expect(screen.getByText("complete,")).toBeTruthy()
    const badge = workspace.querySelector('[aria-hidden="true"]')
    expect(badge?.className).toContain("text-rx-emerald")
    expect(screen.getByRole("button", { name: /relay/i }).className).toContain("bg-muted")
  })

  it("example readout follows selection and hands over on interaction", async () => {
    const { default: Example } = await import("./examples/progress-nav")
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /launch/i }))
    expect(screen.getByText("CURRENT / LAUNCH")).toBeTruthy()
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
