import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolMessage } from "./tool-message"
import { toolMessageVariants } from "./tool-message.variants"
import Example from "./examples/tool-message"

describe("ToolMessage", () => {
  it("renders tool name, status badge and output", () => {
    const { container } = render(
      <ToolMessage toolName="search_docs" status="done" time="08:41">
        12 hits in 84ms
      </ToolMessage>,
    )
    expect(container.querySelector('[data-slot="tool-message"]')?.getAttribute("data-status")).toBe("done")
    expect(screen.getByText("search_docs")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("12 hits in 84ms")).toBeTruthy()
  })

  it("collapses output from the header button", () => {
    render(
      <ToolMessage toolName="search_docs" status="running">
        still running output
      </ToolMessage>,
    )
    const toggle = screen.getByRole("button")
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText("still running output")).toBeNull()
  })

  it("exposes variants", () => {
    expect(toolMessageVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(toolMessageVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("ToolMessageExample", () => {
  it("updates the status badge", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "error" }))
    expect(screen.getByText("Error")).toBeTruthy()
  })
})
