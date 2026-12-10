import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffStatBar } from "./diff-stat-bar"
import Example from "./examples/diff-stat-bar"

describe("DiffStatBar", () => {
  it("renders proportional segments, counts and an accessible label", () => {
    const { container } = render(<DiffStatBar additions={75} deletions={25} filesChanged={4} />)
    expect(screen.getByRole("img", { name: /\+75 additions, −25 deletions, 4 files changed/ })).toBeTruthy()
    expect(screen.getByText("+75")).toBeTruthy()
    expect(screen.getByText("−25")).toBeTruthy()
    expect(screen.getByText("4 files")).toBeTruthy()
    const add = container.querySelector('[data-part="additions"]') as HTMLElement
    const del = container.querySelector('[data-part="deletions"]') as HTMLElement
    expect(add.style.width).toBe("75%")
    expect(del.style.width).toBe("25%")
  })

  it("handles zero changes without dividing by zero", () => {
    render(<DiffStatBar additions={0} deletions={0} />)
    expect(screen.getByText("+0")).toBeTruthy()
    expect(screen.getByRole("img", { name: /\+0 additions/ })).toBeTruthy()
  })

  it("can hide counts", () => {
    render(<DiffStatBar additions={10} deletions={2} showCounts={false} />)
    expect(screen.queryByText("+10")).toBeNull()
  })

  it("grows segments once on mount and tweens width updates", () => {
    const { container, rerender } = render(<DiffStatBar additions={60} deletions={40} filesChanged={3} />)
    const add = container.querySelector('[data-part="additions"]') as HTMLElement
    expect(add.className).toContain("origin-left")
    expect(add.className).toContain("transition-[width]")
    expect(add.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-item-in, [class*='s02-item-in']")).toBeTruthy()

    rerender(<DiffStatBar additions={20} deletions={80} filesChanged={3} />)
    expect(add.style.width).toBe("20%")
    expect((container.querySelector('[data-part="deletions"]') as HTMLElement).style.width).toBe("80%")
  })

  it("example switches presets on interaction", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Mixed" }))
    expect(screen.getByRole("button", { name: "Mixed" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("+31")).toBeTruthy()
    expect(screen.getByText("−31")).toBeTruthy()
  })
})
