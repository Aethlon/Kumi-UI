import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AdminBar, AdminBarItem } from "./admin-bar"

describe("AdminBar", () => {
  it("renders an inverted tonal admin region by default", () => {
    const { container } = render(
      <AdminBar
        start={
          <AdminBarItem href="#console" active>
            Console
          </AdminBarItem>
        }
        end={<AdminBarItem href="#exit">Exit admin</AdminBarItem>}
      />,
    )
    const bar = container.querySelector('[data-slot="admin-bar"]')
    expect(bar?.className).toContain("bg-foreground")
    expect(bar?.className).toContain("text-background")
    expect(bar?.className).not.toContain("backdrop-blur")
    expect(screen.getByRole("region", { name: "Admin" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Console" }).getAttribute("aria-current")).toBe(
      "page",
    )
  })

  it("supports the brand and muted tones", () => {
    const { container, rerender } = render(<AdminBar variant="brand">Live</AdminBar>)
    expect(container.querySelector('[data-slot="admin-bar"]')?.className).toContain("bg-brand")
    rerender(<AdminBar variant="muted">Quiet</AdminBar>)
    const bar = container.querySelector('[data-slot="admin-bar"]')
    expect(bar?.className).toContain("bg-muted")
    expect(bar?.className).toContain("border-border/35")
  })

  it("forwards clicks from trailing actions", () => {
    const onGo = vi.fn()
    render(
      <AdminBar
        start={<span>Admin console</span>}
        end={
          <AdminBarItem href="#review" onClick={onGo}>
            Review changes
          </AdminBarItem>
        }
      />,
    )
    fireEvent.click(screen.getByRole("link", { name: "Review changes" }))
    expect(onGo).toHaveBeenCalledTimes(1)
  })
})
