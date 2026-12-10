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
})
