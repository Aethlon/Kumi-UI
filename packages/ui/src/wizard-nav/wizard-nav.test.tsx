import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WizardNav } from "./wizard-nav"

const steps = [
  { id: "basics", label: "Basics" },
  { id: "routing", label: "Routing" },
  { id: "confirm", label: "Confirm" },
]

describe("WizardNav", () => {
  it("disables Back on the first step and advances with Continue", () => {
    render(<WizardNav steps={steps} defaultCurrent={0} />)
    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled()
    expect(screen.getByText(/STEP 01 \/ 03/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(screen.getByText(/STEP 02 \/ 03/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /back/i })).not.toBeDisabled()
  })

  it("jumps back when a completed step is clicked", () => {
    const onCurrentChange = vi.fn()
    render(<WizardNav steps={steps} defaultCurrent={2} onCurrentChange={onCurrentChange} />)
    fireEvent.click(screen.getByRole("button", { name: /basics, completed/i }))
    expect(onCurrentChange).toHaveBeenCalledWith(0)
  })

  it("fires onComplete from Finish on the last step", () => {
    const onComplete = vi.fn()
    render(<WizardNav steps={steps} defaultCurrent={2} onComplete={onComplete} />)
    fireEvent.click(screen.getByRole("button", { name: /finish/i }))
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("blocks Continue when the current step is in error", () => {
    render(
      <WizardNav
        steps={[
          { id: "a", label: "Billing", state: "error" },
          { id: "b", label: "Done" },
        ]}
        defaultCurrent={0}
      />,
    )
    expect(screen.getByRole("button", { name: /continue/i })).toBeDisabled()
  })
})
