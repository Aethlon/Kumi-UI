import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolOutputView } from "./tool-output-view"
import { ToolOutputViewExample } from "./examples/tool-output-view"

describe("ToolOutputView", () => {
  it("renders output text with a character count", () => {
    const { container } = render(<ToolOutputView output="hello relay" />)
    expect(screen.getByText("hello relay")).toBeTruthy()
    expect(container.textContent).toContain("11 CHARS")
    expect(container.querySelector('[data-slot="tool-output-view"]')).toBeTruthy()
  })

  it("marks the error tone for styling and screen readers", () => {
    const { container } = render(<ToolOutputView output="boom" tone="error" />)
    expect(container.querySelector('[data-slot="tool-output-view"]')?.getAttribute("data-tone")).toBe("error")
    const pre = container.querySelector("pre")
    expect(pre?.className).toContain("ring-rx-rose/35")
    expect(pre?.className).toContain("motion-reduce:transition-none")
  })

  it("rolls the character count and swaps output with a motion-safe tween", () => {
    const { container, rerender } = render(<ToolOutputView output="hello" />)
    expect(container.querySelector('[data-motion="roll"]')?.textContent).toBe("5")
    const pre = container.querySelector("pre")
    expect(pre?.getAttribute("data-motion")).toBe("output-swap")
    expect(pre?.className).toContain("overscroll-contain")
    expect(pre?.className).toContain("motion-reduce:animate-none")

    rerender(<ToolOutputView output="hello relay" />)
    expect(container.querySelector('[data-motion="roll"]')?.textContent).toBe("11")
    expect(screen.getByText("hello relay")).toBeTruthy()
  })

  it("shows the empty label and renders the example", () => {
    render(<ToolOutputView output="" hideHeader />)
    expect(screen.getByText("No output recorded.")).toBeTruthy()
    render(<ToolOutputViewExample />)
    expect(screen.getByText(/RELAY-0420/)).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: "Error" })[0])
    expect(screen.getByText(/relay_unreachable/)).toBeTruthy()
  })
})
