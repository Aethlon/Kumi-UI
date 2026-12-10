import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/human-in-the-loop"

describe("human-in-the-loop", () => {
  it("renders the waiting tasks", () => {
    render(<Example />)
    expect(screen.getByText("Publish release notes?")).toBeTruthy()
    expect(screen.getByText("URGENT")).toBeTruthy()
  })

  it("approving a task removes it and reports the decision", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Approve Publish release notes?" }))
    expect(screen.queryByText("Publish release notes?")).toBeNull()
    expect(screen.getByText(/Approved: Publish release notes/)).toBeTruthy()
    expect(screen.getByText("Confirm production restart")).toBeTruthy()
  })

  it("shows the caught-up state once every task is resolved", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Approve Publish release notes?" }))
    fireEvent.click(screen.getByRole("button", { name: "Approve Confirm production restart" }))
    expect(screen.getByText("All caught up")).toBeTruthy()
  })
})
