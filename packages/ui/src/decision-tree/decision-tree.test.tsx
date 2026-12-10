import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DecisionTree } from "./decision-tree"
import Example from "./examples/decision-tree"

const BRANCHES = [
  { label: "Rollback", consequence: "Fast, loses data", risk: "low" as const },
  { label: "Patch", consequence: "Staged fix", risk: "medium" as const },
]

describe("DecisionTree", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="decision-tree"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("selects a branch, reports it, and reveals the selection inline", () => {
    const onChoose = vi.fn()
    const { container } = render(
      <DecisionTree root={{ label: "Respond to the drop?" }} branches={BRANCHES} onChoose={onChoose} />,
    )
    const reveal = container.querySelector('[data-slot="decision-tree-selection"]') as HTMLElement
    expect(reveal.getAttribute("data-open")).toBe("false")
    expect(reveal.className).toContain("grid-rows-[0fr]")

    fireEvent.click(screen.getAllByRole("button", { name: "Choose path" })[1] as HTMLElement)
    expect(onChoose).toHaveBeenCalledWith(1)
    expect(reveal.getAttribute("data-open")).toBe("true")
    expect(reveal.className).toContain("grid-rows-[1fr]")
    expect(screen.getByText("SELECTED / Patch")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Choose path", pressed: true })).toBeTruthy()
  })

  it("submits a custom path and clears the field", () => {
    const onCustomSubmit = vi.fn()
    render(
      <DecisionTree
        root={{ label: "Decide" }}
        branches={BRANCHES}
        onCustomSubmit={onCustomSubmit}
      />,
    )
    const input = screen.getByLabelText("Write my own path") as HTMLInputElement
    const submit = screen.getByRole("button", { name: "Write my own" }) as HTMLButtonElement
    expect(submit.disabled).toBe(true)
    fireEvent.change(input, { target: { value: "Ask the on-call" } })
    expect(submit.disabled).toBe(false)
    fireEvent.click(submit)
    expect(onCustomSubmit).toHaveBeenCalledWith("Ask the on-call")
    expect(input.value).toBe("")
  })

  it("keeps eased, reduced-motion-safe transitions on branches and the reveal", () => {
    const { container } = render(<DecisionTree root={{ label: "Decide" }} branches={BRANCHES} />)
    const reveal = container.querySelector('[data-slot="decision-tree-selection"]') as HTMLElement
    expect(reveal.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: "Choose path" })[0] as HTMLElement)
    const card = container.querySelector("[data-chosen]") as HTMLElement
    expect(card.className).toContain("transition-[background-color,box-shadow]")
  })
})
