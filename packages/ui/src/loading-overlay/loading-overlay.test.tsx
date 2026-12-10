import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { LoadingOverlay } from "./loading-overlay"

afterEach(cleanup)

describe("LoadingOverlay", () => {
  it("announces the label as a busy status with a spinner", () => {
    const { container } = render(
      <LoadingOverlay label="Loading runs" description="Fetching the lane…" />
    )
    const status = screen.getByRole("status", { name: "Loading runs" })
    expect(status.getAttribute("aria-busy")).toBe("true")
    expect(screen.getByText("Fetching the lane…")).toBeTruthy()
    expect(container.querySelector('[data-slot="spinner"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="loading-overlay"]')).toBeTruthy()
  })

  it("defaults the label to Loading", () => {
    render(<LoadingOverlay />)
    expect(screen.getByText("Loading")).toBeTruthy()
  })

  it("applies the quiet transparent variant and small size", () => {
    const { container } = render(
      <LoadingOverlay variant="quiet" size="sm" label="Refreshing" />
    )
    const root = container.querySelector('[data-slot="loading-overlay"]')
    expect(root?.className).toContain("bg-transparent")
    expect(root?.className).toContain("gap-2")
  })

  it("renders nothing when closed", () => {
    const { container } = render(<LoadingOverlay open={false} />)
    expect(container.querySelector('[data-slot="loading-overlay"]')).toBeNull()
  })
})
