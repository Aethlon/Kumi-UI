import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DevConsole } from "./dev-console"
import { devConsoleVariants } from "./dev-console.variants"
import Example from "./examples/dev-console"

describe("DevConsole", () => {
  it("runs a command through onCommand and echoes it", () => {
    const onCommand = vi.fn((cmd: string) => (cmd === "status" ? "all good" : undefined))
    render(<DevConsole onCommand={onCommand} />)
    const input = screen.getByLabelText("Console command")
    fireEvent.change(input, { target: { value: "status" } })
    fireEvent.click(screen.getByRole("button", { name: "Run" }))
    expect(onCommand).toHaveBeenCalledWith("status")
    expect(screen.getByText("> status")).toBeTruthy()
    expect(screen.getByText("all good")).toBeTruthy()
  })

  it("builtin clear empties output and calls onClear", () => {
    const onClear = vi.fn()
    render(<DevConsole onClear={onClear} />)
    expect(screen.getByText(/vite connected/)).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Console command"), { target: { value: "clear" } })
    fireEvent.click(screen.getByRole("button", { name: "Run" }))
    expect(onClear).toHaveBeenCalled()
    expect(screen.queryByText(/vite connected/)).toBeNull()
  })

  it("example renders and variant map is wired", () => {
    render(<Example />)
    expect(screen.getByText("session started on :5173")).toBeTruthy()
    expect(devConsoleVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})
