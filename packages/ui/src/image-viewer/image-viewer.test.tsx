/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageViewer } from "./image-viewer"
import Example from "./examples/image-viewer"

const Story = () => <Example />

describe("image-viewer", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("opens the staged dialog with a 44px trigger and the image", () => {
    render(<ImageViewer src="plate.svg" alt="Generated relay diagram" caption="SEED 42" />)
    const trigger = screen.getByRole("button", { name: "View image" })
    expect(trigger.className).toContain("min-h-11")
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).toBeTruthy()
    expect(screen.getAllByAltText("Generated relay diagram").length).toBeGreaterThan(0)
    expect(screen.getAllByText("SEED 42").length).toBeGreaterThan(0)
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
