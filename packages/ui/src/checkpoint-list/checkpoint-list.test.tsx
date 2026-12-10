import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CheckpointList } from "./checkpoint-list"
import Example from "./examples/checkpoint-list"

describe("checkpoint-list", () => {
  it("renders the example with the latest checkpoint selected", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /Review requested/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("selecting a checkpoint moves the restore target", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Files mapped/ }))
    expect(screen.getByText("14 files touched across 3 packages.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Restore/ }))
    expect(screen.getByText("Restored Files mapped")).toBeTruthy()
  })

  it("renders the empty label when there are no checkpoints", () => {
    render(<CheckpointList checkpoints={[]} />)
    expect(screen.getByText(/No checkpoints yet/)).toBeTruthy()
  })
})
