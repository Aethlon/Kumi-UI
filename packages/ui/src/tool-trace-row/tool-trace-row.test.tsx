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
})
