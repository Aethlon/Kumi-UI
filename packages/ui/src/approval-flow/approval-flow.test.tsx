import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ApprovalFlow } from "./approval-flow"
import Example from "./examples/approval-flow"

describe("approval-flow", () => {
  it("renders the example stages", () => {
    render(<Example />)
    expect(screen.getByText("Human review")).toBeTruthy()
    expect(screen.getAllByText("DONE").length).toBe(2)
  })

  it("advancing completes the current step and moves to the next", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Complete current step" }))
    expect(screen.getAllByText("DONE").length).toBe(3)
    expect(screen.getByText(/Human review done/)).toBeTruthy()
  })

  it("renders an empty state with no steps", () => {
    render(<ApprovalFlow steps={[]} />)
    expect(screen.getByText(/No approval steps/)).toBeTruthy()
  })
})
