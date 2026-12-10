import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunClone } from "./run-clone"
import { runCloneVariants } from "./run-clone.variants"
import Example from "./examples/run-clone"

describe("RunClone", () => {
  it("opens inline confirm, cancels back to idle", () => {
    const onCancel = vi.fn()
    render(<RunClone runId="RUN-3" onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: /Clone run/ }))
    expect(screen.getByLabelText("Clone name")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Cancel/ }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: /Clone run/ })).toBeTruthy()
  })

  it("confirms with the edited name and disables empty names", () => {
    const onClone = vi.fn()
    render(<RunClone runId="RUN-3" initialName="baseline" onClone={onClone} />)
    fireEvent.click(screen.getByRole("button", { name: /Clone run/ }))
    const field = screen.getByLabelText("Clone name") as HTMLInputElement
    fireEvent.change(field, { target: { value: "  " } })
    expect((screen.getByRole("button", { name: /Confirm clone/ }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.change(field, { target: { value: "candidate-a" } })
    fireEvent.click(screen.getByRole("button", { name: /Confirm clone/ }))
    expect(onClone).toHaveBeenCalledWith("candidate-a")
    expect(screen.getByText(/Cloned as/)).toBeTruthy()
    expect(screen.getByText("candidate-a")).toBeTruthy()
    expect(screen.getByText("CLONED")).toBeTruthy()
  })

  it("supports the inset variant", () => {
    expect(runCloneVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<RunClone variant="quiet" disabled />)
    expect((screen.getByRole("button", { name: /Clone run/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("example readout follows clones", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Clone run/ }))
    fireEvent.click(screen.getByRole("button", { name: /Confirm clone/ }))
    expect(screen.getByText(/LAST CLONE \/ RUN-0420 COPY/)).toBeTruthy()
  })
})
