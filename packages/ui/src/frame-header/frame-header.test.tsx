import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FrameHeader } from "./frame-header"
import { frameHeaderVariants } from "./frame-header.variants"
import Example from "./examples/frame-header"

describe("FrameHeader", () => {
  it("renders title, description, meta and actions in a header element", () => {
    const { container } = render(
      <FrameHeader
        title="Run · nightly-eval"
        description="Instrument strip"
        meta="#A013F"
        actions={<button type="button">Refresh</button>}
      >
        <span>leading note</span>
      </FrameHeader>,
    )

    const root = container.querySelector('[data-slot="frame-header"]')
    expect(root?.tagName).toBe("HEADER")
    expect(screen.getByText("Run · nightly-eval")).toBeTruthy()
    expect(screen.getByText("Instrument strip")).toBeTruthy()
    expect(screen.getByText("#A013F")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Refresh" })).toBeTruthy()
    expect(screen.getByText("leading note")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-actions"]')).toBeTruthy()
  })

  it("omits empty slots when no title or actions are given", () => {
    const { container } = render(<FrameHeader>plain strip</FrameHeader>)

    expect(screen.getByText("plain strip")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-title"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-header-meta"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-header-actions"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(frameHeaderVariants({})).toContain("border-border/35")
    expect(frameHeaderVariants({ variant: "quiet" })).toContain("border-b-0")
    expect(frameHeaderVariants({ size: "sm" })).toContain("px-3")
  })
})

describe("FrameHeaderExample", () => {
  it("toggles the dotmatrix meta from the action button", () => {
    render(<Example />)

    expect(screen.getByText("#A013F · 08:42")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hide frame meta" }))

    expect(screen.queryByText("#A013F · 08:42")).toBeNull()
    expect(screen.getByText(/Meta hidden/)).toBeTruthy()
  })
})
