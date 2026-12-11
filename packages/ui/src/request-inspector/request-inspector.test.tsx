/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RequestInspector } from "./request-inspector"
import Example from "./examples/request-inspector"

const Story = () => <Example />

describe("request-inspector", () => {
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

describe("request-inspector interaction", () => {
  it("tabs are 44px targets, response panel swaps, and bodies scroll internally", () => {
    const { container } = render(
      <RequestInspector
        method="POST"
        url="https://api.kumi.dev/v1/runs"
        status={201}
        durationMs={184}
        requestHeaders={{ "content-type": "application/json" }}
        requestBody='{"task":"fetch"}'
        responseBody='{"run_id":"RUN_013"}'
        responseHeaders={{ location: "https://api.kumi.dev/v1/runs/RUN_013" }}
      />,
    )
    const responseTab = screen.getByRole("tab", { name: "Response" })
    expect(responseTab.className).toContain("min-h-11")
    expect(screen.getByText("201")).toBeTruthy()
    expect(container.querySelector("pre")?.className).toContain("overscroll-contain")
    expect(container.querySelector(".overflow-x-auto")?.className).toContain("overscroll-contain")
    fireEvent.click(responseTab)
    expect(responseTab.getAttribute("aria-selected")).toBe("true")
    expect(screen.getAllByText(/RUN_013/).length).toBeGreaterThan(0)
  })
})
