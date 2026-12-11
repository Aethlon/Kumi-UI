import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BottomBar, BottomBarItem } from "./bottom-bar"

describe("BottomBar", () => {
  it("renders a labelled nav landmark pinned to the bottom by default", () => {
    const { container } = render(
      <BottomBar>
        <BottomBarItem href="#home" active>
          Home
        </BottomBarItem>
      </BottomBar>,
    )
    const bar = container.querySelector('[data-slot="bottom-bar"]')
    expect(bar?.tagName).toBe("NAV")
    expect(bar?.className).toContain("fixed")
    expect(bar?.className).toContain("bottom-0")
    expect(bar?.className).toContain("border-t")
    expect(bar?.className).toContain("border-border/35")
    expect(bar?.className).not.toContain("backdrop-blur")
    expect(screen.getByRole("navigation", { name: "Bottom" })).toBeTruthy()
  })

  it("renders start/end slots and forwards item clicks", () => {
    const onGo = vi.fn()
    render(
      <BottomBar
        position="static"
        aria-label="Mobile"
        start={<button type="button">Back</button>}
        end={
          <BottomBarItem href="#next" onClick={onGo}>
            Next
          </BottomBarItem>
        }
      />,
    )
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeTruthy()
    expect(screen.getByText("Back")).toBeTruthy()
    fireEvent.click(screen.getByRole("link", { name: "Next" }))
    expect(onGo).toHaveBeenCalledTimes(1)
  })

  it("marks the active item with aria-current and keeps safe-area padding", () => {
    const { container } = render(
      <BottomBar>
        <BottomBarItem href="#alerts" active>
          Alerts
        </BottomBarItem>
        <BottomBarItem href="#home">Home</BottomBarItem>
      </BottomBar>,
    )
    expect(screen.getByRole("link", { name: "Alerts" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull()
    const safeArea = container.querySelector('[class*="safe-area-inset-bottom"]')
    expect(safeArea).toBeTruthy()
  })

  it("marks the active item with a surface indicator, press and focus states", () => {
    render(
      <BottomBar position="static">
        <BottomBarItem href="#alerts" active>
          Alerts
        </BottomBarItem>
        <BottomBarItem href="#home">Home</BottomBarItem>
      </BottomBar>,
    )
    const activeItem = screen.getByRole("link", { name: "Alerts" })
    const idleItem = screen.getByRole("link", { name: "Home" })
    expect(activeItem.className).toContain("bg-muted")
    expect(activeItem.className).toContain("min-h-11")
    expect(activeItem.className).toContain("active:scale-[0.98]")
    expect(activeItem.className).toContain("focus-visible:ring-3")
    expect(activeItem.className).toContain("duration-200")
    expect(idleItem.className).toContain("hover:bg-accent/60")
    expect(idleItem.className).not.toContain("bg-muted")
  })
})
