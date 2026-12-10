import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentPanelHeader } from "./agent-panel-header"
import { agentPanelHeaderVariants } from "./agent-panel-header.variants"
import Example from "./examples/agent-panel-header"

afterEach(cleanup)

describe("AgentPanelHeader", () => {
  it("renders sigil, title, count, pill and meta", () => {
    const { container } = render(
      <AgentPanelHeader
        title="Atlas"
        agentName="Atlas"
        subtitle="Indexer — workspace sources"
        meta="RUN #A013F"
        count={14}
        status="running"
        actions={<span>tail</span>}
      />,
    )
    expect(screen.getByRole("heading", { name: "Atlas" })).toBeTruthy()
    expect(screen.getByText("Indexer — workspace sources")).toBeTruthy()
    expect(screen.getByText("RUN #A013F")).toBeTruthy()
    expect(screen.getByText("14")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("tail")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-mark"]')).toBeTruthy()
  })

  it("renders a custom icon when no agentName is given", () => {
    const { container } = render(<AgentPanelHeader title="Panel" icon={<span data-testid="glyph">◆</span>} />)
    expect(screen.getByTestId("glyph")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-mark"]')).toBeNull()
  })

  it("exposes token-only variants including sticky", () => {
    expect(agentPanelHeaderVariants({ variant: "default" })).toContain("border-border/25")
    expect(agentPanelHeaderVariants({ sticky: true })).toContain("sticky")
    expect(agentPanelHeaderVariants({ sticky: true })).toContain("bg-card")
    // Sticky bars respect the top safe area and keep a hairline rim.
    expect(agentPanelHeaderVariants({ sticky: true })).toContain("env(safe-area-inset-top)")
    expect(agentPanelHeaderVariants({ sticky: true })).toContain("shadow-[var(--shadow-surface)]")
  })

  it("re-keys the count and status so state changes animate", () => {
    const { container, rerender } = render(
      <AgentPanelHeader title="Atlas" count={3} status="running" />,
    )
    const count = () => container.querySelector('[data-slot="agent-panel-header-count"]')
    const status = () => container.querySelector('[data-slot="agent-panel-header-status"]')
    expect(count()?.className).toContain("s02-pop-in")
    expect(count()?.className).toContain("motion-reduce:animate-none")
    expect(status()?.className).toContain("s02-pop-in")

    rerender(<AgentPanelHeader title="Atlas" count={4} status="complete" />)
    expect(count()?.textContent).toBe("4")
    expect(screen.getByText("Done")).toBeTruthy()
  })
})

describe("AgentPanelHeaderExample", () => {
  it("counts refreshes and toggles sticky", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }))
    expect(screen.getByText(/Refreshes \/ 1/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Sticky header" }))
    expect(container.querySelector('[data-slot="agent-panel-header"]')?.getAttribute("data-sticky")).toBe("true")
  })
})
