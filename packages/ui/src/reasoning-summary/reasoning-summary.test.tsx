/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReasoningSummary } from "./reasoning-summary"
import Example from "./examples/reasoning-summary"

const STEPS = [
  { label: "Analyzed the workspace", duration: "0.6s", status: "done" as const },
  { label: "Planned the consolidation", duration: "0.9s", status: "active" as const },
]

const Story = () => <Example />

describe("reasoning-summary", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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

describe("ReasoningSummary", () => {
  it("toggles the panel with the trigger and reports the expanded state", () => {
    const { container } = render(<ReasoningSummary steps={STEPS} defaultOpen />)
    const trigger = screen.getByRole("button", { name: /reasoning/i })
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(screen.getByText("Planned the consolidation")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()

    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-slot="reasoning-summary"]')).toBeTruthy()
  })

  it("shows the thinking word and active step while thinking", () => {
    const { container } = render(
      <ReasoningSummary steps={STEPS} status="thinking" defaultOpen />
    )
    expect(container.querySelector('[data-slot="reasoning-summary"]')?.getAttribute("data-status")).toBe(
      "thinking"
    )
    expect(screen.getByText(/Reasoning…/i)).toBeTruthy()
    const activeStep = container.querySelector('li[data-status="active"]')
    expect(activeStep?.textContent).toContain("Planned the consolidation")
  })

  it("example stays on the complete expanded state under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText(/Complete · 3\.2s/i)).toBeTruthy()
    expect(screen.getByRole("button", { name: /reasoning/i }).getAttribute("aria-expanded")).toBe(
      "true"
    )
  })

  it("example hands over permanently when the header is toggled", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /reasoning/i }))
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over"
    )
    expect(screen.getByRole("button", { name: /reasoning/i }).getAttribute("aria-expanded")).toBe(
      "false"
    )
  })
})
