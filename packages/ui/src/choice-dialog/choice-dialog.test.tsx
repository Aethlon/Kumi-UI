import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChoiceDialog } from "./choice-dialog"

afterEach(cleanup)

const options = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days", description: "Balanced default." },
  { value: "90d", label: "90 days", disabled: true },
]

describe("ChoiceDialog", () => {
  it("confirms the selected radio option and closes", async () => {
    const onConfirm = vi.fn()
    render(
      <ChoiceDialog
        title="Telemetry retention"
        options={options}
        onConfirm={onConfirm}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Choose option" }))
    const dialog = await screen.findByRole("dialog", { name: "Telemetry retention" })
    expect(dialog.getAttribute("aria-modal")).toBe("true")

    const radios = screen.getAllByRole("radio")
    fireEvent.click(radios[1])
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }))

    expect(onConfirm).toHaveBeenCalledWith("30d")
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Telemetry retention" })).toBeNull()
    })
  })

  it("keeps confirm disabled until a selection is made", async () => {
    render(
      <ChoiceDialog title="Telemetry retention" options={options} />
    )

    fireEvent.click(screen.getByRole("button", { name: "Choose option" }))
    await screen.findByRole("dialog", { name: "Telemetry retention" })

    expect(
      (screen.getByRole("button", { name: "Confirm" }) as HTMLButtonElement)
        .disabled
    ).toBe(true)
  })

  it("selects with the keyboard and enables confirm", async () => {
    const onValueChange = vi.fn()
    render(
      <ChoiceDialog
        title="Telemetry retention"
        options={options}
        onValueChange={onValueChange}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Choose option" }))
    await screen.findByRole("dialog", { name: "Telemetry retention" })

    const radios = screen.getAllByRole("radio")
    radios[0].focus()
    fireEvent.keyDown(radios[0], { key: " " })
    fireEvent.keyUp(radios[0], { key: " " })

    expect(onValueChange).toHaveBeenCalledWith("7d")
    expect(
      (screen.getByRole("button", { name: "Confirm" }) as HTMLButtonElement)
        .disabled
    ).toBe(false)
  })

  it("closes on Escape and outside press, restoring focus to the trigger", async () => {
    render(<ChoiceDialog title="Telemetry retention" options={options} />)

    const trigger = screen.getByRole("button", { name: "Choose option" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Telemetry retention" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Telemetry retention" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })

    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Telemetry retention" })
    const overlay = document.querySelector('[data-slot="dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Telemetry retention" })).toBeNull()
    })
  })

  it("uses staged dialog motion with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <ChoiceDialog title="Motion" options={options} defaultOpen triggerLabel={null} />
    )

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
