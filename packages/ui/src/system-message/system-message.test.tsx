import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SystemMessage } from "./system-message"
import { systemMessageVariants } from "./system-message.variants"
import Example from "./examples/system-message"

describe("SystemMessage", () => {
  it("renders a centered notice pill", () => {
    const { container } = render(<SystemMessage>Channel created · 4 members</SystemMessage>)
    const root = container.querySelector('[data-slot="system-message"]')
    expect(root?.className).toContain("justify-center")
    expect(container.querySelector('[data-slot="system-message-pill"]')).toBeTruthy()
    expect(screen.getByText("Channel created · 4 members")).toBeTruthy()
  })

  it("exposes variant and size as data state", () => {
    const { container, rerender } = render(<SystemMessage variant="quiet" size="sm">Quiet</SystemMessage>)
    const root = container.querySelector('[data-slot="system-message"]')
    expect(root?.getAttribute("data-variant")).toBe("quiet")
    expect(root?.getAttribute("data-size")).toBe("sm")
    expect(root?.className).toContain("bg-transparent")
    rerender(<SystemMessage variant="default" size="md">Loud</SystemMessage>)
    expect(root?.getAttribute("data-variant")).toBe("default")
    expect(root?.getAttribute("data-size")).toBe("md")
  })

  it("settles a new notice with an eased, reduced-motion-safe entrance", () => {
    const { container, rerender } = render(<SystemMessage>First notice</SystemMessage>)
    const pill = container.querySelector('[data-slot="system-message-pill"]')
    expect(pill?.className).toContain("motion-reduce:animate-none")
    expect(pill?.className).toContain("ease-[var(--ease-snappy)]")
    rerender(<SystemMessage>Maya joined</SystemMessage>)
    const next = container.querySelector('[data-slot="system-message-pill"]')
    expect(next).not.toBe(pill)
    expect(screen.getByText("Maya joined")).toBeTruthy()
  })

  it("exposes variant and size styles", () => {
    expect(systemMessageVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(systemMessageVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("SystemMessageExample", () => {
  it("shows the first notice with a printed counter under reduced motion", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Channel created · 4 members joined")).toBeTruthy()
    expect(screen.getByText(/notice 01 \/ 04/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
