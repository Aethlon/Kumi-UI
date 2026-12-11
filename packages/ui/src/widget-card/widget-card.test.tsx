import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WidgetCard } from "./widget-card"
import Example from "./examples/widget-card"

describe("WidgetCard", () => {
  it("renders title, action, children, and footer on a hairline matte surface", () => {
    const { container } = render(
      <WidgetCard
        title="Tokens today"
        action={<button type="button">Refresh</button>}
        footer={<p>Across 128 runs.</p>}
      >
        <p>42,180</p>
      </WidgetCard>,
    )

    const root = container.querySelector('[data-slot="widget-card"]')
    expect(root?.className).toContain("border-border/35")
    expect(root?.className).toContain("s02-dialog-in")
    expect(screen.getByRole("heading", { name: "Tokens today" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Refresh" })).toBeTruthy()
    expect(screen.getByText("42,180")).toBeTruthy()
    expect(screen.getByText("Across 128 runs.")).toBeTruthy()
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

describe("WidgetCardExample", () => {
  it("starts in the reduced-motion static state and refresh advances the metric", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("42,180")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Refresh tokens" }).className).toContain(
      "min-h-11",
    )

    fireEvent.click(screen.getByRole("button", { name: "Refresh tokens" }))
    expect(screen.getByText("43,905")).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
