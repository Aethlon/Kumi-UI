import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CheckpointList } from "./checkpoint-list"
import Example from "./examples/checkpoint-list"

describe("checkpoint-list", () => {
  it("renders the example with the latest checkpoint selected", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /Review requested/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("selecting a checkpoint moves the restore target", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Files mapped/ }))
    expect(screen.getByText("14 files touched across 3 packages.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Restore/ }))
    expect(screen.getByText("Restored Files mapped")).toBeTruthy()
  })

  it("renders the empty label when there are no checkpoints", () => {
    render(<CheckpointList checkpoints={[]} />)
    expect(screen.getByText(/No checkpoints yet/)).toBeTruthy()
  })

  it("marks the selected row and pops its timeline dot", () => {
    render(<Example />)
    const row = screen.getByRole("button", { name: /Review requested/ })
    expect(row.dataset.state).toBe("active")
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.closest("li")?.querySelector(".s02-check-pop")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Plan approved/ }))
    const next = screen.getByRole("button", { name: /Plan approved/ })
    expect(next.dataset.state).toBe("active")
    expect(row.dataset.state).toBe("idle")
  })

  it("centers the rail on the checkpoint dots", () => {
    const { container } = render(<Example />)
    const rail = container.querySelector("[data-rail]")
    const dot = container.querySelector("li > span[aria-hidden]")
    const list = container.querySelector("ol")
    const button = screen.getByRole("button", { name: /Plan approved/ })
    expect(rail).toBeTruthy()
    expect(dot).toBeTruthy()
    // Class math only (jsdom has no layout): Tailwind spacing unit = 4px.
    const spacing = (cls: string, pattern: RegExp) => Number(cls.match(pattern)?.[1]) * 4
    const dotSize = spacing(dot?.className ?? "", /size-(\d+(?:\.\d+)?)/)
    const translateX = (dot?.className ?? "").includes("-translate-x-1/2") ? -dotSize / 2 : 0
    const dotCenterX =
      spacing(list?.className ?? "", /pl-(\d+(?:\.\d+)?)/) -
      spacing(dot?.className ?? "", /-left-(\d+(?:\.\d+)?)/) +
      translateX +
      dotSize / 2
    const railCenterX = Number(rail?.className.match(/left-\[(-?\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5
    expect(railCenterX).toBe(dotCenterX)
    const dotCenterY = spacing(dot?.className ?? "", /top-(\d+(?:\.\d+)?)/) + dotSize / 2
    expect(spacing(rail?.className ?? "", /top-(\d+(?:\.\d+)?)/)).toBe(dotCenterY)
    const rowHeight = spacing(button.className, /min-h-(\d+(?:\.\d+)?)/)
    expect(spacing(rail?.className ?? "", /bottom-(\d+(?:\.\d+)?)/)).toBe(rowHeight - dotCenterY)
  })

  it("staggers row entrances and scrolls long lists inside the panel", () => {
    const many = Array.from({ length: 8 }, (_, index) => ({
      id: `cp${index}`,
      label: `Checkpoint ${index}`,
      time: `00:0${index}:00`,
    }))
    const { container } = render(<CheckpointList checkpoints={many} />)
    const rows = Array.from(container.querySelectorAll("ol > li")) as HTMLElement[]
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
    const list = container.querySelector("ol") as HTMLElement
    expect(list.className).toContain("overflow-y-auto")
    expect(list.className).toContain("overscroll-contain")
  })
})
