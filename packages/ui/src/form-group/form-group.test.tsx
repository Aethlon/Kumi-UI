import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FormGroup } from "./form-group"

describe("FormGroup", () => {
  it("labels the group with its legend and describes it with its description", () => {
    render(
      <FormGroup legend="Notification kinds" description="Pick any.">
        <label>
          <input type="checkbox" /> Digest
        </label>
      </FormGroup>,
    )
    const group = screen.getByRole("group", { name: "Notification kinds" })
    expect(group.getAttribute("data-slot")).toBe("form-group")
    const describedBy = group.getAttribute("aria-describedby")
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy ?? "")?.textContent).toBe("Pick any.")
  })

  it("honours explicit legend and description ids", () => {
    render(
      <FormGroup legend="Kinds" legendId="fg-legend" description="Desc" descriptionId="fg-desc">
        <span>controls</span>
      </FormGroup>,
    )
    expect(document.getElementById("fg-legend")?.textContent).toBe("Kinds")
    expect(document.getElementById("fg-desc")?.textContent).toBe("Desc")
  })

  it("exposes legend/description state and tweens the description in", () => {
    const { container } = render(
      <FormGroup legend="Kinds" description="Pick any.">
        <span>controls</span>
      </FormGroup>,
    )
    const slot = container.querySelector('[data-slot="form-group"]')
    expect(slot?.getAttribute("data-has-legend")).toBe("true")
    expect(slot?.getAttribute("data-has-description")).toBe("true")
    expect(slot?.getAttribute("data-variant")).toBe("default")
    expect(screen.getByText("Pick any.").className).toContain("s02-pop-in")
  })

  it("renders without a legend as an unlabelled group", () => {
    const { container } = render(<FormGroup>controls</FormGroup>)
    const slot = container.querySelector('[data-slot="form-group"]')
    expect(slot?.getAttribute("aria-labelledby")).toBeNull()
  })
})
