import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ConfirmDialog } from "./confirm-dialog"

afterEach(cleanup)

describe("ConfirmDialog", () => {
  it("calls onConfirm and closes when the confirm action is pressed", async () => {
    const onConfirm = vi.fn()
    render(<ConfirmDialog title="Delete relay?" onConfirm={onConfirm} />)

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete relay?",
    })
    expect(dialog).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Delete" }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
  })

  it("calls onCancel and closes when cancelled", async () => {
    const onCancel = vi.fn()
    const onConfirm = vi.fn()
    render(
      <ConfirmDialog
        title="Delete relay?"
        onCancel={onCancel}
        onConfirm={onConfirm}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    await screen.findByRole("alertdialog", { name: "Delete relay?" })

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
  })
})
