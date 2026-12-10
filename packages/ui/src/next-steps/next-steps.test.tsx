import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NextSteps } from "./next-steps"
import { nextStepsVariants } from "./next-steps.variants"
import Example from "./examples/next-steps"

const STEPS = [
  { id: "owner", label: "Assign an owner", detail: "One name, not a team alias.", meta: "Mina · today" },
  { id: "draft", label: "Draft the rollout note" },
  { id: "ship", label: "Ship behind the flag", meta: "Fri · 10:00" },
]

describe("NextSteps", () => {
  it("renders numbered steps and the progress readout", () => {
    const { container } = render(<NextSteps steps={STEPS} />)
    expect(container.querySelector('[data-slot="next-steps"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="next-steps-item"]')).toHaveLength(3)
    expect(screen.getByText("0 of 3 done")).toBeTruthy()
    expect(screen.getByText("Assign an owner")).toBeTruthy()
  })

  it("completes a step, updates counts and fires onToggle", () => {
    const onToggle = vi.fn()
    const { container } = render(<NextSteps steps={STEPS} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: /Mark step complete: Draft/ }))
    expect(onToggle).toHaveBeenCalledWith(
      expect.objectContaining({ id: "draft" }),
      true,
      ["draft"],
    )
    expect(screen.getByText("1 of 3 done")).toBeTruthy()
    expect(
      container
        .querySelectorAll('[data-slot="next-steps-item"]')[1]
        ?.getAttribute("data-completed"),
    ).toBe("true")
  })

  it("honours controlled completion and hides progress on request", () => {
    render(
      <NextSteps steps={STEPS} completedIds={["owner"]} showProgress={false} />,
    )
    expect(screen.getByText("1 of 3 done")).toBeTruthy()
    expect(screen.queryByRole("progressbar")).toBeNull()
  })

  it("renders the empty state", () => {
    render(<NextSteps steps={[]} emptyLabel="Nothing queued." />)
    expect(screen.getByText("Nothing queued.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(nextStepsVariants({})).toContain("rounded-2xl")
    expect(nextStepsVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("NextStepsExample", () => {
  it("updates the completion readout and resets", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("checkbox")[0])
    fireEvent.click(screen.getAllByRole("checkbox")[2])
    expect(screen.getByText(/2 of 4 complete/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reset steps" }))
    expect(screen.getByText(/0 of 4 complete/)).toBeTruthy()
  })
})
