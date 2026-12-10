import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentTrail } from "./agent-trail"
import Example from "./examples/agent-trail"

describe("agent-trail", () => {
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

  it("renders the reduced-motion static list and semantic glyph hues", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="agent-trail"]')
    expect(root?.getAttribute("data-motion")).toBe("reduced")
    expect(container.querySelector("ol")).toBeTruthy()
    expect(container.querySelector('[data-status="done"] span[class*="bg-rx-emerald"]')).toBeTruthy()
    expect(container.querySelector('[data-status="approval"] span[class*="border-rx-amber"]')).toBeTruthy()
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
  })

  it("runs a per-step connector through the glyph centers", () => {
    const { container } = render(
      <AgentTrail
        steps={[
          { label: "Index sources", status: "done" },
          { label: "Apply patch", status: "approval" },
        ]}
      />,
    )
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(1)
    const glyph = container.querySelector('[data-status="done"] span[class*="size-5"]')
    // Class math only (jsdom has no layout): glyph size-5 (20px) inside px-1 (4px) with mt-0.5/py-0.5 (2px+2px) centers at 14px/14px.
    const glyphSize = Number(glyph?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(4 + glyphSize / 2)
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(2 + 2 + glyphSize / 2)
    // +0.875rem crosses the gap-3.5 row gap, landing on the next glyph center.
    expect(rails[0]?.className).toContain("h-[calc(100%+0.875rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-3.5")
  })

  it("updates the trail and its telemetry when steps change", () => {
    const { container, rerender } = render(
      <AgentTrail steps={[{ label: "Index sources", status: "running" }]} />,
    )
    expect(screen.getByText("Running")).toBeTruthy()
    expect(container.querySelectorAll("li[data-status]").length).toBe(0)

    rerender(
      <AgentTrail
        steps={[
          { label: "Index sources", status: "done" },
          { label: "Apply patch", status: "approval" },
        ]}
      />,
    )
    expect(screen.getByText("Needs approval")).toBeTruthy()
    expect(container.querySelectorAll("li").length).toBe(2)
    expect(container.textContent).toContain("2")
  })
})
