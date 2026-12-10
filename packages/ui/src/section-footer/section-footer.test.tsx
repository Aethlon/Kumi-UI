import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { SectionFooter } from "./section-footer"
import { sectionFooterVariants } from "./section-footer.variants"

afterEach(cleanup)

describe("SectionFooter", () => {
  it("renders note, dotmatrix meta and actions inside a footer", () => {
    render(
      <SectionFooter
        note="Showing the 10 most recent runs."
        meta="SOURCE: RUNS API - 08:42"
        actions={<button type="button">View all</button>}
      />,
    )
    expect(screen.getByText("Showing the 10 most recent runs.")).toBeTruthy()
    expect(screen.getByText("SOURCE: RUNS API - 08:42").className).toContain("font-dotmatrix")
    expect(screen.getByRole("button", { name: "View all" })).toBeTruthy()
    expect(document.querySelector('[data-slot="section-footer"]')?.tagName).toBe("FOOTER")
  })

  it("renders the children slot below a separator", () => {
    render(
      <SectionFooter note="Notes">
        <a href="#method">Methodology</a>
      </SectionFooter>,
    )
    expect(screen.getByRole("link", { name: "Methodology" })).toBeTruthy()
    expect(document.querySelector('[data-slot="section-footer-separator"]')).toBeTruthy()
  })

  it("surfaces map to token classes", () => {
    expect(sectionFooterVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(sectionFooterVariants({ surface: "default" })).toContain("border-border/35")
    expect(sectionFooterVariants({ surface: "borderless" })).toContain("border-transparent")
  })

  it("interactive: action toggles saved state in the note", () => {
    function Demo() {
      const [saved, setSaved] = useState(false)
      return (
        <SectionFooter
          note={saved ? "Section saved." : "Unsaved changes"}
          actions={
            <button type="button" onClick={() => setSaved(true)}>
              Save section
            </button>
          }
        />
      )
    }
    render(<Demo />)
    expect(screen.getByText("Unsaved changes")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Save section" }))
    expect(screen.getByText("Section saved.")).toBeTruthy()
  })
})
