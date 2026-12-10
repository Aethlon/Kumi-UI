import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LoadingFrame } from "./loading-frame"
import Example from "./examples/loading-frame"

describe("LoadingFrame", () => {
  it("renders its signal label, heading and copy", () => {
    const { container } = render(<LoadingFrame>Indexing your files.</LoadingFrame>)
    expect(container.querySelector('[data-slot="loading-frame-signal"]')).toBeTruthy()
    expect(screen.getByText("Loading")).toBeTruthy()
    expect(screen.getByText("Working on it")).toBeTruthy()
    expect(screen.getByText("Indexing your files.")).toBeTruthy()
  })

  it("fires onAction from the built-in action button", () => {
    const onAction = vi.fn()
    render(
      <LoadingFrame onAction={onAction} actionLabel="Cancel">
        Indexing your files.
      </LoadingFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("switches frame variant and counts actions in the example", () => {
    render(<Example />)
    expect(screen.getByText("Frame default / Cancels 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "quiet" }))
    expect(screen.getByText("Frame quiet / Cancels 00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(screen.getByText("Frame quiet / Cancels 01")).toBeTruthy()
  })

  it("renders the quiet variant without card chrome", () => {
    const { container } = render(<LoadingFrame variant="quiet">Quiet body</LoadingFrame>)
    const frame = container.querySelector('[data-slot="loading-frame"]') as HTMLElement
    expect(frame.className).toContain("border-border/35")
    expect(frame.className).toContain("bg-transparent")
  })
})
