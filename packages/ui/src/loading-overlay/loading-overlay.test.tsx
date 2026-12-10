import { cleanup, render, screen, waitFor } from "@testing-library/react"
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
    expect(status.getAttribute("aria-live")).toBe("polite")
    expect(status.getAttribute("aria-atomic")).toBe("true")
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

  it("runs the exit tween before unmounting", async () => {
    const { container, rerender } = render(<LoadingOverlay label="Loading runs" />)
    rerender(<LoadingOverlay label="Loading runs" open={false} />)

    const exiting = container.querySelector('[data-slot="loading-overlay"]')
    expect(exiting?.getAttribute("data-state")).toBe("closed")
    expect(exiting?.className).toContain("data-[state=closed]:s02-overlay-out")

    await waitFor(() => {
      expect(container.querySelector('[data-slot="loading-overlay"]')).toBeNull()
    })
  })

  it("uses eased s02 motion that collapses under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<LoadingOverlay />)
    const root = container.querySelector('[data-slot="loading-overlay"]')

    expect(root?.className).toContain("data-[state=open]:s02-overlay-in")
    expect(root?.className).not.toContain("animate-bounce")
    expect(root?.className).not.toContain("ease-spring")
  })
})
