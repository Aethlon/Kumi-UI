import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolOutputView } from "./tool-output-view"
import { ToolOutputViewExample } from "./examples/tool-output-view"

describe("ToolOutputView", () => {
  it("renders output text with a character count", () => {
    const { container } = render(<ToolOutputView output="hello relay" />)
    expect(screen.getByText("hello relay")).toBeTruthy()
    expect(screen.getByText("11 CHARS")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-output-view"]')).toBeTruthy()
  })

  it("marks the error tone for styling and screen readers", () => {
    const { container } = render(<ToolOutputView output="boom" tone="error" />)
    expect(container.querySelector('[data-slot="tool-output-view"]')?.getAttribute("data-tone")).toBe("error")
  })

  it("shows the empty label and renders the example", () => {
    render(<ToolOutputView output="" hideHeader />)
    expect(screen.getByText("No output recorded.")).toBeTruthy()
    render(<ToolOutputViewExample />)
    expect(screen.getByText(/relay_unreachable/)).toBeTruthy()
  })
})
