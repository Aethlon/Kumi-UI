import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolCallDetail } from "./tool-call-detail"
import { ToolCallDetailExample } from "./examples/tool-call-detail"

describe("ToolCallDetail", () => {
  it("composes the ToolCall row with meta chips and argument rows", () => {
    const { container } = render(
      <ToolCallDetail
        name="fetch_telemetry"
        toolCallId="call_9F2"
        tokens={1240}
        argsEntries={{ relay: "RELAY-0420" }}
        args="relay: RELAY-0420"
        result="uptime: 99.2%"
      />,
    )
    expect(screen.getByText("fetch_telemetry")).toBeTruthy()
    expect(screen.getByText("call_9F2")).toBeTruthy()
    expect(screen.getByText("RELAY-0420")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-call-detail"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-call"]')).toBeTruthy()
  })

  it("copies the call summary and confirms", () => {
    render(<ToolCallDetail name="fetch_telemetry" result="ok" />)
    fireEvent.click(screen.getByRole("button", { name: /Copy call summary/ }))
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("switches status from the interactive example", () => {
    render(<ToolCallDetailExample />)
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getAllByText(/relay_unreachable/).length).toBeGreaterThan(0)
  })
})
