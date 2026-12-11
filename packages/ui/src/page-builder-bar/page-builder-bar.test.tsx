import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PageBuilderBar } from "./page-builder-bar"
import Example from "./examples/page-builder-bar"

describe("PageBuilderBar", () => {
  it("renders the example with title, save status and toolbar semantics", () => {
    render(<Example />)
    expect(screen.getByRole("toolbar", { name: "Page builder" })).toBeTruthy()
    expect(screen.getByText("Spring launch landing page")).toBeTruthy()
    expect(screen.getByText(/Saved · 12:04/)).toBeTruthy()
    expect(screen.getByText(/DEVICE DESKTOP · ZOOM 100%/)).toBeTruthy()
  })

  it("reports device selection and updates the example readout", () => {
    const onDeviceChange = vi.fn()
    render(<PageBuilderBar title="Landing" onDeviceChange={onDeviceChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Tablet" }))
    expect(onDeviceChange).toHaveBeenCalledWith("tablet")
  })

  it("updates the example readout when the mobile device is selected", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Mobile" }))
    expect(screen.getByText(/DEVICE MOBILE/)).toBeTruthy()
  })

  it("disables undo/redo from history props until they are available", () => {
    const onUndo = vi.fn()
    const { rerender } = render(<PageBuilderBar canUndo={false} canRedo={false} onUndo={onUndo} />)
    const undo = screen.getByRole("button", { name: "Undo" }) as HTMLButtonElement
    const redo = screen.getByRole("button", { name: "Redo" }) as HTMLButtonElement
    expect(undo.disabled).toBe(true)
    expect(redo.disabled).toBe(true)

    rerender(<PageBuilderBar canUndo canRedo={false} onUndo={onUndo} />)
    expect((screen.getByRole("button", { name: "Undo" }) as HTMLButtonElement).disabled).toBe(false)
    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
  })

  it("toggles preview through the switch callback", () => {
    const onPreviewChange = vi.fn()
    render(<PageBuilderBar onPreviewChange={onPreviewChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Preview" }))
    expect(onPreviewChange).toHaveBeenCalledWith(true)
  })

  it("cycles publishing to published in its uncontrolled fallback", () => {
    vi.useFakeTimers()
    try {
      const onPublishStateChange = vi.fn()
      render(
        <PageBuilderBar publishDelayMs={100} onPublishStateChange={onPublishStateChange} />,
      )
      fireEvent.click(screen.getByRole("button", { name: /publish/i }))
      expect(screen.getByText(/Publishing/)).toBeTruthy()
      expect(
        (screen.getByRole("button", { name: /publishing/i }) as HTMLButtonElement).disabled,
      ).toBe(true)
      expect(onPublishStateChange).toHaveBeenCalledWith("publishing")

      act(() => {
        vi.advanceTimersByTime(100)
      })
      expect(screen.getByRole("button", { name: /published/i })).toBeTruthy()
      expect(screen.getByText("Live")).toBeTruthy()
      expect(onPublishStateChange).toHaveBeenCalledWith("published")
    } finally {
      vi.useRealTimers()
    }
  })

  it("flips the example readout when preview is switched on", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "Preview" }))

    expect(screen.getByText(/PREVIEW ON/)).toBeTruthy()
    expect(screen.getByText(/PREVIEW · DESKTOP/)).toBeTruthy()
  })

  it("shows the zoom control at the default 100%", () => {
    render(<PageBuilderBar />)
    expect(screen.getByLabelText("Zoom")).toBeTruthy()
    expect(screen.getByText("100%")).toBeTruthy()
  })
})
