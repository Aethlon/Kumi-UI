import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { WizardDialog } from "./wizard-dialog"

afterEach(cleanup)

const steps = [
  { id: "one", label: "Endpoint", content: <p>Endpoint body</p> },
  { id: "two", label: "Review", content: <p>Review body</p> },
]

describe("WizardDialog", () => {
  it("advances through steps and completes on finish", async () => {
    const onComplete = vi.fn()
    const onStepChange = vi.fn()
    render(
      <WizardDialog
        title="Provision relay"
        steps={steps}
        onComplete={onComplete}
        onStepChange={onStepChange}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Start wizard" }))
    await screen.findByRole("dialog", { name: "Provision relay" })
    expect(screen.getByText("Endpoint body")).toBeTruthy()
    expect(screen.getByText("Step 1 of 2")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(await screen.findByText("Review body")).toBeTruthy()
    expect(onStepChange).toHaveBeenCalledWith(1)

    fireEvent.click(screen.getByRole("button", { name: "Finish" }))
    expect(onComplete).toHaveBeenCalledWith(1)
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Provision relay" })).toBeNull()
    })
  })

  it("disables Back on the first step", async () => {
    render(<WizardDialog title="Provision relay" steps={steps} />)

    fireEvent.click(screen.getByRole("button", { name: "Start wizard" }))
    await screen.findByRole("dialog", { name: "Provision relay" })

    expect(
      (screen.getByRole("button", { name: "Back" }) as HTMLButtonElement).disabled
    ).toBe(true)
  })
})
