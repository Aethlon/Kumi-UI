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
    await screen.findByRole("dialog", { name: "Telemetry retention" })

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
})
