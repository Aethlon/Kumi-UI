/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ErrorStackTrace } from "./error-stack-trace"
import Example from "./examples/error-stack-trace"

const Story = () => <Example />

describe("error-stack-trace", () => {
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

  it("prints the error word, staggers frames, and confirms copy in state", async () => {
    const writeText = vi.fn(async (_text: string) => undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const { container } = render(
      <ErrorStackTrace
        error="TypeError: boom"
        frames={[{ fn: "run", file: "a.ts", line: 3 }]}
      />,
    )
    expect(screen.getByText("Error:")).toBeTruthy()
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    fireEvent.click(screen.getByRole("button", { name: "Copy stack trace" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith("TypeError: boom\n  at run (a.ts:3)")
  })
})
