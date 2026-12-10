/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HandoffSwimlanes, type SwimlaneStep } from "./handoff-swimlanes"
import Example from "./examples/handoff-swimlanes"

const STEPS: SwimlaneStep[] = [
  { id: "s1", lane: "Operator", label: "Prompt run", col: 0, nextIds: ["s2"] },
  { id: "s2", lane: "Operator", label: "Prod gate", col: 1, kind: "approval", nextIds: ["s3"] },
  { id: "s3", lane: "Shell", label: "Deploy canary", col: 2 },
]

const Story = () => <Example />

describe("handoff-swimlanes", () => {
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

  it("approves a gate with an animated check and a 44px hit area", () => {
    const onApprove = vi.fn()
    const { container } = render(<HandoffSwimlanes lanes={["Operator", "Shell"]} steps={STEPS} onApprove={onApprove} />)
    const gate = screen.getByRole("button", { name: "Approve gate: Prod gate" })
    expect(gate.getAttribute("aria-pressed")).toBe("false")
    expect(gate.className).toContain("before:-inset-[7px]")
    expect(gate.className).toContain("duration-200")
    expect(gate.className).toContain("bg-rx-amber/12")
    expect(container.querySelector("path.text-rx-amber")).toBeTruthy()

    fireEvent.click(gate)
    expect(onApprove).toHaveBeenCalledWith("s2")
    expect(gate.getAttribute("aria-pressed")).toBe("true")
    expect(gate.getAttribute("data-approved")).toBe("true")
    expect(gate.className).toContain("bg-rx-emerald/15")
    expect(gate.querySelector(".s02-check-pop")).toBeTruthy()
    expect(container.querySelector("path.text-rx-emerald")).toBeTruthy()
  })

  it("reveals nodes with a capped stagger and contains horizontal scroll", () => {
    const { container } = render(<HandoffSwimlanes lanes={["Operator", "Shell"]} steps={STEPS} />)
    const nodes = Array.from(container.querySelectorAll(".s02-reveal")) as HTMLElement[]
    expect(nodes.length).toBeGreaterThan(0)
    for (const node of nodes) {
      expect(Number.parseInt(node.style.animationDelay)).toBeLessThanOrEqual(280)
    }
    const scroller = container.querySelector(".overflow-x-auto")
    expect(scroller?.className).toContain("overscroll-contain")
  })
})
