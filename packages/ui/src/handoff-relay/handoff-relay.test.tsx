/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HandoffRelay, type RelayHop } from "./handoff-relay"
import Example from "./examples/handoff-relay"

const HOPS: RelayHop[] = [
  { id: "h1", agent: "Triage", role: "Intake", log: "Classified", duration: "0.4s" },
  { id: "h2", agent: "Scout", role: "Lookup", log: "Isolated", duration: "1.8s" },
  { id: "h3", agent: "Patcher", role: "Edit", log: "Patched", duration: "2.3s" },
  { id: "h4", agent: "Verifier", role: "QA", log: "Verified", duration: "1.5s" },
]

const Story = () => <Example />

describe("handoff-relay", () => {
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

  it("advances through hops with an animated rail and log", () => {
    const { container } = render(<HandoffRelay hops={HOPS} />)
    const rail = container.querySelector('[aria-hidden="true"].h-1 > div') as HTMLElement
    expect(rail.style.width).toBe("25%")
    expect(rail.className).toContain("transition-[width]")
    expect(rail.className).toContain("bg-brand")
    expect(container.querySelector("ol")?.className).toContain("overscroll-contain")
    expect(container.querySelectorAll("ol li")).toHaveLength(1)

    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByRole("button", { name: /Scout/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Scout/ }).querySelector(".bg-brand")).toBeTruthy()
    expect(rail.style.width).toBe("50%")
    expect(container.querySelectorAll("ol li")).toHaveLength(2)
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })
})
