import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FrameLayout } from "./frame-layout"
import { frameLayoutVariants } from "./frame-layout.variants"
import Example from "./examples/frame-layout"

describe("FrameLayout", () => {
  it("renders a section with header strip, body slot and footer strip", () => {
    const { container } = render(
      <FrameLayout
        title="Observatory"
        meta="#OBS-01"
        footer={<span>frame foot</span>}
        footerMeta="synced"
        actions={<button type="button">Refresh</button>}
      >
        <p>frame body copy</p>
      </FrameLayout>,
    )

    const root = container.querySelector('[data-slot="frame-layout"]')
    expect(root?.tagName).toBe("SECTION")
    expect(screen.getByText("Observatory")).toBeTruthy()
    expect(screen.getByText("#OBS-01")).toBeTruthy()
    expect(screen.getByText("frame body copy")).toBeTruthy()
    expect(screen.getByText("frame foot")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-layout-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeTruthy()
  })

  it("omits strips when no header or footer props are given", () => {
    const { container } = render(<FrameLayout>bare frame</FrameLayout>)

    expect(screen.getByText("bare frame")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(frameLayoutVariants({})).toContain("rounded-2xl")
    expect(frameLayoutVariants({})).toContain("border-border/35")
    expect(frameLayoutVariants({ variant: "quiet" })).toContain("border-border/25")
  })
})

describe("FrameLayoutExample", () => {
  it("composes panels inside the frame and toggles the footer strip", () => {
    const { container } = render(<Example />)

    expect(container.querySelectorAll('[data-slot="frame-panel"]').length).toBe(2)
    expect(screen.getByText("Frame footer strip")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Footer" }))

    expect(screen.queryByText("Frame footer strip")).toBeNull()
    expect(screen.getByText(/footer hidden/)).toBeTruthy()
  })
})
