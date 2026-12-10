import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StreamingCursor } from "./streaming-cursor"
import { streamingCursorVariants } from "./streaming-cursor.variants"
import Example from "./examples/streaming-cursor"

describe("StreamingCursor", () => {
  it("renders a bar caret by default", () => {
    const { container } = render(<StreamingCursor />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.getAttribute("data-cursor")).toBe("bar")
    expect(cursor).toBeTruthy()
  })

  it("renders each shape and tone from variants", () => {
    const { rerender, container } = render(<StreamingCursor cursor="block" tone="muted" />)
    expect(container.querySelector('[data-slot="streaming-cursor"]')?.getAttribute("data-cursor")).toBe("block")
    rerender(<StreamingCursor cursor="underline" tone="foreground" size="lg" />)
    const cursor = container.querySelector('[data-slot="streaming-cursor"]')
    expect(cursor?.getAttribute("data-cursor")).toBe("underline")
    expect(cursor?.className).toContain("bg-foreground")
  })

  it("exposes an accessible label when one is given", () => {
    render(<StreamingCursor label="Composing reply" />)
    expect(screen.getByRole("img", { name: "Composing reply" })).toBeTruthy()
  })

  it("variant classes stay token-only", () => {
    const classes = streamingCursorVariants({ cursor: "dot", tone: "brand", size: "sm" })
    expect(classes).toContain("bg-brand")
    expect(classes).not.toContain("font-bold")
  })

  it("example shape switcher updates the caret", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Block" }))
    const cursors = container.querySelectorAll('[data-slot="streaming-cursor"]')
    expect(cursors.length).toBeGreaterThan(0)
    expect(cursors[0]?.getAttribute("data-cursor")).toBe("block")
  })
})
