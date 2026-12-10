import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DashboardLayout } from "./dashboard-layout"
import { dashboardLayoutVariants, dashboardSidebarVariants } from "./dashboard-layout.variants"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("DashboardLayout", () => {
  it("renders sidebar, header, main and footer landmarks with slots", () => {
    render(
      <DashboardLayout
        sidebar={<p>Nav content</p>}
        header={<p>Top bar</p>}
        footer={<p>Shell footer</p>}
      >
        <p>Dashboard body</p>
      </DashboardLayout>,
    )
    expect(screen.getByRole("complementary", { name: "Sidebar" })).toBeTruthy()
    expect(screen.getByText("Top bar")).toBeTruthy()
    expect(screen.getByRole("main")).toBeTruthy()
    expect(screen.getByText("Dashboard body")).toBeTruthy()
    expect(screen.getByText("Shell footer")).toBeTruthy()
  })

  it("built-in toggle stages the sidebar exit, then hides and shows it", () => {
    vi.useFakeTimers()
    const { container } = render(
      <DashboardLayout showSidebarToggle sidebar={<p>Nav</p>}>
        Body
      </DashboardLayout>,
    )
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    const aside = container.querySelector('[data-slot="dashboard-layout-sidebar"]') as HTMLElement
    expect(aside.hasAttribute("data-closed")).toBe(true)
    expect(aside.getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByText(/SIDEBAR CLOSED/)).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(container.querySelector('[data-slot="dashboard-layout-sidebar"]')).toBeNull()
    fireEvent.click(toggle)
    expect(screen.getByRole("complementary", { name: "Sidebar" })).toBeTruthy()
  })

  it("controlled sidebarOpen calls onSidebarOpenChange without self-updating", () => {
    const onChange = vi.fn()
    render(
      <DashboardLayout showSidebarToggle sidebarOpen sidebar={<p>Nav</p>} onSidebarOpenChange={onChange}>
        Body
      </DashboardLayout>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }))
    expect(onChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("complementary")).toBeTruthy()
  })

  it("right side renders the sidebar after the content column with a left hairline", () => {
    render(
      <DashboardLayout side="right" sidebar={<p>Inspector</p>}>
        Body
      </DashboardLayout>,
    )
    const aside = document.querySelector('[data-slot="dashboard-layout-sidebar"]')!
    expect(aside.className).toContain("border-l")
    expect(aside.getAttribute("data-side")).toBe("right")
  })

  it("defaultSidebarOpen=false starts closed; variants map to tokens", () => {
    render(
      <DashboardLayout defaultSidebarOpen={false} sidebar={<p>Nav</p>}>
        Body
      </DashboardLayout>,
    )
    expect(screen.queryByRole("complementary")).toBeNull()
    expect(dashboardLayoutVariants({ surface: "muted" })).toContain("bg-muted/30")
    expect(dashboardSidebarVariants({ side: "left" })).toContain("bg-card")
    expect(dashboardSidebarVariants({ side: "right" })).toContain("border-l")
  })
})
