import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { PageHeader } from "./page-header"
import { pageHeaderVariants } from "./page-header.variants"
import Example from "./examples/page-header"

afterEach(cleanup)

describe("PageHeader", () => {
  it("renders title as h1 with eyebrow, description and meta", () => {
    render(
      <PageHeader
        eyebrow="Workspace"
        title="Runs"
        description="Every agent run in this workspace."
        meta="UPDATED 08:42"
      />,
    )
    expect(screen.getByRole("heading", { level: 1, name: "Runs" })).toBeTruthy()
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("Every agent run in this workspace.")).toBeTruthy()
    expect(screen.getByText("UPDATED 08:42")).toBeTruthy()
  })

  it("honours headingLevel and renders actions and breadcrumbs", () => {
    render(
      <PageHeader
        headingLevel={2}
        title="Settings"
        breadcrumbs={<nav aria-label="Breadcrumb">Home</nav>}
        actions={<button type="button">Save</button>}
      />,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Settings" })).toBeTruthy()
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy()
  })

  it("renders children below the header row", () => {
    render(
      <PageHeader title="Docs">
        <nav aria-label="Page sections">Tabs</nav>
      </PageHeader>,
    )
    expect(screen.getByRole("navigation", { name: "Page sections" })).toBeTruthy()
  })

  it("surface/size variants map to token classes", () => {
    expect(pageHeaderVariants({ surface: "muted", size: "sm" })).toContain("bg-muted/50")
    expect(pageHeaderVariants({ surface: "borderless" })).toContain("border-transparent")
    expect(pageHeaderVariants()).toContain("border-border/35")
  })

  it("interactive: align prop switches data-align and alignment classes", () => {
    function Demo() {
      const [align, setAlign] = useState<"start" | "center">("start")
      return (
        <>
          <button type="button" onClick={() => setAlign("center")}>
            Center header
          </button>
          <PageHeader title="Runs" align={align} />
        </>
      )
    }
    render(<Demo />)
    expect(document.querySelector('[data-slot="page-header"]')?.getAttribute("data-align")).toBe("start")
    fireEvent.click(screen.getByRole("button", { name: "Center header" }))
    expect(document.querySelector('[data-slot="page-header"]')?.getAttribute("data-align")).toBe("center")
  })

  it("stages the title entrance and parks the living example under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="page-header-title"]')?.className).toContain(
      "s02-pop-in",
    )

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
