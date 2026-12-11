import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  UnderlineTabs,
  UnderlineTabsContent,
  UnderlineTabsList,
  UnderlineTabsTrigger,
} from "./underline-tabs"
import Example from "./examples/underline-tabs"

function Fixture() {
  return (
    <UnderlineTabs defaultValue="overview">
      <UnderlineTabsList aria-label="Dashboard">
        <UnderlineTabsTrigger value="overview">Overview</UnderlineTabsTrigger>
        <UnderlineTabsTrigger value="runs">Runs</UnderlineTabsTrigger>
        <UnderlineTabsTrigger value="logs" disabled>
          Logs
        </UnderlineTabsTrigger>
      </UnderlineTabsList>
      <UnderlineTabsContent value="overview">Overview panel</UnderlineTabsContent>
      <UnderlineTabsContent value="runs">Runs panel</UnderlineTabsContent>
      <UnderlineTabsContent value="logs">Logs panel</UnderlineTabsContent>
    </UnderlineTabs>
  )
}

describe("UnderlineTabs", () => {
  it("renders the active panel and selected tab", () => {
    render(<Fixture />)
    expect(screen.getByText("Overview panel")).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe(
      "true",
    )
  })

  it("switches on click", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Runs" }))
    expect(screen.getByRole("tab", { name: "Runs" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("Runs panel")).toBeTruthy()
  })

  it("keeps the list inside its own scroll box with a hairline rule", () => {
    render(<Fixture />)
    const list = screen.getByRole("tablist")
    expect(list.className).toContain("overflow-x-auto")
    expect(list.className).toContain("border-border/35")
    expect(screen.getByRole("tab", { name: "Overview" }).tabIndex).toBe(0)
    expect(screen.getByRole("tab", { name: "Runs" }).tabIndex).toBe(-1)
  })

  it("moves selection with ArrowRight keyboard traversal", async () => {
    render(<Fixture />)
    const overview = screen.getByRole("tab", { name: "Overview" })
    overview.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(overview, { key: "ArrowRight" })
    })
    expect(screen.getByRole("tab", { name: "Runs" }).getAttribute("aria-selected")).toBe("true")
  })

  it("gives triggers coarse-pointer 44px targets and stages panel content in", () => {
    render(<Fixture />)
    const trigger = screen.getByRole("tab", { name: "Overview" })
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
    expect(trigger.className).toContain("touch-manipulation")
    expect(screen.getByText("Overview panel").className).toContain("s02-list-in")
  })

  it("living example autoplays with a data-autoplay hook", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
    expect(screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-selected")).toBe("true")
  })

  it("exposes data-slot hooks", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="underline-tabs"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="underline-tabs-list"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="underline-tabs-trigger"]').length).toBe(3)
  })
})
