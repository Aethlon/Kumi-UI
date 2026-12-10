import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AppFooter } from "./app-footer"
import { appFooterVariants } from "./app-footer.variants"

afterEach(cleanup)

describe("AppFooter", () => {
  it("renders brand, description, status, copyright and dotmatrix version", () => {
    render(
      <AppFooter
        brand="Kumi"
        description="Matte agent interfaces."
        status={<span>All systems nominal</span>}
        copyright="Copyright 2026 Aethlon"
        version="v0.1.0"
      />,
    )
    expect(screen.getByText("Kumi")).toBeTruthy()
    expect(screen.getByText("Matte agent interfaces.")).toBeTruthy()
    expect(screen.getByText("All systems nominal")).toBeTruthy()
    expect(screen.getByText("Copyright 2026 Aethlon")).toBeTruthy()
    expect(screen.getByText("v0.1.0").className).toContain("font-dotmatrix")
    expect(document.querySelector('[data-slot="app-footer"]')?.tagName).toBe("FOOTER")
    expect(document.querySelector('[data-slot="app-footer-separator"]')).toBeTruthy()
  })

  it("wraps children in a labelled footer nav", () => {
    render(
      <AppFooter navLabel="Site">
        <div>
          <h3>Product</h3>
          <a href="#runs">Runs</a>
        </div>
      </AppFooter>,
    )
    expect(screen.getByRole("navigation", { name: "Site" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Runs" }).getAttribute("href")).toBe("#runs")
  })

  it("renders bare when no slots are given", () => {
    const { container } = render(<AppFooter />)
    expect(container.querySelector('[data-slot="app-footer"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="app-footer-separator"]')).toBeNull()
  })

  it("variants map to token surfaces", () => {
    expect(appFooterVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(appFooterVariants({ surface: "borderless" })).toContain("border-transparent")
    expect(appFooterVariants()).toContain("border-border/35")
  })
})
