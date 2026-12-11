/* Generated smoke test plus interaction coverage (state assertions only). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExperimentCard } from "./experiment-card"
import Example from "./examples/experiment-card"

const Story = () => <Example />

const VARIANTS = [
  { id: "ctrl", name: "Control prompt", rate: "91.4%", points: [88, 90, 89, 91, 91] },
  { id: "treat", name: "Variant B · CoT guard", rate: "96.8%", points: [92, 94, 95, 96, 97] },
]

describe("experiment-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
    expect(["on", "static"]).toContain(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay"))
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("picks a winner with an emerald indicator, pressed state and printed word", () => {
    const onPickWinner = vi.fn()
    const { container } = render(<ExperimentCard variants={VARIANTS} onPickWinner={onPickWinner} />)
    const pick = screen.getByRole("button", { name: "Pick Variant B · CoT guard" })
    expect(pick.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(pick)
    expect(onPickWinner).toHaveBeenCalledWith("treat")
    const winner = screen.getByRole("button", { name: "Winner Variant B · CoT guard" })
    expect(winner.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Winner")).toBeTruthy()
    const row = container.querySelector('[data-winner="true"]')
    expect(row).toBeTruthy()
    expect(row?.querySelector('span[class*="bg-rx-emerald"]')).toBeTruthy()
  })

  it("restages the rate readout when the metric switches", () => {
    render(<ExperimentCard variants={VARIANTS} />)
    expect(screen.getByText("96.8%")).toBeTruthy()
    const toggle = screen.getByRole("button", { name: "Switch metric" })
    expect(toggle.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("298ms")).toBeTruthy()
  })

  it("example hands over permanently on interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Pick Control prompt" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
