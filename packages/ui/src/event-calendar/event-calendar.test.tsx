/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EventCalendar } from "./event-calendar"
import Example from "./examples/event-calendar"

const Story = () => <Example />

describe("event-calendar", () => {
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

describe("EventCalendar upgrade", () => {
  it("selects a day, exposes data-selected and stages the event list", () => {
    const today = new Date()
    const iso = (offset: number) => {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
    }
    const deployDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2).getDate()
    const { container } = render(
      <EventCalendar
        events={[
          { date: iso(0), title: "Relay maintenance window", time: "03:00" },
          { date: iso(2), title: "Deploy REV 2.5.0", time: "14:00" },
        ]}
      />,
    )
    const root = container.querySelector('[data-slot="event-calendar"]')
    expect(root?.getAttribute("data-selected")).toBe(iso(0))
    expect(screen.getByRole("button", { name: "Previous month" }).className).toContain("min-h-11")

    const dayButton = screen.getAllByRole("button").find((button) =>
      button.getAttribute("aria-label")?.startsWith(`${deployDay} `),
    )
    expect(dayButton).toBeTruthy()
    if (dayButton) fireEvent.click(dayButton)

    expect(root?.getAttribute("data-selected")).toBe(iso(2))
    expect(screen.getByText("Deploy REV 2.5.0")).toBeTruthy()
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })
})
