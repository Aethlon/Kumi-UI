import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UtilityBar, UtilityBarItem } from "./utility-bar"
import Example from "./examples/utility-bar"

describe("UtilityBar", () => {
  it("renders a labelled meta region with dotmatrix items", () => {
    const { container } = render(
      <UtilityBar
        start={
          <>
            <UtilityBarItem>ENV / PRODUCTION</UtilityBarItem>
            <UtilityBarItem tone="brand">UPTIME / 99.98%</UtilityBarItem>
          </>
        }
        end={<a href="#status">Status</a>}
      />,
    )
    const bar = container.querySelector('[data-slot="utility-bar"]')
    expect(bar?.className).toContain("bg-muted/60")
    expect(bar?.className).toContain("border-b")
    expect(screen.getByRole("region", { name: "Utility" })).toBeTruthy()
    expect(screen.getByText("ENV / PRODUCTION").className).toContain("font-dotmatrix")
    expect(screen.getByText("UPTIME / 99.98%").className).toContain("text-brand")
    expect(screen.getByRole("link", { name: "Status" })).toBeTruthy()
  })

  it("drops the muted fill in the quiet variant", () => {
    const { container } = render(<UtilityBar variant="quiet">meta</UtilityBar>)
    const bar = container.querySelector('[data-slot="utility-bar"]')
    expect(bar?.className).not.toContain("bg-muted/60")
    expect(bar?.className).toContain("bg-transparent")
  })

  it("paints the warning tone on the indicator only, with its printed word", () => {
    render(<UtilityBar start={<UtilityBarItem tone="warning">UPTIME / DEGRADED</UtilityBarItem>} />)
    const item = screen.getByText("UPTIME / DEGRADED")
    expect(item.className).toContain("text-rx-amber")
  })

  it("living example autoplays, carries the hook, and reacts to the maintenance toggle", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Simulate maintenance/ }))
    const uptime = screen.getByText(/UPTIME \/ DEGRADED/)
    expect(uptime.className).toContain("text-rx-amber")
    expect(screen.getByRole("button", { name: /Clear maintenance/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("forwards clicks from trailing actions", () => {
    const onGo = vi.fn()
    render(
      <UtilityBar
        start={<UtilityBarItem>REGION / EU-CENTRAL</UtilityBarItem>}
        end={
          <button type="button" onClick={onGo}>
            Docs
          </button>
        }
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Docs" }))
    expect(onGo).toHaveBeenCalledTimes(1)
  })
})
