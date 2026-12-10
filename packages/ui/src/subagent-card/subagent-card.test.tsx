import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SubagentCard } from "./subagent-card"
import { subagentCardVariants } from "./subagent-card.variants"
import Example from "./examples/subagent-card"

describe("SubagentCard", () => {
  it("renders task, status, parent and run meta", () => {
    render(
      <SubagentCard name="Builder" task="Rewrite panels" status="running" progress={40} runId="A101" parentName="Orchestrator" />,
    )
    expect(screen.getByText("Rewrite panels")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText(/SPAWNED BY ORCHESTRATOR/)).toBeTruthy()
    expect(screen.getByText("RUN #A101")).toBeTruthy()
    expect(screen.getByText("40%")).toBeTruthy()
  })

  it("clamps progress to 100", () => {
    render(<SubagentCard name="Builder" progress={140} />)
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("fires onOpen and onStop from its actions", () => {
    const onOpen = vi.fn()
    const onStop = vi.fn()
    render(<SubagentCard name="Builder" onOpen={onOpen} onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: "Open run" }))
    fireEvent.click(screen.getByRole("button", { name: "Stop Builder" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("supports the quiet variant", () => {
    expect(subagentCardVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("re-keys the status pill and rolls progress", () => {
    const { container, rerender } = render(
      <SubagentCard name="Builder" status="running" progress={40} />,
    )
    const statusBefore = container.querySelector('[data-motion="status"]')
    const rollBefore = container.querySelector('[data-motion="roll"]')
    rerender(<SubagentCard name="Builder" status="done" progress={100} />)
    expect(container.querySelector('[data-motion="status"]')).not.toBe(statusBefore)
    expect(container.querySelector('[data-motion="roll"]')).not.toBe(rollBefore)
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
  })

  it("keeps actions at touch size with press feedback", () => {
    render(<SubagentCard name="Builder" onOpen={() => {}} onStop={() => {}} />)
    const stop = screen.getByRole("button", { name: "Stop Builder" })
    expect(stop.className).toContain("min-h-11")
    expect(stop.className).toContain("active:scale-90")
    expect(screen.getByRole("button", { name: "Open run" }).className).toContain("min-h-11")
  })

  it("example advances progress and pauses on stop", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Advance task" }))
    expect(screen.getByText(/PROGRESS \/ 60%/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Stop Builder" }))
    expect(screen.getByText(/PAUSED BY OPERATOR/)).toBeTruthy()
  })
})
