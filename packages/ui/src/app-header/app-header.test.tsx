import type * as React from "react"

import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import AppHeaderExample from "./examples/app-header"
import { AppHeader, AppHeaderActions, AppHeaderBrand, AppHeaderNavLink, AppHeaderSearch } from "./app-header"
import { appHeaderNavLinkVariants, appHeaderVariants } from "./app-header.variants"

describe("AppHeader", () => {
  it("renders brand, nav, meta and actions slots", () => {
    render(
      <AppHeader
        title="Kumi Console"
        subtitle="Workspace"
        nav={<a href="#runs">Runs</a>}
        meta="ENV / PRODUCTION"
        actions={<button type="button">Notify</button>}
      />,
    )
    expect(screen.getByText("Kumi Console")).toBeTruthy()
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Runs" })).toBeTruthy()
    expect(screen.getByText("ENV / PRODUCTION")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Notify" })).toBeTruthy()
  })

  it("renders a <header> landmark with data-slot and bordered hairline by default", () => {
    const { container } = render(<AppHeader title="App" />)
    const header = container.querySelector('[data-slot="app-header"]')
    expect(header?.tagName).toBe("HEADER")
    expect(header?.className).toContain("border-b")
    expect(header?.className).toContain("border-border/35")
    expect(header?.className).toContain("bg-background")
    expect(header?.className).toContain("sticky")
    expect(header?.className).not.toContain("backdrop-blur")
  })

  it("drops sticky positioning when sticky={false}", () => {
    const { container } = render(<AppHeader title="App" sticky={false} />)
    expect(container.querySelector('[data-slot="app-header"]')?.className).not.toContain("sticky")
  })

  it("labels the nav landmark and forwards action clicks", () => {
    const onGo = vi.fn()
    render(
      <AppHeader
        brand={<AppHeaderBrand>Brand mark</AppHeaderBrand>}
        navLabel="Workspace"
        nav={<a href="#a">A</a>}
        actions={
          <AppHeaderActions>
            <button type="button" onClick={onGo}>
              Go
            </button>
          </AppHeaderActions>
        }
      />,
    )
    expect(screen.getByRole("navigation", { name: "Workspace" })).toBeTruthy()
    expect(screen.getByText("Brand mark")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Go" }))
    expect(onGo).toHaveBeenCalledTimes(1)
  })

  it("renders the search slot and wires AppHeaderSearch input changes", () => {
    const onChange = vi.fn()
    render(
      <AppHeader
        title="App"
        search={<AppHeaderSearch aria-label="Search runs" placeholder="Search runs…" onChange={onChange} />}
        actions={<button type="button">Notify</button>}
      />,
    )
    const input = screen.getByRole("searchbox", { name: "Search runs" })
    expect(input.getAttribute("type")).toBe("search")
    fireEvent.change(input, { target: { value: "run-1" } })
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it("marks the active nav link with aria-current and forwards clicks", () => {
    const onRuns = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <AppHeader
        title="App"
        nav={
          <>
            <AppHeaderNavLink href="#overview">Overview</AppHeaderNavLink>
            <AppHeaderNavLink href="#runs" active onClick={onRuns}>
              Runs
            </AppHeaderNavLink>
          </>
        }
      />,
    )
    const runs = screen.getByRole("link", { name: "Runs" })
    const overview = screen.getByRole("link", { name: "Overview" })
    expect(runs.getAttribute("aria-current")).toBe("page")
    expect(runs.getAttribute("data-active")).toBe("true")
    expect(overview.getAttribute("aria-current")).toBeNull()
    fireEvent.click(runs)
    expect(onRuns).toHaveBeenCalledTimes(1)
  })

  it("uses children as center content when no nav slot is given", () => {
    render(<AppHeader title="App">Center content</AppHeader>)
    expect(screen.getByText("Center content")).toBeTruthy()
  })

  it("appHeaderVariants covers bordered, muted and non-sticky states", () => {
    expect(appHeaderVariants({ variant: "bordered" })).toContain("border-border/35")
    expect(appHeaderVariants({ variant: "muted" })).toContain("bg-muted/40")
    expect(appHeaderVariants({ sticky: true })).toContain("sticky")
    expect(appHeaderVariants({ sticky: false })).not.toContain("sticky")
  })

  it("appHeaderNavLinkVariants styles the active pill and focus ring", () => {
    expect(appHeaderNavLinkVariants({ active: true })).toContain("bg-muted")
    expect(appHeaderNavLinkVariants({ active: true })).toContain("text-foreground")
    expect(appHeaderNavLinkVariants({ active: false })).toContain("text-muted-foreground")
    expect(appHeaderNavLinkVariants({ active: false })).toContain("focus-visible:ring-3")
  })

  it("example composes nav active state, search, badge count and avatar interactively", () => {
    render(<AppHeaderExample />)
    const runs = screen.getByRole("link", { name: "Runs" })
    fireEvent.click(runs)
    expect(runs.getAttribute("aria-current")).toBe("page")
    const input = screen.getByRole("searchbox", { name: "Search runs" })
    fireEvent.change(input, { target: { value: "alpha" } })
    expect(screen.getByText(/QUERY \/ ALPHA/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Notify/ }))
    expect(screen.getByText(/UNREAD \/ 3/)).toBeTruthy()
  })
})
