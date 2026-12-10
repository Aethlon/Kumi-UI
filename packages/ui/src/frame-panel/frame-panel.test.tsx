import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FramePanel } from "./frame-panel"
import { framePanelBodyVariants, framePanelVariants } from "./frame-panel.variants"
import Example from "./examples/frame-panel"

describe("FramePanel", () => {
  it("renders header/body/footer strips as a section", () => {
    const { container } = render(
      <FramePanel
        title="Runs today"
        meta="12 total"
        footer={<span>Live</span>}
        footerMeta="auto-refresh"
        actions={<button type="button">Record</button>}
      >
        <p>panel body</p>
      </FramePanel>,
    )

    const root = container.querySelector('[data-slot="frame-panel"]')
    expect(root?.tagName).toBe("SECTION")
    expect(screen.getByText("Runs today")).toBeTruthy()
    expect(screen.getByText("12 total")).toBeTruthy()
    expect(screen.getByText("panel body")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("auto-refresh")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-panel-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeTruthy()
  })

  it("omits strips when no header or footer props are given", () => {
    const { container } = render(<FramePanel>bare panel</FramePanel>)

    expect(screen.getByText("bare panel")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(framePanelVariants({})).toContain("rounded-lg")
    expect(framePanelVariants({})).toContain("border-border/35")
    expect(framePanelBodyVariants({ size: "sm" })).toContain("p-3")
  })
})

describe("FramePanelExample", () => {
  it("records runs and switches variant", () => {
    render(<Example />)

    expect(screen.queryByText("13 total")).toBeNull()
    expect(screen.getByText("12 total")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Record run" }))
    expect(screen.getByText("13 total")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "muted" }))
    expect(screen.getByText(/Variant muted/)).toBeTruthy()
  })
})
