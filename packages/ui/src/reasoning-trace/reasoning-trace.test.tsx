import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReasoningTrace } from "./reasoning-trace"
import Example from "./examples/reasoning-trace"

const STEPS = [
  { id: "s1", label: "Parse constraints", detail: "Scoped to tokens.", elapsedMs: 240, status: "done" as const },
  { id: "s2", label: "Retrieve chunks", elapsedMs: 1280, status: "active" as const },
]

describe("ReasoningTrace", () => {
  it("prints elapsed and cumulative times and the total", () => {
    render(<ReasoningTrace steps={STEPS} />)
    expect(screen.getByText(/2 STEPS · 1.52S TOTAL/)).toBeTruthy()
    expect(screen.getByText(/240MS · \+240MS/)).toBeTruthy()
    expect(screen.getByText(/1.28S · \+1.52S/)).toBeTruthy()
  })

  it("the active step starts expanded; toggling another shows its detail", () => {
    const onStepSelect = vi.fn()
    const { container } = render(<ReasoningTrace steps={STEPS} onStepSelect={onStepSelect} />)
    const detail = screen.getByText("Scoped to tokens.")
    const reveal = detail.closest("[aria-hidden]") as HTMLElement
    expect(reveal.getAttribute("aria-hidden")).toBe("true")
    expect(reveal.className).toContain("grid-rows-[0fr]")

    fireEvent.click(screen.getByRole("button", { name: /Step: Parse constraints/ }))
    expect(onStepSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "s1" }))
    expect(reveal.getAttribute("aria-hidden")).toBe("false")
    expect(reveal.className).toContain("grid-rows-[1fr]")

    fireEvent.click(screen.getByRole("button", { name: /Step: Parse constraints/ }))
    expect(reveal.getAttribute("aria-hidden")).toBe("true")
    expect(reveal.className).toContain("grid-rows-[0fr]")
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
  })

  it("draws duration bars once with printed values and touch-sized rows", () => {
    const { container } = render(<ReasoningTrace steps={STEPS} />)
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0].getAttribute("aria-valuenow")).toBe("240")
    const bar = meters[0].firstElementChild as HTMLElement
    expect(bar.style.width).toBe("19%")
    expect(bar.className).toContain("transition-[width]")
    expect(
      screen.getByRole("button", { name: /Step: Retrieve chunks/ }).className,
    ).toContain("min-h-11")
    expect(container).toBeTruthy()
  })

  it("centers a per-step connector on the status nodes", () => {
    const { container } = render(<ReasoningTrace steps={STEPS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(STEPS.length - 1)
    const trigger = screen.getByRole("button", { name: /Step: Parse constraints/ })
    const node = trigger.querySelector("span[class*='size-5']")
    // Class math only (jsdom has no layout): node mt-0.5 size-5 (20px) inside px-2/py-2 (8px).
    const nodeSize = Number(node?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const insetX = Number(trigger.className.match(/px-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const centerY =
      Number(trigger.className.match(/py-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      Number(node?.className.match(/mt-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      nodeSize / 2
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      insetX + nodeSize / 2,
    )
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(centerY)
    expect(rails[0]?.className).toContain("h-[calc(100%+0.125rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-0.5")
  })

  it("example preselects the active step and reports toggles", () => {
    render(<Example />)
    expect(screen.getByText(/Two claims verified/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Step: Retrieve candidate/ }))
    expect(screen.getByText(/LAST STEP \/ S2/)).toBeTruthy()
  })
})
