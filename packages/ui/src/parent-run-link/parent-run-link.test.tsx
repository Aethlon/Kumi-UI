import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ParentRunLink } from "./parent-run-link"
import { parentRunLinkVariants } from "./parent-run-link.variants"
import Example from "./examples/parent-run-link"

describe("ParentRunLink", () => {
  it("renders the parent, run id and status", () => {
    render(<ParentRunLink parentName="Orchestrator" parentRunId="A100" parentStatus="running" />)
    expect(screen.getByText("Orchestrator")).toBeTruthy()
    expect(screen.getByText("#A100")).toBeTruthy()
    expect(screen.getByText("Spawned by")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("renders a real anchor when href is given", () => {
    render(<ParentRunLink parentName="Orchestrator" href="/runs/A100" />)
    const link = screen.getByRole("link", { name: /Spawned by Orchestrator/ })
    expect(link.getAttribute("href")).toBe("/runs/A100")
  })

  it("fires onOpen as a button without href", () => {
    const onOpen = vi.fn()
    render(<ParentRunLink parentName="Orchestrator" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: /Spawned by Orchestrator/ }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("supports the quiet variant", () => {
    expect(parentRunLinkVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example counts navigations", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Spawned by Orchestrator/ }))
    expect(screen.getByText(/NAVIGATED TO RUN #A100 × 1/)).toBeTruthy()
  })

  it("carries press, focus and reduced-motion feedback", () => {
    render(<ParentRunLink parentName="Orchestrator" onOpen={() => undefined} parentStatus="running" />)
    const trigger = screen.getByRole("button", { name: /Spawned by Orchestrator/ })
    expect(trigger.className).toContain("active:scale-[0.99]")
    expect(trigger.className).toContain("motion-reduce:transition-none")
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(trigger.className).toContain("min-h-11")
    expect(
      trigger.querySelector('[data-slot="agent-status-pill"]')?.className,
    ).toContain("transition-colors")
  })
})
