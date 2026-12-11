import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DigestCard } from "./digest-card"
import { digestCardVariants } from "./digest-card.variants"
import Example from "./examples/digest-card"

const ITEMS = [
  { id: "a", title: "Launch checklist is ready", meta: "Product · 08:12", category: "Release" },
  { id: "b", title: "Weekly metrics digest", meta: "Data · 07:40", category: "Metrics" },
  { id: "c", title: "Older announcement", meta: "Ops · Mon", unread: false },
]

describe("DigestCard", () => {
  it("renders the header, period badge and unread count", () => {
    const { container } = render(
      <DigestCard title="Morning digest" periodLabel="Today" items={ITEMS} />,
    )
    expect(container.querySelector('[data-slot="digest-card"]')).toBeTruthy()
    expect(screen.getByText("Today")).toBeTruthy()
    expect(screen.getByText("2 unread")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="digest-card-item"]')).toHaveLength(3)
    expect(screen.getByText(/Release/)).toBeTruthy()
  })

  it("marks an item read on open and fires callbacks", () => {
    const onItemSelect = vi.fn()
    render(<DigestCard items={ITEMS} onItemSelect={onItemSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch checklist/ }))
    expect(onItemSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByText("1 unread")).toBeTruthy()
  })

  it("marks everything read and disables the action at zero", () => {
    const onMarkAllRead = vi.fn()
    render(<DigestCard items={ITEMS} onMarkAllRead={onMarkAllRead} />)
    const button = screen.getByRole("button", { name: "Mark all read" })
    fireEvent.click(button)
    expect(onMarkAllRead).toHaveBeenCalledWith(["a", "b"])
    expect(screen.getByText("0 unread")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Mark all read" })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("renders the empty state", () => {
    render(<DigestCard items={[]} emptyLabel="All caught up." />)
    expect(screen.getByText("All caught up.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(digestCardVariants({})).toContain("rounded-2xl")
    expect(digestCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("DigestCardExample", () => {
  it("clears the unread count via Mark all read", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }))
    expect(screen.getByText(/0 unread/)).toBeTruthy()
  })

  it("hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
