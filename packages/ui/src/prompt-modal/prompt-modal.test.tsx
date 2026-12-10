import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PromptModal } from "./prompt-modal"

afterEach(cleanup)

describe("PromptModal", () => {
  it("submits the entered value and closes", async () => {
    const onSubmit = vi.fn()
    render(
      <PromptModal title="Rename relay" label="Relay name" onSubmit={onSubmit} />
    )

    fireEvent.click(screen.getByRole("button", { name: "Rename relay" }))
    await screen.findByRole("dialog", { name: "Rename relay" })

    const input = screen.getByLabelText("Relay name")
    fireEvent.change(input, { target: { value: "relay-beta" } })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onSubmit).toHaveBeenCalledWith("relay-beta")
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Rename relay" })).toBeNull()
    })
  })

  it("keeps submit disabled while the required value is empty", async () => {
    render(<PromptModal title="Rename relay" label="Relay name" />)

    fireEvent.click(screen.getByRole("button", { name: "Rename relay" }))
    await screen.findByRole("dialog", { name: "Rename relay" })

    expect(
      (screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled
    ).toBe(true)

    fireEvent.change(screen.getByLabelText("Relay name"), {
      target: { value: "relay-beta" },
    })

    expect(
      (screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled
    ).toBe(false)
  })
})
