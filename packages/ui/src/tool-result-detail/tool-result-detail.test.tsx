import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ToolResultDetail } from "./tool-result-detail"
import { ToolResultDetailExample } from "./examples/tool-result-detail"

describe("ToolResultDetail", () => {
  it("renders the result with its status badge", () => {
    const { container } = render(<ToolResultDetail output="uptime: 99.2%" duration="0.4s" />)
    expect(screen.getByText("uptime: 99.2%")).toBeTruthy()
    expect(screen.getByText("complete")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-result-detail"]')).toBeTruthy()
  })

  it("copies the output and confirms with Copied", () => {
    const onCopy = vi.fn()
    const { container } = render(<ToolResultDetail output="payload" onCopy={onCopy} />)
    expect(container.querySelector('[data-motion="roll"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Copy result/ }))
    expect(onCopy).toHaveBeenCalledWith("payload")
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy()
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("switches to the error result in the interactive example", () => {
    render(<ToolResultDetailExample />)
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getByText(/relay_unreachable/)).toBeTruthy()
  })
})
