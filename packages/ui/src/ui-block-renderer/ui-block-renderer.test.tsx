import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UiBlockRenderer } from "./ui-block-renderer"
import Example from "./examples/ui-block-renderer"

describe("UiBlockRenderer", () => {
  it("renders typed blocks with staged reveal slots", () => {
    const { container } = render(
      <UiBlockRenderer
        blocks={[
          { type: "heading", text: "Launch" },
          { type: "stat", label: "Confidence", value: "86%" },
          { type: "button", label: "Open plan" },
        ]}
      />,
    )

    const root = container.querySelector('[data-slot="ui-block-renderer"]')
    expect(root?.className).toContain("s02-list-in")
    expect(container.querySelectorAll("[data-block-type]")).toHaveLength(3)
    expect(container.querySelector('[data-block-type="stat"]')?.textContent).toContain(
      "86%",
    )
    expect(screen.getByRole("button", { name: "Open plan" }).className).toContain(
      "min-h-11",
    )
  })

  it("keeps aria references resolvable in the example", () => {
    const { container } = render(<Example />)
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(document.getElementById(id), `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("UiBlockRendererExample", () => {
  it("shows the first scenario, pressed state, and handed-over state", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Q3 launch readiness")).toBeTruthy()
    expect(screen.getByText(/SCENARIO \/ Launch readiness/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Open launch plan" }))
    expect(screen.getByText(/PRESSED \/ Open launch plan/)).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
