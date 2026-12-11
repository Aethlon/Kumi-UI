import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExpandableRows } from "./expandable-rows"
import type { ExpandableRowsColumn, ExpandableRowsRow } from "./expandable-rows.types"
import Example from "./examples/expandable-rows"

const COLUMNS: ExpandableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExpandableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%", detail: "Three zones nominal" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Paused", uptime: "100.0%", detail: "Belt tension nominal" },
]

function renderExpanded(row: ExpandableRowsRow) {
  return <p>{String(row.detail)}</p>
}

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("ExpandableRows", () => {
  it("renders rows collapsed by default", () => {
    render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} />)
    expect(screen.queryByText("Three zones nominal")).toBeNull()
    expect(screen.getByRole("button", { name: "Expand Reflow oven M2" }).getAttribute("aria-expanded")).toBe("false")
  })

  it("marks status cells with a reactive dot beside the printed word", () => {
    const { container } = render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} />)
    expect(screen.getByText("Live")).toBeTruthy()
    expect(container.querySelectorAll('span[class*="bg-rx-emerald"]').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('span[class*="bg-rx-amber"]').length).toBeGreaterThan(0)
  })

  it("expands a sub-row via the chevron with a staged grid reveal and reports the change", () => {
    const spy = motionEnabled()
    try {
    const onExpandedChange = vi.fn()
    const { container } = render(
      <ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} onExpandedChange={onExpandedChange} />,
    )
    const toggle = screen.getByRole("button", { name: "Expand Reflow oven M2" })
    fireEvent.click(toggle)
    expect(screen.getByText("Three zones nominal")).toBeTruthy()
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(onExpandedChange).toHaveBeenCalledWith(["r1"], expect.objectContaining({ id: "r1" }), true)

    const detail = container.querySelector('[data-slot="expandable-rows-detail"]')
    expect(detail?.getAttribute("data-open")).toBe("true")
    expect(detail?.className).toContain("grid-rows-[1fr]")
    expect(detail?.className).toContain("transition-[grid-template-rows,opacity]")

    fireEvent.click(screen.getByRole("button", { name: "Collapse Reflow oven M2" }))
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    const closing = container.querySelector('[data-slot="expandable-rows-detail"]')
    expect(closing?.getAttribute("data-open")).toBeNull()
    expect(closing?.getAttribute("aria-hidden")).toBe("true")
    expect(closing?.className).toContain("grid-rows-[0fr]")
    } finally {
      spy.mockRestore()
    }
  })

  it("unmounts the sub-row after the exit tween finishes", () => {
    const spy = motionEnabled()
    vi.useFakeTimers()
    try {
      render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} />)
      fireEvent.click(screen.getByRole("button", { name: "Expand Reflow oven M2" }))
      expect(screen.getByText("Three zones nominal")).toBeTruthy()
      fireEvent.click(screen.getByRole("button", { name: "Collapse Reflow oven M2" }))
      act(() => {
        vi.advanceTimersByTime(250)
      })
      expect(screen.queryByText("Three zones nominal")).toBeNull()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })

  it("honours defaultExpandedIds", () => {
    render(<ExpandableRows columns={COLUMNS} rows={ROWS} renderExpanded={renderExpanded} defaultExpandedIds={["r2"]} />)
    expect(screen.getByText("Belt tension nominal")).toBeTruthy()
  })

  it("example autoplay hands over permanently on interaction", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
    expect(screen.getByText(/last inspected this morning/)).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Expand Conveyor belt 4" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
