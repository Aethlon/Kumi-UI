import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PageNav } from "./page-nav"
import { pageNavVariants } from "./page-nav.variants"
import Example from "./examples/page-nav"

const ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "runs", label: "Runs", badge: "12" },
  { id: "settings", label: "Settings", disabled: true },
]

describe("PageNav", () => {
  it("renders page links with the first enabled item current", () => {
    render(<PageNav items={ITEMS} />)
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Overview" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: /Runs/ })).toBeTruthy()
  })

  it("updates aria-current on click and reports navigation", () => {
    const onNavigate = vi.fn()
    render(<PageNav items={ITEMS} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole("link", { name: /Runs/ }))
    expect(screen.getByRole("link", { name: /Runs/ }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: "Overview" }).getAttribute("aria-current")).toBeNull()
    expect(onNavigate).toHaveBeenCalledTimes(1)
  })

  it("respects a controlled activeId and variant classes", () => {
    render(<PageNav items={ITEMS} activeId="runs" variant="panel" size="sm" />)
    expect(screen.getByRole("link", { name: /Runs/ }).getAttribute("aria-current")).toBe("page")
    expect(pageNavVariants({ variant: "panel" })).toContain("border-border/35")
    expect(pageNavVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: /Agents/ }))
    expect(screen.getByText("CURRENT / AGENTS")).toBeTruthy()
  })
})
