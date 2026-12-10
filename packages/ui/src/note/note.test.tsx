import { act, fireEvent, render, screen } from "@testing-library/react"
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
    // Reduced motion collapses the exit to the instant end state.
    expect(screen.queryByText("Dismiss me")).toBeNull()
  })

  it("stages the exit before unmounting when motion is allowed", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia

    try {
      vi.useFakeTimers()
      render(<Note dismissible>Staged body</Note>)
      fireEvent.click(screen.getByRole("button", { name: "Dismiss note" }))
      const root = document.querySelector('[data-slot="note"]')
      expect(root?.getAttribute("data-state")).toBe("closed")
      expect(root?.className).toContain("s02-pop-out")
      expect(root?.className).toContain("pointer-events-none")
      expect(screen.getByText("Staged body")).toBeTruthy()

      act(() => vi.advanceTimersByTime(320))
      expect(screen.queryByText("Staged body")).toBeNull()
    } finally {
      vi.useRealTimers()
      window.matchMedia = original
    }
  })

  it("gives the dismiss control a 44px touch target", () => {
    render(<Note dismissible>Body</Note>)
    expect(screen.getByRole("button", { name: "Dismiss note" }).className).toContain("size-11")
  })

  it("stages its entrance", () => {
    const { container } = render(<Note>Hello</Note>)
    expect(container.querySelector('[data-slot="note"]')?.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="note"]')?.getAttribute("data-state")).toBe("open")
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

  it("parks the living example under reduced motion and hands it over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
