import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Note } from "./note"
import { noteVariants } from "./note.variants"
import Example from "./examples/note"

describe("Note", () => {
  it("renders title and body with the neutral box", () => {
    const { container } = render(
      <Note title="Heads up">Body copy</Note>,
    )
    const root = container.querySelector('[data-slot="note"]')
    expect(root?.getAttribute("role")).toBe("note")
    expect(screen.getByText("Heads up")).toBeTruthy()
    expect(screen.getByText("Body copy")).toBeTruthy()
    expect(container.querySelector('[data-slot="note-icon"]')).toBeTruthy()
    expect(root?.className).toContain("border-border/35")
    expect(root?.className).toContain("rounded-lg")
  })

  it("suppresses the icon when icon is null", () => {
    const { container } = render(<Note icon={null}>Quiet</Note>)
    expect(container.querySelector('[data-slot="note-icon"]')).toBeNull()
    expect(screen.getByText("Quiet")).toBeTruthy()
  })

  it("dismisses itself and calls onDismiss", () => {
    const onDismiss = vi.fn()
    render(
      <Note dismissible onDismiss={onDismiss}>
        Dismiss me
      </Note>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss note" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Dismiss me")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(noteVariants({})).toContain("bg-muted/50")
    expect(noteVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(noteVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("NoteExample", () => {
  it("switches variant and dismisses, then restores", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "outline" }))
    expect(screen.getByText(/Variant outline/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Dismiss note" }))
    expect(screen.getByText(/dismissed 1x/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show note again" }))
    expect(screen.getByText("Runs pause when idle")).toBeTruthy()
  })
})
