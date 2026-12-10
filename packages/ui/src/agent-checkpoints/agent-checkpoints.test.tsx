import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentCheckpoints, type AgentCheckpoint } from "./agent-checkpoints"
import Example from "./examples/agent-checkpoints"

const CHECKPOINTS: AgentCheckpoint[] = [
  { id: "cp1", label: "Plan approved", time: "00:01:12", note: "Scope locked" },
  { id: "cp2", label: "Patch applied", time: "00:06:05", note: "Tests passing" },
]

describe("AgentCheckpoints", () => {
  it("renders the canonical example with the last checkpoint active", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Review requested")).toBeTruthy()
    expect(screen.getByText("4 Saved")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Review requested/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
  })

  it("moves the active marker and re-pops the detail panel on selection", () => {
    const { container } = render(<AgentCheckpoints checkpoints={CHECKPOINTS} />)
    fireEvent.click(screen.getByRole("button", { name: /Plan approved/ }))

    expect(screen.getByRole("button", { name: /Plan approved/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(screen.getByRole("button", { name: /Patch applied/ }).getAttribute("aria-pressed")).toBe(
      "false",
    )
    const detail = container.querySelector('[data-checkpoint="cp1"]')
    expect(detail?.className).toContain("s02-pop-in")
    expect(detail?.textContent).toContain("Scope locked")
  })

  it("rewinds to the active checkpoint and marks it restored", () => {
    const onRewind = vi.fn()
    render(<AgentCheckpoints checkpoints={CHECKPOINTS} onRewind={onRewind} />)
    fireEvent.click(screen.getByRole("button", { name: /Plan approved/ }))
    fireEvent.click(screen.getByRole("button", { name: "Rewind to here" }))

    expect(onRewind).toHaveBeenCalledWith("cp1")
    expect(screen.getByText("RESTORED")).toBeTruthy()
    expect(screen.getByText("Rewound")).toBeTruthy()
  })

  it("centers the rail on the checkpoint dots", () => {
    const { container } = render(<AgentCheckpoints checkpoints={CHECKPOINTS} />)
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

  it("carries eased dot transitions and 44px rows", () => {
    const { container } = render(<AgentCheckpoints checkpoints={CHECKPOINTS} />)
    const dot = container.querySelector("li > span[aria-hidden]")
    expect(dot?.className).toContain("duration-200")
    expect(screen.getAllByRole("button", { name: /Plan approved|Patch applied/ })[0].className).toContain(
      "min-h-11",
    )
  })
})
