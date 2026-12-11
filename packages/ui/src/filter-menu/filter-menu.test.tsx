/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FilterMenu } from "./filter-menu"
import Example from "./examples/filter-menu"

const Story = () => <Example />

afterEach(cleanup)

const GROUPS = [
  {
    id: "status",
    label: "Status",
    options: [
      { value: "failed", label: "Failed", count: 12 },
      { value: "running", label: "Running", count: 4 },
    ],
  },
]

describe("filter-menu", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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
})

describe("FilterMenu micro-interactions", () => {
  it("living example hands over permanently on interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(screen.getByRole("button", { name: "Filter filters" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("collapses group options inert so hidden checkboxes leave the tab order", () => {
    const { container } = render(<FilterMenu groups={GROUPS} defaultValue={[]} />)
    fireEvent.click(screen.getByRole("button", { name: "Filter filters" }))
    const header = screen.getByRole("button", { name: /Status/ })
    fireEvent.click(header)
    const options = container.ownerDocument.querySelector('[data-slot="filter-menu-group-options"]')
    expect(options?.hasAttribute("inert")).toBe(true)
  })

  it("pops the animated active count when the selection changes", () => {
    const onChange = vi.fn()
    const { container, rerender } = render(
      <FilterMenu groups={GROUPS} value={["failed"]} onChange={onChange} />,
    )
    const count = () => container.querySelector('[data-slot="filter-menu-count"]')
    expect(count()?.textContent).toBe("1")
    expect(count()?.className).toContain("s02-pop-in")
    expect((count() as HTMLElement).style.animationDuration).toBe("250ms")

    rerender(<FilterMenu groups={GROUPS} value={["failed", "running"]} onChange={onChange} />)
    expect(count()?.textContent).toBe("2")
    expect(count()?.getAttribute("data-count")).toBe("2")
  })

  it("removes an applied filter chip through its visible x button", () => {
    const onChange = vi.fn()
    render(<FilterMenu groups={GROUPS} value={["failed"]} onChange={onChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove filter Failed" }))
    expect(onChange).toHaveBeenCalledWith([])
  })

  it("collapses a group with an animated grid wrapper and aria-expanded", () => {
    const { container } = render(<FilterMenu groups={GROUPS} defaultValue={[]} />)
    fireEvent.click(screen.getByRole("button", { name: "Filter filters" }))
    const header = screen.getByRole("button", { name: /Status/ })
    expect(header.getAttribute("aria-expanded")).toBe("true")
    expect(header.className).toContain("active:scale-[0.98]")
    expect(header.className).toContain("min-h-11")

    fireEvent.click(header)
    expect(header.getAttribute("aria-expanded")).toBe("false")
    const options = container.ownerDocument.querySelector('[data-slot="filter-menu-group-options"]')
    expect(options?.getAttribute("data-expanded")).toBeNull()
    expect(options?.className).toContain("grid-rows-[0fr]")
    expect(options?.className).toContain("transition-[grid-template-rows,opacity]")

    fireEvent.click(header)
    expect(header.getAttribute("aria-expanded")).toBe("true")
    expect(options?.getAttribute("data-expanded")).toBe("true")
  })
})
