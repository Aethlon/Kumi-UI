import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RewindControls } from "./rewind-controls"
import Example from "./examples/rewind-controls"

describe("rewind-controls", () => {
  it("renders the example at the controlled step", () => {
    render(<Example />)
    expect(screen.getByText("Files mapped")).toBeTruthy()
    expect(screen.getByText(/STEP 2/)).toBeTruthy()
  })

  it("step forward and back move the inspected step", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Step forward" }))
    expect(screen.getByText("First patch applied")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Step back" }))
    expect(screen.getByText(/STEP 2/)).toBeTruthy()
  })

  it("rewind reports the inspected step", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Rewind here/ }))
    expect(screen.getByText(/Rewound to s2/)).toBeTruthy()
  })

  it("renders an empty state with no steps", () => {
    render(<RewindControls steps={[]} />)
    expect(screen.getByText(/No steps to rewind/)).toBeTruthy()
  })
})
