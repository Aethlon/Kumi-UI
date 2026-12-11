import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChangeSummary } from "./change-summary"
import Example from "./examples/change-summary"

const ROWS = [
  { label: "Median latency", value: "214ms", delta: "-18%", direction: "down" as const },
  { label: "Pass rate", value: "98.4%", delta: "+2.1%", direction: "up" as const },
  { label: "Blocked rules", value: "0", delta: "0", direction: "flat" as const },
]

describe("change-summary", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(screen.getByText("Median latency")).toBeTruthy()
    expect(screen.getByText("214ms")).toBeTruthy()
  })

  it("marks direction on each row with a printed delta word", () => {
    const { container } = render(<ChangeSummary rows={ROWS} />)
    const rows = container.querySelectorAll("[data-direction]")
    // Row and chip both carry the direction state.
    expect(rows.length).toBe(ROWS.length * 2)
    expect(screen.getByText(/down by/)).toBeTruthy()
    expect(screen.getByText(/unchanged/)).toBeTruthy()
    const list = container.querySelector("ul")
    expect(list?.className).toContain("s02-list-in")
  })

  it("renders an empty state without rows", () => {
    render(<ChangeSummary rows={[]} />)
    expect(screen.getByText("No changes since last run.")).toBeTruthy()
  })

  it("living example hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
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
