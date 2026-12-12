import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DotSparkline } from "./dot-sparkline"
import type { DotSparklineProps } from "./dot-sparkline.types"
import { dotSparklineCellVariants, dotSparklineVariants } from "./dot-sparkline.variants"

const DATA: DotSparklineProps["data"] = [0, 5, 10]

describe("DotSparkline", () => {
  it("renders one column per data point and stacks dots proportionally", () => {
    const { container } = render(<DotSparkline data={DATA} rows={4} />)
    const columns = container.querySelectorAll("[data-column]")
    expect(columns.length).toBe(3)
    // 0 -> 0 filled, 5/10 of 4 rows -> 2 filled, 10/10 -> 4 filled.
    expect(columns[0].querySelectorAll("[data-filled]").length).toBe(0)
    expect(columns[1].querySelectorAll("[data-filled]").length).toBe(2)
    expect(columns[2].querySelectorAll("[data-filled]").length).toBe(4)
    // Every column keeps its full faint track so the matrix stays readable.
    expect(columns[0].querySelectorAll("span").length).toBe(4)
  })

  it("marks the last column and fills it with the neon brand tone", () => {
    const { container } = render(<DotSparkline data={DATA} rows={4} tone="emerald" />)
    const columns = container.querySelectorAll("[data-column]")
    expect(columns[0].hasAttribute("data-last")).toBe(false)
    expect(columns[2].getAttribute("data-last")).toBe("true")
    const lastFilled = columns[2].querySelector("[data-filled]")
    expect(lastFilled?.className).toContain("bg-brand")
    expect(lastFilled?.className).toContain("shadow-[0_0_5px_var(--brand)]")
    expect(lastFilled?.className).toContain("s02-breathe")
    // Ordinary filled cells take the requested tone at 80, not the last tone.
    const ordinaryFilled = columns[1].querySelector("[data-filled]")
    expect(ordinaryFilled?.className).toContain("bg-rx-emerald/80")
  })

  it("summarises label and stats in the accessible name", () => {
    render(<DotSparkline data={DATA} label="Requests" />)
    const chart = screen.getByRole("img", { name: /Requests.*min 0.*avg 5.*max 10/ })
    expect(chart).toBeTruthy()
    expect(screen.getByText("Requests")).toBeTruthy()
  })

  it("shows dotmatrix min, avg and max captions under the axis", () => {
    render(<DotSparkline data={DATA} />)
    expect(screen.getByText("min 0")).toBeTruthy()
    expect(screen.getByText("avg 5")).toBeTruthy()
    expect(screen.getByText("max 10")).toBeTruthy()
  })

  it("hides the stats captions when showStats is false but keeps the summary", () => {
    render(<DotSparkline data={DATA} label="Requests" showStats={false} />)
    expect(screen.queryByText("min 0")).toBeNull()
    expect(screen.getByRole("img", { name: /min 0.*avg 5.*max 10/ })).toBeTruthy()
  })

  it("formats stats with a custom formatValue", () => {
    render(<DotSparkline data={[2, 4]} formatValue={(value) => `$${value}`} />)
    expect(screen.getByText("min $2")).toBeTruthy()
    expect(screen.getByText("avg $3")).toBeTruthy()
    expect(screen.getByText("max $4")).toBeTruthy()
    expect(screen.getByRole("img", { name: /min \$2/ })).toBeTruthy()
  })

  it("renders nothing when data is empty", () => {
    const { container } = render(<DotSparkline data={[]} />)
    expect(container.querySelector('[data-slot="dot-sparkline"]')).toBeNull()
    expect(container.textContent).toBe("")
  })

  it("renders a single value at full height without NaN", () => {
    const { container } = render(<DotSparkline data={[5]} rows={4} />)
    const column = container.querySelector("[data-column]")
    expect(column?.querySelectorAll("[data-filled]").length).toBe(4)
    expect(container.textContent).not.toContain("NaN")
    expect(screen.getByRole("img", { name: /min 5.*avg 5.*max 5/ })).toBeTruthy()
  })

  it("guards against non-finite values and a rows count below one", () => {
    const { container } = render(<DotSparkline data={[Number.NaN, 10]} rows={0} />)
    expect(container.textContent).not.toContain("NaN")
    const columns = container.querySelectorAll("[data-column]")
    expect(columns.length).toBe(2)
    // rows is clamped to one dot row per column.
    expect(columns[1].querySelectorAll("span").length).toBe(1)
    expect(columns[1].querySelectorAll("[data-filled]").length).toBe(1)
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<DotSparkline data={DATA} />)
    expect(container.querySelector('[data-slot="dot-sparkline"]')).toBeTruthy()
  })

  it("maps variants to their token classes", () => {
    expect(dotSparklineVariants({ variant: "default" })).toContain("bg-card")
    expect(dotSparklineVariants({ variant: "quiet" })).toContain("border-transparent")
    expect(dotSparklineCellVariants({ tone: "sky" })).toContain("bg-rx-sky/80")
    expect(dotSparklineCellVariants({ tone: "track" })).toContain("bg-foreground/10")
    expect(dotSparklineCellVariants({ tone: "last" })).toContain("shadow-[0_0_5px_var(--brand)]")
  })
})
