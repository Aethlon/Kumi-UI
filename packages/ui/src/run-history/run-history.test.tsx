import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunHistory } from "./run-history"
import Example from "./examples/run-history"

const RUNS = [
  {
    id: "r1",
    title: "Theme toggles wiring",
    status: "running" as const,
    outcome: "Step 4 of 6",
    duration: "2m 14s",
    tokens: 18420,
    time: "09:41",
  },
  {
    id: "r2",
    title: "Preview deploy",
    status: "complete" as const,
    duration: "00:58",
    time: "08:19",
  },
]

describe("run-history", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="run-history"]')).toBeTruthy()
  })

  it("moves the active highlight when another run is selected", () => {
    const onSelect = vi.fn()
    render(<RunHistory runs={RUNS} onSelect={onSelect} />)
    const first = screen.getByRole("button", { name: /Theme toggles wiring/ })
    const second = screen.getByRole("button", { name: /Preview deploy/ })

    expect(first.getAttribute("aria-current")).toBe("true")
    expect(first.querySelector("span.absolute")?.className).toContain("scale-y-100")
    expect(second.querySelector("span.absolute")?.className).toContain("scale-y-0")

    fireEvent.click(second)

    expect(onSelect).toHaveBeenCalledWith("r2", RUNS[1])
    expect(second.getAttribute("aria-current")).toBe("true")
    expect(first.getAttribute("aria-current")).toBeNull()
    expect(second.querySelector("span.absolute")?.className).toContain("scale-y-100")
  })

  it("keeps long histories in a contained scroll region with a staggered entrance", () => {
    const { container } = render(<RunHistory runs={RUNS} />)
    const list = container.querySelector("ul") as HTMLElement
    expect(list.className).toContain("s02-list-in")
    expect(list.className).toContain("overflow-y-auto")
    expect(list.className).toContain("overscroll-contain")
    const row = screen.getByRole("button", { name: /Preview deploy/ })
    expect(row.className).toContain("motion-reduce:transition-none")
    expect(row.className).toContain("active:scale-[0.995]")
  })

  it("shows an animated empty state", () => {
    render(<RunHistory runs={[]} />)
    expect(screen.getByText("No runs yet.").className).toContain("motion-safe:animate")
  })
})
