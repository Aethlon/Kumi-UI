import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RegionLandmark } from "./region-landmark"
import Example from "./examples/region-landmark"

describe("RegionLandmark", () => {
  it("renders a labelled section in the example", () => {
    const { container } = render(<Example />)
    const region = container.querySelector('[data-slot="region-landmark"]')
    expect(region?.tagName).toBe("SECTION")
    expect(region?.getAttribute("data-as")).toBe("section")
    const heading = screen.getByRole("heading", { name: "Workspace overview" })
    expect(region?.getAttribute("aria-labelledby")).toBe(heading.id)
  })

  it("switches the landmark element from the example controls", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "article" }))
    const region = container.querySelector('[data-slot="region-landmark"]')
    expect(region?.tagName).toBe("ARTICLE")
    expect(screen.getByText("Landmark / article")).toBeTruthy()
  })

  it("uses aria-label when no title is given", () => {
    const { container } = render(<RegionLandmark as="aside" label="Related">Aside body</RegionLandmark>)
    const region = container.querySelector('[data-slot="region-landmark"]')
    expect(region?.tagName).toBe("ASIDE")
    expect(region?.getAttribute("aria-label")).toBe("Related")
    expect(screen.getByText("Aside body")).toBeTruthy()
  })

  it("renders an h3 when headingLevel is 3", () => {
    render(
      <RegionLandmark title="Deep heading" headingLevel={3}>
        Body
      </RegionLandmark>,
    )
    expect(screen.getByRole("heading", { name: "Deep heading", level: 3 })).toBeTruthy()
  })
})
