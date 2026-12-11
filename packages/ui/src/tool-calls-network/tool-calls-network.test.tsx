/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolCallsNetwork } from "./tool-calls-network"
import type { NetworkCallEntry } from "./tool-calls-network"
import Example from "./examples/tool-calls-network"

const CALLS: NetworkCallEntry[] = [
  { id: "n1", name: "plan.model", kind: "llm", startMs: 0, durationMs: 420, status: "200", tokens: 1240, request: '{ "model": "kumi-4.5" }', response: '{ "steps": 4 }', retries: 0 },
  { id: "n2", name: "repo.search", kind: "tool", startMs: 430, durationMs: 190, status: "200", request: '{ "query": "retry cap" }', response: '{ "hits": 4 }' },
  { id: "n3", name: "shell.run vitest", kind: "tool", startMs: 630, durationMs: 900, status: "exit 1", retries: 2, request: '{ "cmd": "npm test" }', response: '{ "exitCode": 1 }' },
]

const Story = () => <Example />

describe("tool-calls-network", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("filters calls, selects a row and switches payload tabs", () => {
    const { container } = render(<ToolCallsNetwork calls={CALLS} />)
    expect(container.querySelector('[data-slot="tool-calls-waterfall"]')?.className).toContain("s02-list-in")
    expect(screen.getByText("3/3 CALLS · 1 FAILED")).toBeTruthy()

    const errorTab = screen.getByRole("tab", { name: "Errors 1" })
    expect(errorTab.className).toContain("min-h-11")
    fireEvent.click(errorTab)
    expect(errorTab.getAttribute("aria-selected")).toBe("true")
    expect(screen.queryByText("plan.model")).toBeNull()
    expect(screen.getByText("shell.run vitest")).toBeTruthy()
    expect(screen.getByText("1/3 CALLS · 1 FAILED")).toBeTruthy()

    fireEvent.click(screen.getByRole("tab", { name: "All 3" }))
    const failedRow = screen.getByRole("button", { name: /shell\.run vitest/ })
    expect(failedRow.className).toContain("min-h-11")
    fireEvent.click(failedRow)
    expect(failedRow.getAttribute("aria-pressed")).toBe("true")
    expect(failedRow.getAttribute("data-selected")).toBe("true")
    expect(container.querySelector('[data-slot="tool-calls-payload"]')).toBeTruthy()
    expect(screen.getByText(/"cmd": "npm test"/)).toBeTruthy()

    fireEvent.click(screen.getByRole("tab", { name: "response" }))
    expect(screen.getByText(/"exitCode": 1/)).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: "retries" }))
    expect(screen.getByText(/Retries attempted: 2/)).toBeTruthy()
  })

  it("sorts slowest first and shows an empty state for an unmatched filter", () => {
    render(<ToolCallsNetwork calls={CALLS} />)
    fireEvent.click(screen.getByRole("button", { name: /Order: time/ }))
    const rows = screen.getAllByRole("button", { name: /model|search|shell/ })
    expect(rows[0]?.textContent).toContain("shell.run vitest")
    expect(screen.getByRole("button", { name: /Order: slowest/ })).toBeTruthy()

    render(<ToolCallsNetwork calls={[CALLS[0] as NetworkCallEntry]} />)
    fireEvent.click(screen.getAllByRole("tab", { name: "Errors 0" })[0] as HTMLElement)
    expect(screen.getByText("No calls match this filter.")).toBeTruthy()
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
