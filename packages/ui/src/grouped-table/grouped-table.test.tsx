import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GroupedTable } from "./grouped-table"
import Example from "./examples/grouped-table"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
]
const GROUPS = [
  {
    id: "hall-a",
    label: "Hall A",
    meta: "2 devices",
    rows: [
      { id: "r1", values: { name: "Reflow oven M2", status: "Online" } },
      { id: "r2", values: { name: "Press station 9", status: "Standby" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    rows: [{ id: "r3", values: { name: "Lathe spindle S2", status: "Online" } }],
  },
]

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

describe("GroupedTable", () => {
  it("renders group headers with counts and rows", () => {
    render(<GroupedTable columns={COLUMNS} groups={GROUPS} />)
    expect(screen.getByText("Hall A")).toBeTruthy()
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText("2 devices")).toBeTruthy()
    expect(screen.getAllByRole("row").length).toBeGreaterThan(3)
  })

  it("collapses a group through the exit state and reports the change", () => {
    const spy = motionEnabled()
    try {
    const onCollapsedChange = vi.fn()
    const { container } = render(
      <GroupedTable columns={COLUMNS} groups={GROUPS} onCollapsedChange={onCollapsedChange} />,
    )
    const toggle = screen.getByRole("button", { name: "Collapse Hall A" })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(onCollapsedChange).toHaveBeenCalledWith(["hall-a"])

    /* Rows stay mounted for the exit tween: closed, hidden, 0fr. */
    const hidden = [
      ...container.querySelectorAll('[data-slot="grouped-table-row-detail"]'),
    ].filter((detail) => detail.getAttribute("aria-hidden") === "true")
    expect(hidden.length).toBeGreaterThan(0)
    for (const detail of hidden) {
      expect(detail.className).toContain("grid-rows-[0fr]")
    }

    fireEvent.click(screen.getByRole("button", { name: "Expand Hall A" }))
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    } finally {
      spy.mockRestore()
    }
  })

  it("unmounts group rows after the exit tween finishes", () => {
    const spy = motionEnabled()
    vi.useFakeTimers()
    try {
      render(<GroupedTable columns={COLUMNS} groups={GROUPS} />)
      fireEvent.click(screen.getByRole("button", { name: "Collapse Hall A" }))
      act(() => {
        vi.advanceTimersByTime(250)
      })
      expect(screen.queryByText("Reflow oven M2")).toBeNull()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })

  it("renders the empty state in a data-slot wrapper", () => {
    const { container } = render(<GroupedTable columns={COLUMNS} groups={[]} />)
    expect(screen.getByText("No groups.")).toBeTruthy()
    expect(container.querySelector('[data-slot="grouped-table"]')).toBeTruthy()
  })

  it("example autoplay hands over permanently on interaction", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
    expect(screen.getByRole("button", { name: "Collapse Hall B" }).getAttribute("aria-expanded")).toBe("true")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Collapse Hall B" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
