import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentTimeSplit } from "./agent-time-split"
import Example from "./examples/agent-time-split"

describe("agent-time-split", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("focuses a bucket like hover does, so nothing is hover-only", () => {
    render(<Example />)
    const bucket = screen.getByRole("button", { name: /Working/ })
    expect(bucket.getAttribute("aria-pressed")).toBe("false")

    fireEvent.focus(bucket)
    expect(bucket.getAttribute("aria-pressed")).toBe("true")
    expect(bucket.getAttribute("data-active")).toBe("true")

    fireEvent.blur(bucket)
    expect(bucket.getAttribute("aria-pressed")).toBe("false")
    expect(bucket.getAttribute("data-active")).toBeNull()
  })

  it("toggles the focused bucket on click", () => {
    render(<Example />)
    const bucket = screen.getByRole("button", { name: /Tool calls/ })
    fireEvent.click(bucket)
    expect(bucket.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(bucket)
    expect(bucket.getAttribute("aria-pressed")).toBe("false")
  })

  it("assigns one semantic hue per category to ticks, bucket dots, and the total dot", () => {
    const { container } = render(<Example />)
    const expected = [
      { name: /Working/, tone: "sky", dotClass: "bg-rx-sky" },
      { name: /Tool calls/, tone: "violet", dotClass: "bg-rx-violet" },
      { name: /Waiting on you/, tone: "amber", dotClass: "bg-rx-amber" },
      { name: /Idle/, tone: "muted", dotClass: "bg-muted-foreground" },
    ]

    for (const { name, tone, dotClass } of expected) {
      const bucket = screen.getByRole("button", { name })
      expect(bucket.getAttribute("data-tone")).toBe(tone)
      const dot = bucket.querySelector('[data-slot="agent-time-split-bucket-dot"]')
      expect(dot?.className).toContain(dotClass)

      const ticks = container.querySelectorAll(
        `[data-slot="agent-time-split-tick"][data-tone="${tone}"]`,
      )
      expect(ticks.length).toBeGreaterThan(0)
      expect(ticks[0]?.className).toContain(dotClass)
    }

    // Total readout: dot follows the largest bucket, text stays un-tinted.
    const total = container.querySelector('[data-slot="agent-time-split-total"]')
    expect(total?.getAttribute("data-tone")).toBe("sky")
    expect(total?.textContent).toContain("1m 48s")
    const totalDot = total?.querySelector('[data-slot="agent-time-split-total-dot"]')
    expect(totalDot?.className).toContain("bg-rx-sky")
    expect(total?.className).not.toContain("text-rx-")
  })

  it("prints a legend row pairing every dot with label, time, and share", () => {
    const { container } = render(<Example />)
    const legend = container.querySelector('[data-slot="agent-time-split-legend"]')
    expect(legend).toBeTruthy()

    const items = legend?.querySelectorAll('[data-slot="agent-time-split-legend-item"]') ?? []
    expect(items.length).toBe(4)

    const byTone = (tone: string) =>
      legend?.querySelector(`[data-slot="agent-time-split-legend-item"][data-tone="${tone}"]`)
    expect(byTone("sky")?.textContent).toContain("Working")
    expect(byTone("sky")?.textContent).toContain("48s")
    expect(byTone("sky")?.textContent).toContain("44%")
    expect(byTone("violet")?.textContent).toContain("Tool calls")
    expect(byTone("violet")?.textContent).toContain("32s")
    expect(byTone("violet")?.textContent).toContain("30%")
    expect(byTone("amber")?.textContent).toContain("Waiting on you")
    expect(byTone("amber")?.textContent).toContain("18%")
    expect(byTone("muted")?.textContent).toContain("Idle")
    expect(byTone("muted")?.textContent).toContain("8%")

    for (const item of items) {
      const dot = item.querySelector('[data-slot="agent-time-split-legend-dot"]')
      expect(dot).toBeTruthy()
      expect(item.textContent).toMatch(/\d+%/)
      expect(dot?.className).not.toContain("text-rx-")
    }
  })

  it("reserves --brand for the focused ticks while dots keep the category hue", () => {
    const { container } = render(<Example />)
    const bucket = screen.getByRole("button", { name: /Tool calls/ })

    fireEvent.focus(bucket)

    const focusedTicks = container.querySelectorAll(
      '[data-slot="agent-time-split-tick"][data-tone="violet"]',
    )
    expect(focusedTicks.length).toBeGreaterThan(0)
    expect(focusedTicks[0]?.className).toContain("bg-brand")

    const dot = bucket.querySelector('[data-slot="agent-time-split-bucket-dot"]')
    expect(dot?.className).toContain("bg-rx-violet")

    const total = container.querySelector('[data-slot="agent-time-split-total"]')
    expect(total?.getAttribute("data-tone")).toBe("violet")
    expect(total?.querySelector('[data-slot="agent-time-split-total-dot"]')?.className).toContain(
      "bg-rx-violet",
    )
  })

  it("honors an explicit bucket tone and infers canonical hues from id/label", () => {
    render(
      <AgentTimeSplit
        buckets={[
          { id: "review", label: "Review queue", seconds: 20, tone: "emerald" },
          { id: "blocked-on-human", label: "Blocked", seconds: 10 },
          { id: "resting", label: "Resting", seconds: 5 },
        ]}
      />,
    )

    const explicit = screen.getByRole("button", { name: /Review queue/ })
    expect(explicit.getAttribute("data-tone")).toBe("emerald")
    expect(
      explicit.querySelector('[data-slot="agent-time-split-bucket-dot"]')?.className,
    ).toContain("bg-rx-emerald")

    expect(screen.getByRole("button", { name: /Blocked/ }).getAttribute("data-tone")).toBe(
      "amber",
    )
    expect(screen.getByRole("button", { name: /Resting/ }).getAttribute("data-tone")).toBe(
      "muted",
    )
  })

  it("animates the tick strip once on mount and keeps eased press feedback", () => {
    const { container } = render(<Example />)
    const ticks = container.querySelectorAll('[role="img"] > span')
    expect(ticks.length).toBeGreaterThan(0)
    expect(ticks[0]?.className).toContain("animate-[s02-fade-in_220ms_var(--ease-snappy)]")
    const bucket = screen.getByRole("button", { name: /Idle/ })
    expect(bucket.className).toContain("active:scale-[0.99]")
    expect(bucket.className).toContain("min-h-11")
  })
})
