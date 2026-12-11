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
    const dot = container.querySelector('[data-slot="tool-message-status-dot"]')
    expect(dot?.getAttribute("data-status")).toBe("done")
    expect(dot?.className).toContain("bg-rx-emerald")
  })

  it("shows a brand dot while running and a rose dot on error, always with the printed word", () => {
    const { container, rerender } = render(<ToolMessage status="running">out</ToolMessage>)
    expect(container.querySelector('[data-slot="tool-message-status-dot"]')?.className).toContain("bg-brand")
    expect(screen.getByText("Running")).toBeTruthy()
    rerender(<ToolMessage status="error">out</ToolMessage>)
    expect(container.querySelector('[data-slot="tool-message-status-dot"]')?.className).toContain("bg-rx-rose")
    expect(screen.getByText("Error")).toBeTruthy()
  })

  it("collapses output on a staged reveal from the header button", () => {
    const { container } = render(
      <ToolMessage toolName="search_docs" status="running">
        still running output
      </ToolMessage>,
    )
    const toggle = screen.getByRole("button")
    const reveal = () => container.querySelector('[data-slot="tool-message-output"]')
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.getAttribute("aria-controls")).toBe(reveal()?.id)
    expect(reveal()?.getAttribute("data-state")).toBe("open")
    expect(reveal()?.className).toContain("[grid-template-rows:1fr]")

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(reveal()?.getAttribute("data-state")).toBe("closed")
    expect(reveal()?.getAttribute("data-closed")).toBe("true")
    expect(reveal()?.className).toContain("[grid-template-rows:0fr]")
    expect(reveal()?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal()?.hasAttribute("inert")).toBe(true)
  })

  it("exposes variants", () => {
    expect(toolMessageVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(toolMessageVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("ToolMessageExample", () => {
  it("starts at running and hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Running")).toBeTruthy()
    fireEvent.pointerDown(container.querySelector("[data-example='tool-message']") as Element)
    expect(
      container.querySelector("[data-example='tool-message']")?.getAttribute("data-handover"),
    ).toBe("true")
  })
})
