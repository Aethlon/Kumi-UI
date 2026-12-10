import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog"

afterEach(cleanup)

function renderAlertDialog() {
  return render(
    <AlertDialog>
      <AlertDialogTrigger>Delete relay</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete relay?</AlertDialogTitle>
          <AlertDialogDescription>
            This purges all telemetry for RELAY-0420.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

describe("AlertDialog", () => {
  it("opens from its trigger as a labelled alertdialog", async () => {
    renderAlertDialog()

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))

    const dialog = await screen.findByRole("alertdialog", { name: "Delete relay?" })
    expect(dialog.getAttribute("aria-modal")).toBe("true")
    expect(dialog.textContent).toContain("This purges all telemetry for RELAY-0420.")
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    renderAlertDialog()

    const trigger = screen.getByRole("button", { name: "Delete relay" })
    trigger.focus()
    fireEvent.click(trigger)

    await screen.findByRole("alertdialog", { name: "Delete relay?" })
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("does not close on outside press", async () => {
    renderAlertDialog()

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    await screen.findByRole("alertdialog", { name: "Delete relay?" })

    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]')
    expect(overlay).toBeTruthy()
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    expect(screen.getByRole("alertdialog", { name: "Delete relay?" })).toBeTruthy()
  })

  it("keeps focus trapped inside the alertdialog", async () => {
    renderAlertDialog()

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    const dialog = await screen.findByRole("alertdialog", { name: "Delete relay?" })

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("drives motion from data-state with shipped s02 tweens and no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    renderAlertDialog()

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    const dialog = await screen.findByRole("alertdialog", { name: "Delete relay?" })
    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]')

    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(overlay?.className).toContain("data-open:s02-overlay-in")
    expect(overlay?.className).toContain("data-closed:s02-overlay-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
