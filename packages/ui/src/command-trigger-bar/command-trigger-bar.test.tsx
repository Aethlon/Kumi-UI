import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommandTriggerBar } from "./command-trigger-bar"
import { commandTriggerBarVariants } from "./command-trigger-bar.variants"
import Example from "./examples/command-trigger-bar"

describe("CommandTriggerBar", () => {
  it("renders a command palette trigger with a ⌘K hint", () => {
    render(<CommandTriggerBar />)
    const trigger = screen.getByRole("button", { name: "Open command palette" })
    expect(trigger).toBeTruthy()
    expect(screen.getByText("Search or run a command")).toBeTruthy()
    expect(screen.getByText("K")).toBeTruthy()
  })

  it("calls onOpen and onClick when activated", () => {
    const onOpen = vi.fn()
    const onClick = vi.fn()
    render(<CommandTriggerBar onOpen={onOpen} onClick={onClick} />)
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("supports a custom placeholder, badge and quiet variant", () => {
    render(<CommandTriggerBar placeholder="Type a command" badge="12" variant="quiet" size="sm" />)
    expect(screen.getByText("Type a command")).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
    expect(commandTriggerBarVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(commandTriggerBarVariants({ variant: "panel" })).toContain("rounded-2xl")
  })

  it("example readout counts opens", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    fireEvent.click(screen.getByRole("button", { name: "Open command palette" }))
    expect(screen.getByText("OPENED / 2×")).toBeTruthy()
  })
})
