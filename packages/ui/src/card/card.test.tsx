import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card"
import Example from "./examples/card"

describe("card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(screen.getByText("Relay 0420")).toBeTruthy()
    expect(screen.getByText(/STATE \/ ACTIVE/)).toBeTruthy()
  })

  it("composes header, content and footer slots with a size variant", () => {
    const { container } = render(
      <Card size="sm">
        <CardHeader>
          <CardTitle>Relay 0420</CardTitle>
          <CardDescription>Primary uplink channel</CardDescription>
        </CardHeader>
        <CardContent>Telemetry</CardContent>
        <CardFooter>Deploy</CardFooter>
      </Card>,
    )
    const card = container.querySelector('[data-slot="card"]')
    expect(card?.getAttribute("data-size")).toBe("sm")
    expect(screen.getByText("Primary uplink channel")).toBeTruthy()
    expect(screen.getByText("Telemetry")).toBeTruthy()
  })

  it("lifts on focus-within as well as hover, so keyboard users get the same cue", () => {
    const { container } = render(<Example />)
    const card = container.querySelector('[data-slot="card"]')
    expect(card?.className).toContain("focus-within:shadow-[var(--shadow-modal)]")
    expect(card?.className).toContain("motion-safe:focus-within:-translate-y-0.5")
    expect(screen.getByRole("button", { name: "Deploy" }).className).toContain("min-h-11")
  })

  it("living example hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Inspect" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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
