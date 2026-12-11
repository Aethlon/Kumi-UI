import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BlockCard } from "./block-card"

describe("BlockCard", () => {
  it("renders title, type badge, block id, and preview content", () => {
    render(
      <BlockCard title="Hero" blockType="Banner" blockId="#B-1042">
        Preview copy
      </BlockCard>,
    )
    expect(screen.getByText("Hero")).toBeTruthy()
    expect(screen.getByText("#B-1042")).toBeTruthy()
    expect(screen.getByText("Preview copy")).toBeTruthy()
    const preview = screen.getByText("Preview copy").closest('[data-slot="block-card-preview"]')
    expect(preview?.getAttribute("data-visible")).toBe("true")
  })

  it("exposes a named drag handle affordance", () => {
    render(<BlockCard title="Hero">content</BlockCard>)
    expect(screen.getByRole("img", { name: "Drag to reorder block" })).toBeTruthy()
  })

  it("toggles visibility and dims the preview when uncontrolled", () => {
    const { container } = render(<BlockCard title="Hero">content</BlockCard>)
    const toggle = screen.getByRole("switch", { name: /show hero block/i })
    expect(toggle.getAttribute("aria-checked")).toBe("true")

    fireEvent.click(toggle)

    expect(screen.getByRole("switch", { name: /show hero block/i }).getAttribute("aria-checked")).toBe(
      "false",
    )
    const card = container.querySelector('[data-slot="block-card"]')
    expect(card?.getAttribute("data-state")).toBe("hidden")
    const preview = container.querySelector('[data-slot="block-card-preview"]')
    expect(preview?.getAttribute("data-visible")).toBe("false")
    expect(preview?.className).toContain("opacity-50")
  })

  it("reports visibility changes and respects the controlled value", () => {
    const onVisibleChange = vi.fn()
    render(
      <BlockCard title="Hero" visible onVisibleChange={onVisibleChange}>
        content
      </BlockCard>,
    )
    fireEvent.click(screen.getByRole("switch", { name: /show hero block/i }))
    expect(onVisibleChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("switch", { name: /show hero block/i }).getAttribute("aria-checked")).toBe(
      "true",
    )
  })

  it("renders duplicate and delete actions only when handlers are provided", () => {
    const onDuplicate = vi.fn()
    const onDelete = vi.fn()
    const { rerender } = render(<BlockCard title="Hero">content</BlockCard>)
    expect(screen.queryByRole("button", { name: /duplicate hero block/i })).toBeNull()
    expect(screen.queryByRole("button", { name: /delete hero block/i })).toBeNull()

    rerender(
      <BlockCard title="Hero" onDuplicate={onDuplicate} onDelete={onDelete}>
        content
      </BlockCard>,
    )
    fireEvent.click(screen.getByRole("button", { name: /duplicate hero block/i }))
    fireEvent.click(screen.getByRole("button", { name: /delete hero block/i }))
    expect(onDuplicate).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it("disables the switch and actions when disabled", () => {
    render(
      <BlockCard title="Hero" disabled onDuplicate={() => undefined} onDelete={() => undefined}>
        content
      </BlockCard>,
    )
    expect(
      screen.getByRole("switch", { name: /show hero block/i }).getAttribute("data-disabled"),
    ).not.toBeNull()
    expect(
      screen.getByRole("button", { name: /duplicate hero block/i }).hasAttribute("disabled"),
    ).toBe(true)
  })

  it("pairs the visibility word with a colored status dot that flips with state", () => {
    const { container } = render(<BlockCard title="Hero">content</BlockCard>)
    expect(screen.getByText("Visible")).toBeTruthy()
    expect(container.querySelector(".bg-rx-emerald")).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: /show hero block/i }))
    expect(screen.getByText("Hidden")).toBeTruthy()
    expect(container.querySelector(".bg-rx-amber")).toBeTruthy()
  })

  it("grows duplicate and delete actions to 44px on coarse pointers", () => {
    render(
      <BlockCard title="Hero" onDuplicate={() => undefined} onDelete={() => undefined}>
        content
      </BlockCard>,
    )
    expect(screen.getByRole("button", { name: /duplicate hero block/i }).className).toContain(
      "pointer-coarse:min-h-11",
    )
    expect(screen.getByRole("button", { name: /delete hero block/i }).className).toContain(
      "pointer-coarse:min-w-11",
    )
  })
})
