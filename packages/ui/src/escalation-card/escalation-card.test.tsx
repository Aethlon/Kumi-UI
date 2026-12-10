import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/escalation-card"

describe("escalation-card", () => {
  it("renders the severity and run context", () => {
    render(<Example />)
    expect(screen.getAllByText("HIGH").length).toBeGreaterThan(0)
    expect(screen.getByText("RUN-1842")).toBeTruthy()
  })

  it("acknowledging collapses to a resolved line and reports it", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(screen.getByText(/Acknowledged by Maya Chen/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /Undo/ })).toBeTruthy()
  })

  it("escalating further reports the escalation", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Escalate further/ }))
    expect(screen.getByText(/Escalated further — duty lead paged/)).toBeTruthy()
  })
})
