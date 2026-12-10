import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DelegationChain } from "./delegation-chain"
import type { DelegationChainNode } from "./delegation-chain.types"
import { delegationChainVariants } from "./delegation-chain.variants"
import Example from "./examples/delegation-chain"

const CHAIN: DelegationChainNode[] = [
  { id: "root", agent: "Orchestrator", task: "Plan the release", status: "running", runId: "A100" },
  { id: "leaf", agent: "Builder", task: "Write the changelog", status: "done", runId: "A101" },
]

describe("DelegationChain", () => {
  it("renders parent to child nodes with statuses and run ids", () => {
    render(<DelegationChain chain={CHAIN} />)
    // Name appears in the node row and the live detail line.
    expect(screen.getAllByText("Orchestrator").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("Write the changelog")).toBeTruthy()
    expect(screen.getByText("#A101")).toBeTruthy()
    expect(screen.getAllByText("Running").length).toBeGreaterThan(0)
  })

  it("selects a node and fires onSelect", () => {
    const onSelect = vi.fn()
    render(<DelegationChain chain={CHAIN} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Builder/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "leaf" }), 1)
    // Task appears in the node row and again in the live detail line.
    expect(screen.getAllByText(/Write the changelog/).length).toBeGreaterThanOrEqual(2)
  })

  it("shows an empty state for an empty chain", () => {
    render(<DelegationChain chain={[]} />)
    expect(screen.getByText(/No delegation yet/)).toBeTruthy()
  })

  it("supports the quiet variant without a card surface", () => {
    expect(delegationChainVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(delegationChainVariants({ variant: "default" })).toContain("border-border/35")
  })

  it("example tracks the selected node", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scribe/ }))
    expect(screen.getByText(/SELECTED \/ SCRIBE/)).toBeTruthy()
  })

  it("runs the connector through the agent-mark centers", () => {
    const { container } = render(<DelegationChain chain={CHAIN} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(CHAIN.length - 1)
    const mark = container.querySelector('[data-slot="agent-mark"]')
    const button = screen.getByRole("button", { name: /Orchestrator/ })
    // Class math only (jsdom has no layout): mark size-5 (20px) inside px-2.5 (10px) centers at 20px;
    // items-center on the min-h-11 row with a 32px two-line text block + py-2 puts the center at 24px.
    const markSize = Number(mark?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const insetX = Number(button.className.match(/px-(\d+(?:\.\d+)?)/)?.[1]) * 4
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      insetX + markSize / 2,
    )
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(24)
    // Rows stack with no gap, so h-full ends on the next mark center.
    expect(rails[0]?.className).toContain("h-full")
  })

  it("tweens selection: connector tone, row press state and detail pop", () => {
    const { container } = render(<DelegationChain chain={CHAIN} />)
    expect(container.querySelector("ol.s02-list-in")).toBeTruthy()
    expect(container.querySelector(".bg-brand\\/50")).toBeTruthy()

    const leaf = screen.getByRole("button", { name: /Builder/ })
    expect(leaf.className).toContain("active:scale-[0.99]")
    expect(leaf.className).toContain("motion-reduce:transition-none")

    fireEvent.click(leaf)
    expect(leaf.getAttribute("aria-pressed")).toBe("true")
    const detail = container.querySelector('[aria-live="polite"] .s02-item-in, [aria-live="polite"] [class*="s02-item-in"]')
    expect(detail).toBeTruthy()
    const pillWrap = leaf.querySelector("[class*='s02-item-in']")
    expect(pillWrap).toBeTruthy()
  })
})
