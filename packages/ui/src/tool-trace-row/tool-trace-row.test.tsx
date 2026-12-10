import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ToolTraceRow } from "./tool-trace-row"
import { ToolTraceRowExample } from "./examples/tool-trace-row"

describe("ToolTraceRow", () => {
  it("renders name, formatted duration, and status word", () => {
    const { container } = render(<ToolTraceRow name="fetch_telemetry" status="complete" durationMs={1240} tokens={860} />)
    expect(screen.getByText("fetch_telemetry")).toBeTruthy()
    expect(screen.getByText("1.2s")).toBeTruthy()
    expect(screen.getByText("complete")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-trace-row"]')).toBeTruthy()
  })

  it("fires onSelect with the tool name when interactive", () => {
    const onSelect = vi.fn()
    render(<ToolTraceRow name="vector_search" status="running" durationMs={812} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /vector_search/ }))
    expect(onSelect).toHaveBeenCalledWith("vector_search")
  })

  it("marks the selected row in the interactive example", () => {
    render(<ToolTraceRowExample />)
    fireEvent.click(screen.getByRole("button", { name: /vector_search/ }))
    expect(screen.getByRole("button", { name: /vector_search/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("breathes the running dot and tweens the selected highlight", () => {
    const { container } = render(
      <ToolTraceRow name="fetch_telemetry" status="running" selected onSelect={() => {}} />,
    )
    const dot = container.querySelector('[data-status-dot="running"]')
    expect(dot?.className).toContain("s02-breathe")
    expect(dot?.className).toContain("motion-reduce:animate-none")

    const button = screen.getByRole("button", { name: /fetch_telemetry/ })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:bg-accent/80")
    expect(button.className).toContain("bg-accent/40")
    expect(button.className).toContain("focus-visible:ring-3")
  })
})
