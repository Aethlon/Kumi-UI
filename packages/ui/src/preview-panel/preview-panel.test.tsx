import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PreviewPanel } from "./preview-panel"
import { previewPanelVariants } from "./preview-panel.variants"
import Example from "./examples/preview-panel"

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
})
