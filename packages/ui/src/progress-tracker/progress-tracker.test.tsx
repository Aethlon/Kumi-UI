import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ProgressTracker } from "./progress-tracker"
import Example from "./examples/progress-tracker"

const STEPS = [
  { id: "1", label: "Connect repository", detail: "linked" },
  { id: "2", label: "Index tokens", detail: "42 variables" },
  { id: "3", label: "Enable sandbox" },
]

describe("progress-tracker", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="progress-tracker"]')).toBeTruthy()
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

  it("toggles a step and resets the run", () => {
    render(<ProgressTracker steps={STEPS} />)
    const first = screen.getByRole("button", { name: /Connect repository/ })
    expect(first.getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(first)
    expect(first.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(screen.getByRole("button", { name: "Reset progress" }))
    expect(screen.getByRole("button", { name: /Connect repository/ }).getAttribute("aria-pressed")).toBe(
      "false",
    )
  })

  it("staggers the checklist and pops completed checks", () => {
    const { container } = render(<ProgressTracker steps={STEPS} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    const doneRow = container.querySelector('button[aria-pressed="true"]') as HTMLElement
    expect(doneRow.className).toContain("min-h-11")
    expect(doneRow.className).toContain("active:scale-[0.995]")
    expect(doneRow.querySelector("svg")?.getAttribute("class")).toContain("s02-check-pop")
  })

  it("autoplays when asked and hands over on a manual toggle", () => {
    const { container } = render(<ProgressTracker steps={STEPS} autoPlay />)
    expect(container.querySelector('[data-playing="true"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Connect repository/ }))
    expect(container.querySelector('[data-playing="true"]')).toBeNull()
  })
})
