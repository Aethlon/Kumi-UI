import { act, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CompactTable } from "./compact-table"
import type { CompactTableColumn, CompactTableRow } from "./compact-table.types"
import Example from "./examples/compact-table"

const originalMatchMedia = window.matchMedia

function stubMotionPreference(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    ...originalMatchMedia(query),
    matches: query.includes("prefers-reduced-motion")
      ? matches
      : originalMatchMedia(query).matches,
  })) as typeof window.matchMedia
}

afterEach(() => {
  window.matchMedia = originalMatchMedia
  vi.useRealTimers()
})

const COLUMNS: CompactTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: CompactTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", samples: 942 },
]

describe("CompactTable", () => {
  it("renders the dense preset with a row count", () => {
    const { container } = render(<CompactTable columns={COLUMNS} rows={ROWS} />)
    const root = container.querySelector('[data-slot="compact-table"]')
    expect(root?.getAttribute("data-density")).toBe("compact")
    expect(root?.className).toContain("[&_td]:py-1.5")
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(screen.getByText("02 rows")).toBeTruthy()
  })

  it("marks status cells with a coloured dot beside the printed word", () => {
    render(
      <CompactTable
        columns={[{ key: "status", label: "Status", kind: "status" }]}
        rows={[{ id: "r1", status: "Live" }]}
      />,
    )
    const badge = screen.getByText("Live").closest("[data-slot='badge']") ?? screen.getByText("Live")
    expect(badge.textContent).toContain("Live")
    expect(badge.querySelector("[aria-hidden]")?.className).toContain("bg-rx-emerald")
  })

  it("fades rows in with a capped stagger", () => {
    const { container } = render(<CompactTable columns={COLUMNS} rows={ROWS} />)
    const rows = container.querySelectorAll('tbody [data-slot="table-row"]')
    expect(rows.length).toBeGreaterThan(0)
    expect(rows[0].className).toContain("s02-overlay-in")
    expect((rows[0] as HTMLElement).style.animationDelay).toBe("0ms")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")
  })

  it("living example alternates the row set until handed over", () => {
    stubMotionPreference(false)
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(screen.getByText("05 rows")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute("data-autoplay", "on")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("03 rows")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("05 rows")).toBeTruthy()
    expect(stage).toBeTruthy()
  })

  it("hides the count when showCount is false and shows the empty message", () => {
    render(<CompactTable columns={COLUMNS} rows={[]} showCount={false} />)
    expect(screen.queryByText("00 rows")).toBeNull()
    expect(screen.getByText("No rows to show.")).toBeTruthy()
  })
})
