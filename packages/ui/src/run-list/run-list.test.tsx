import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunList } from "./run-list"
import { runListVariants } from "./run-list.variants"
import Example from "./examples/run-list"

const RUNS = [
  { id: "r1", title: "Theme toggles wiring", status: "running" as const, startedAt: "08:42", duration: "03:12", tokens: 18420 },
  { id: "r2", title: "Preview deploy", status: "failed" as const, startedAt: "08:19", duration: "00:58", tokens: 4305 },
]

describe("RunList", () => {
  it("renders run rows with status and token meta", () => {
    const { container } = render(<RunList runs={RUNS} />)
    expect(container.querySelector('[data-slot="run-list"]')).toBeTruthy()
    expect(screen.getByText("Theme toggles wiring")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText(/18,420 tok/)).toBeTruthy()
    expect(screen.getByText("2 runs")).toBeTruthy()
  })

  it("selects a run through a real button and reports it", () => {
    const onSelect = vi.fn()
    render(<RunList runs={RUNS} defaultSelectedId="r1" onSelect={onSelect} />)
    const button = screen.getByRole("button", { name: "Preview deploy" })
    expect(button.getAttribute("aria-current")).toBeNull()
    fireEvent.click(button)
    expect(onSelect).toHaveBeenCalledWith(RUNS[1])
    expect(button.getAttribute("aria-current")).toBe("true")
  })

  it("shows an empty state with no runs", () => {
    render(<RunList runs={[]} />)
    expect(screen.getByText("No runs yet.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(runListVariants({ variant: "quiet" })).toContain("border-transparent")
  })

  it("re-keys the list on filter changes so rows stagger in again", () => {
    const { container } = render(<RunList runs={RUNS} filterable />)
    const section = container.querySelector('[data-slot="run-list"]') as HTMLElement
    expect(section.getAttribute("data-filter")).toBe("all")

    fireEvent.click(screen.getByRole("button", { name: "Running" }))

    expect(section.getAttribute("data-filter")).toBe("running")
    expect(screen.getByText("Theme toggles wiring")).toBeTruthy()
    expect(screen.queryByText("Preview deploy")).toBeNull()
    const list = container.querySelector("ul") as HTMLElement
    expect(list.className).toContain("s02-list-in")
    expect(list.className).toContain("overscroll-contain")
  })

  it("animates selection and keeps filter chips touch sized", () => {
    render(<RunList runs={RUNS} defaultSelectedId="r1" filterable />)
    const selected = screen.getByRole("button", { name: "Theme toggles wiring" })
    const other = screen.getByRole("button", { name: "Preview deploy" })

    expect(selected.getAttribute("data-selected")).toBe("true")
    expect(selected.className).toContain("shadow-[var(--shadow-surface)]")
    expect(selected.querySelector("svg")?.getAttribute("class")).toContain("translate-x-0")
    expect(other.querySelector("svg")?.getAttribute("class")).toContain("-translate-x-0.5")
    expect(screen.getByRole("button", { name: "All" }).className).toContain("max-sm:min-h-11")
  })
})

describe("RunListExample", () => {
  it("filters to failed runs, then marks a run done", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Failed" }))
    expect(screen.getByText("Preview deploy")).toBeTruthy()
    expect(screen.queryByText("Call graph scan")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "All" }))
    fireEvent.click(screen.getByRole("button", { name: "Mark selected done" }))
    expect(screen.getByText(/Selected · Theme toggles wiring/)).toBeTruthy()
  })
})
