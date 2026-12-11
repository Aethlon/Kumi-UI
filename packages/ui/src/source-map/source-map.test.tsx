/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SourceMap } from "./source-map"
import Example from "./examples/source-map"

const Story = () => <Example />

describe("source-map", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("selects a field, highlights its span and steps with the next control", () => {
    render(
      <SourceMap
        documentTitle="contract.txt"
        documentBody="Term is 24 months starting Jan 15, 2027. Commit is $4,200 monthly."
        fields={[
          { id: "f1", label: "Term", value: "24 months", snippet: "24 months" },
          { id: "f3", label: "Commit", value: "$4,200 / mo", snippet: "$4,200" },
          { id: "f4", label: "Late fee", value: null },
        ]}
      />,
    )
    const commit = screen.getByRole("button", { name: /Commit/ })
    expect(commit.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(commit)
    expect(commit.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Span matched")).toBeTruthy()
    expect(screen.getByText("$4,200").tagName).toBe("MARK")

    fireEvent.click(screen.getByRole("button", { name: "Next extracted field" }))
    const lateFee = screen.getByRole("button", { name: /Late fee/ })
    expect(lateFee.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("No citation span")).toBeTruthy()
    expect(screen.getByText("Not in input")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("button", { name: /Commit/ }))
    expect(screen.getByRole("button", { name: /Commit/ }).getAttribute("aria-pressed")).toBe("true")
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
