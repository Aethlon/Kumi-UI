import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TerminalHeader } from "./terminal-header"
import { terminalHeaderVariants } from "./terminal-header.variants"
import Example from "./examples/terminal-header"

describe("TerminalHeader", () => {
  it("renders title, status pill and branch", () => {
    render(<TerminalHeader title="kumi — zsh" subtitle="~/grid" branch="main" status="running" />)
    expect(screen.getByText("kumi — zsh")).toBeTruthy()
    expect(screen.getByText("~/grid")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
    const pill = screen.getByText("Running")
    expect(pill).toBeTruthy()
    expect(pill.className).toContain("font-dotmatrix")
  })

  it("calls onClose from the close button", () => {
    const onClose = vi.fn()
    render(<TerminalHeader title="dev" status="idle" onClose={onClose} />)
    fireEvent.click(screen.getByRole("button", { name: "Close terminal" }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(terminalHeaderVariants({ variant: "default" })).toContain("border-border/35")
    expect(terminalHeaderVariants({ variant: "flush" })).toContain("border-b")
    expect(terminalHeaderVariants({ size: "sm" })).toContain("min-h-9")
  })
})

describe("TerminalHeaderExample", () => {
  it("switches status and closes", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "error" }))
    expect(screen.getAllByText(/Status: error/).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Close terminal" }))
    expect(screen.getByText("Terminal closed.")).toBeTruthy()
  })
})
