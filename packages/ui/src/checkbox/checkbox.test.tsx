/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Checkbox } from "./checkbox"
import Example from "./examples/checkbox"

const Story = () => <Example />

describe("Checkbox micro-interactions", () => {
  it("has a 44px hit area, hover tint and a 0.98 press at 150ms snappy", () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Enable telemetry" onCheckedChange={onCheckedChange} />)
    const box = screen.getByRole("checkbox", { name: "Enable telemetry" })
    expect(box.className).toContain("after:-inset-3.5")
    expect(box.className).toContain("hover:border-foreground/60")
    expect(box.className).toContain("active:scale-[0.98]")
    expect(box.className).toContain("150ms")
    expect(box.className).not.toContain("animate-bounce")
    expect(box.getAttribute("aria-checked")).toBe("false")

    fireEvent.click(box)
    expect(box.getAttribute("aria-checked")).toBe("true")
    expect(box.hasAttribute("data-checked")).toBe(true)
    expect(onCheckedChange.mock.calls[0][0]).toBe(true)
  })

  it("pops the check indicator when checked", () => {
    const { container } = render(<Checkbox aria-label="Enable telemetry" defaultChecked />)
    const box = screen.getByRole("checkbox", { name: "Enable telemetry" })
    expect(box.getAttribute("aria-checked")).toBe("true")
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })
})

describe("checkbox", () => {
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
