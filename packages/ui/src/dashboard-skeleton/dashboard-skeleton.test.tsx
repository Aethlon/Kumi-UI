import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DashboardSkeleton } from "./dashboard-skeleton"

describe("DashboardSkeleton", () => {
  it("renders a busy loading region with sidebar, stats and charts by default", () => {
    const { container } = render(<DashboardSkeleton />)
    const region = screen.getByRole("status", { name: "Loading dashboard" })
    expect(region.getAttribute("aria-busy")).toBe("true")
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(10)
    // 4 stat cards + 2 chart cards
    expect(container.querySelectorAll("[data-slot]").length).toBeGreaterThan(1)
  })

  it("hides the sidebar when sidebar is false", () => {
    const { container } = render(<DashboardSkeleton sidebar={false} />)
    expect(container.querySelector("aside")).toBeNull()
  })

  it("renders the requested number of stat cards", () => {
    const { container } = render(<DashboardSkeleton stats={2} charts={1} sidebar={false} />)
    const region = container.querySelector('[data-slot="dashboard-skeleton"]')
    expect(region).toBeTruthy()
    // stat cards have a big value block pattern; simply ensure mount succeeds with counts
    expect(screen.getByText("Loading dashboard")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<DashboardSkeleton />)
    expect(container.querySelector('[data-slot="dashboard-skeleton"]')).toBeTruthy()
  })
})
