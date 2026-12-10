import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RewindBranches } from "./rewind-branches"
import Example from "./examples/rewind-branches"

const CHECKPOINTS = [
  { id: "cp1", label: "Plan approved", time: "00:01:12" },
  { id: "cp2", label: "Patch applied", time: "00:04:48", active: true },
  { id: "cp3", label: "Tests green", time: "00:07:20" },
]

describe("RewindBranches", () => {
  it("starts at the flagged checkpoint and forks a new attempt", () => {
    const { container } = render(<RewindBranches checkpoints={CHECKPOINTS} newAttempt={["Retry", "Verify"]} />)
    const root = container.querySelector('[data-slot="rewind-branches"]')
    expect(root?.getAttribute("data-active-id")).toBe("cp2")
    expect(root?.getAttribute("data-forked")).toBe("true")
    expect(screen.getByText("Retry")).toBeTruthy()
  })

  it("selects a checkpoint by click and by keyboard", () => {
    const { container } = render(<RewindBranches checkpoints={CHECKPOINTS} />)
    const root = container.querySelector('[data-slot="rewind-branches"]')
    const first = screen.getByRole("button", { name: "Rewind to checkpoint Plan approved" })

    fireEvent.click(first)
    expect(root?.getAttribute("data-active-id")).toBe("cp1")
    expect(first.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("REWOUND TO /")).toBeTruthy()

    const last = screen.getByRole("button", { name: "Rewind to checkpoint Tests green" })
    fireEvent.keyDown(last, { key: "Enter" })
    expect(root?.getAttribute("data-active-id")).toBe("cp3")
    expect(root?.getAttribute("data-forked")).toBeNull()
  })

  it("stages the fork lane and keeps focus/press affordances on nodes", () => {
    const { container } = render(<RewindBranches checkpoints={CHECKPOINTS} newAttempt={["Retry", "Verify"]} />)
    const attempt = screen.getByText("Retry").closest("g")
    expect(attempt?.className.baseVal).toContain("s02-reveal")
    expect(attempt?.className.baseVal).toContain("motion-reduce:animate-none")

    const node = container.querySelector('g[role="button"]')
    expect(node?.getAttribute("class")).toContain("focus-visible:")
    expect(node?.getAttribute("class")).toContain("active:opacity-70")
    expect(node?.getAttribute("class")).toContain("motion-reduce:transition-none")

    // The fork path is drawn in via motion.path (pathLength), never a jump cut.
    const fork = container.querySelector('svg path')
    expect(fork).toBeTruthy()
  })

  it("renders the final graph under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<RewindBranches checkpoints={CHECKPOINTS} />)
    expect(container.querySelectorAll('g[role="button"]')).toHaveLength(3)
    expect(screen.getAllByText("Patch applied").length).toBeGreaterThanOrEqual(1)
  })

  it("example selection updates its live readout", () => {
    render(<Example />)
    expect(screen.getByText("SELECTED / cp2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Rewind to checkpoint Deploy requested" }))
    expect(screen.getByText("SELECTED / cp4")).toBeTruthy()
  })
})
