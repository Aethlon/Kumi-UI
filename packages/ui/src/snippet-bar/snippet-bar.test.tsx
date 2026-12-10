import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetBar } from "./snippet-bar"

describe("SnippetBar", () => {
  it("renders title, preview and language badge", () => {
    const { container } = render(<SnippetBar title="Ease token" code="export const easeSnappy = [0.25, 1, 0.5, 1]" language="ts" />)
    expect(container.querySelector('[data-slot="snippet-bar"]')).toBeTruthy()
    expect(screen.getByText("Ease token")).toBeTruthy()
    expect(screen.getByText("export const easeSnappy = [0.25, 1, 0.5, 1]")).toBeTruthy()
    expect(screen.getByText("ts")).toBeTruthy()
  })

  it("inserts the full code", () => {
    const onInsert = vi.fn()
    render(<SnippetBar title="Ease token" code={"line one\nline two"} onInsert={onInsert} />)
    fireEvent.click(screen.getByRole("button", { name: "Insert" }))
    expect(onInsert).toHaveBeenCalledWith("line one\nline two")
  })

  it("flips copy to Copied", async () => {
    const onCopy = vi.fn()
    render(<SnippetBar title="Ease token" code="x = 1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy snippet" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(onCopy).toHaveBeenCalledWith("x = 1")
  })

  it("dismisses itself and reports the dismissal", () => {
    const onDismiss = vi.fn()
    const { container } = render(<SnippetBar title="Ease token" code="x = 1" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Ease token" }))
    expect(onDismiss).toHaveBeenCalledOnce()
    expect(container.querySelector('[data-slot="snippet-bar"]')).toBeNull()
  })

  it("renders nothing when controlled-dismissed", () => {
    render(<SnippetBar title="Ease token" code="x = 1" dismissed />)
    expect(screen.queryByText("Ease token")).toBeNull()
  })
})
