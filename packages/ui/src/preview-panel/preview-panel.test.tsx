import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PreviewPanel } from "./preview-panel"
import { previewPanelVariants } from "./preview-panel.variants"
import Example from "./examples/preview-panel"

function Harness() {
  return (
    <div>
      <PreviewPanel kind="file" title="relay-report.pdf" url="files.kumi.example/report.pdf" />
      <button type="button">Outside target</button>
    </div>
  )
}

describe("PreviewPanel", () => {
  it("shows link/file meta and fires open and download", () => {
    const onOpen = vi.fn()
    const onDownload = vi.fn()
    render(
      <PreviewPanel defaultOpen kind="link" title="Relay docs" url="kumi.example/docs" sizeLabel="12 KB" modifiedLabel="09:15" onOpen={onOpen} onDownload={onDownload} />,
    )
    expect(screen.getByText("kumi.example/docs")).toBeTruthy()
    expect(screen.getByText(/SIZE \/ 12 KB/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Open/ }))
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledTimes(1)
  })

  it("panel variant carries the hairline chrome", () => {
    expect(previewPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example renders its file trigger", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /relay-report\.pdf/ })).toBeTruthy()
  })

  it("closes on Escape", async () => {
    render(<PreviewPanel defaultOpen title="relay-report.pdf" url="files.kumi.example/report.pdf" />)
    expect(screen.getByText("files.kumi.example/report.pdf")).toBeTruthy()
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByText("files.kumi.example/report.pdf")).toBeNull()
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.focus(screen.getByRole("button", { name: /relay-report\.pdf/ }))
    await screen.findByText("files.kumi.example/report.pdf")

    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByText("files.kumi.example/report.pdf")).toBeNull()
    })
  })

  it("does not steal focus from its trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /relay-report\.pdf/ })
    trigger.focus()
    fireEvent.focus(trigger)
    await screen.findByText("files.kumi.example/report.pdf")
    expect(document.activeElement).toBe(trigger)
  })

  it("keeps staged menu motion, reduced-motion safe", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.focus(screen.getByRole("button", { name: /relay-report\.pdf/ }))

    const content = (await screen.findByText("files.kumi.example/report.pdf")).closest("[data-slot='hover-card-content']")
    expect(content?.className).toContain("[animation-name:s02-menu-in]")
    expect(content?.className).toContain("[animation-name:s02-menu-out]")
    expect(content?.className).toContain("motion-reduce:animate-none")
    expect(content?.className).toContain("origin-(--transform-origin)")
    expect(content?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(content?.className).toContain("overscroll-contain")
  })
})
