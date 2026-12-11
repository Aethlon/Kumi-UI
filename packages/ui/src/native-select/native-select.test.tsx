/* Generated smoke test plus interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { NativeSelect, NativeSelectOption } from "./native-select"
import Example from "./examples/native-select"

const Story = () => <Example />

afterEach(cleanup)

describe("native-select", () => {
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

  it("fires onChange, holds a 44px target, and tweens the chevron on focus", () => {
    const onChange = vi.fn()
    const { container } = render(
      <label>
        Relay channel
        <NativeSelect aria-label="Relay channel" defaultValue="0420" onChange={onChange}>
          <NativeSelectOption value="0420">RELAY-0420</NativeSelectOption>
          <NativeSelectOption value="013f">RELAY-013F</NativeSelectOption>
        </NativeSelect>
      </label>,
    )
    const select = screen.getByRole("combobox", { name: "Relay channel" }) as HTMLSelectElement
    expect(select.className).toContain("min-h-11")
    expect(select.className).toContain("active:scale-[0.99]")
    expect(select.className).toContain("ease-[var(--ease-snappy)]")
    const chevron = container.querySelector('[data-slot="native-select-icon"]')
    expect(chevron?.getAttribute("class")).toContain("group-focus-within/native-select:rotate-180")
    fireEvent.change(select, { target: { value: "013f" } })
    expect(onChange).toHaveBeenCalled()
    expect(select.value).toBe("013f")
  })

  it("announces the living example's selected channel", () => {
    render(<Story />)
    expect(screen.getByText(/CHANNEL \/ 0420/)).toBeTruthy()
  })
})
