import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FrameFooter } from "./frame-footer"
import { frameFooterVariants } from "./frame-footer.variants"
import Example from "./examples/frame-footer"

describe("FrameFooter", () => {
  it("renders content, meta and actions in a footer element", () => {
    const { container } = render(
      <FrameFooter meta="3 runs · saved" actions={<button type="button">Open</button>}>
        <span>Summary line</span>
      </FrameFooter>,
    )

    const root = container.querySelector('[data-slot="frame-footer"]')
    expect(root?.tagName).toBe("FOOTER")
    expect(screen.getByText("Summary line")).toBeTruthy()
    expect(screen.getByText("3 runs · saved")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Open" })).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-actions"]')).toBeTruthy()
  })

  it("omits meta and actions slots when empty", () => {
    const { container } = render(<FrameFooter>plain strip</FrameFooter>)

    expect(screen.getByText("plain strip")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-meta"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer-actions"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(frameFooterVariants({})).toContain("border-border/35")
    expect(frameFooterVariants({ variant: "quiet" })).toContain("border-t-0")
    expect(frameFooterVariants({ size: "lg" })).toContain("sm:px-5")
  })
})

describe("FrameFooterExample", () => {
  it("updates the meta count when the action is activated", () => {
    render(<Example />)

    expect(screen.getByText("2 items · saved")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Add item" }))

    expect(screen.getByText("3 items · saved")).toBeTruthy()
    expect(screen.getByText(/Count 3/)).toBeTruthy()
  })
})
