/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LogViewer } from "./log-viewer"
import Example from "./examples/log-viewer"

const Story = () => <Example />

describe("log-viewer", () => {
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

  it("filters by level with a staged list reveal and a printed level word", () => {
    const { container } = render(
      <LogViewer
        lines={[
          { time: "08:41:32", level: "info", text: "agent run dispatched" },
          { time: "08:41:43", level: "warn", text: "heartbeat missed" },
          { time: "08:42:01", level: "error", text: "telemetry timeout" },
        ]}
      />,
    )
    expect(screen.getByRole("log", { name: "Logs" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Warn" }))
    expect(container.querySelector('[data-slot="log-viewer"]')?.getAttribute("data-filter")).toBe("warn")
    expect(screen.queryByText("agent run dispatched")).toBeNull()
    expect(screen.getByText("heartbeat missed")).toBeTruthy()
    expect(screen.getByText("1 LINES")).toBeTruthy()
    const list = container.querySelector(".s02-list-in")
    expect(list).toBeTruthy()
    const warnRow = container.querySelector('[data-level="warn"]')
    // Colour lives on the dot; the level word itself stays muted.
    expect(warnRow?.textContent).toContain("warn")
    expect(warnRow?.querySelector("span.uppercase")?.className).toContain("text-muted-foreground")
  })

  it("example stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("agent run #2048 dispatched")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
