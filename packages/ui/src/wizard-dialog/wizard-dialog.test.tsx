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

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<WizardDialog title="Provision relay" steps={steps} />)

    const trigger = screen.getByRole("button", { name: "Start wizard" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Provision relay" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Provision relay" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<WizardDialog title="Provision relay" steps={steps} />)

    fireEvent.click(screen.getByRole("button", { name: "Start wizard" }))
    await screen.findByRole("dialog", { name: "Provision relay" })

    const overlay = document.querySelector('[data-slot="dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Provision relay" })).toBeNull()
    })
  })

  it("uses staged dialog motion with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <WizardDialog title="Motion" steps={steps} defaultOpen triggerLabel={null} />
    )

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
