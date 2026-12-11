/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Combobox } from "./combobox"
import Example from "./examples/combobox"

const Story = () => <Example />

afterEach(cleanup)

describe("combobox", () => {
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

describe("Combobox micro-interactions", () => {
  it("gives clear/open-list buttons press scale and 44px mobile targets", () => {
    render(
      <Combobox items={["ZONE-A", "ZONE-B"]} value="ZONE-A" placeholder="Search zones..." />,
    )
    const clear = screen.getByRole("button", { name: "Clear" })
    const open = screen.getByRole("button", { name: "Open list" })
    for (const button of [clear, open]) {
      expect(button.className).toContain("active:scale-[0.98]")
      expect(button.className).toContain("size-11")
      expect(button.className).toContain("duration-[120ms]")
      expect(button.className).toContain("focus-visible:ring-3")
      fireEvent.pointerDown(button, { button: 0 })
      fireEvent.pointerUp(button)
    }
  })

  it("highlights items with a glide class and 250ms check on selection", () => {
    const onValueChange = vi.fn()
    render(
      <Combobox
        items={["ZONE-A", "ZONE-B"]}
        value="ZONE-A"
        onValueChange={onValueChange}
        placeholder="Search zones..."
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open list" }))
    // The floating popup stages in/out on the primitive's open state.
    const popup = document.querySelector('[class*="data-open:s02-menu-in"]')
    expect(popup).toBeTruthy()
    expect(popup?.className).toContain("data-closed:s02-menu-out")
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    const item = screen.getByRole("option", { name: /ZONE-A/ })
    expect(item.className).toContain("data-highlighted:translate-x-0.5")
    expect(item.className).toContain("min-h-11")
    expect(item.className).toContain("active:scale-[0.98]")
    const check = Array.from(item.querySelectorAll("span")).find(
      (s) => (s as HTMLElement).style.animationDuration === "250ms",
    )
    expect(check).toBeTruthy()

    fireEvent.click(screen.getByRole("option", { name: /ZONE-B/ }))
    expect(onValueChange).toHaveBeenCalled()
  })

  it("keeps the input group at 44px on touch widths", () => {
    const { container } = render(<Combobox items={["ZONE-A"]} />)
    const group = container.querySelector("[data-loading], .min-h-11") as HTMLElement | null
    expect(group).toBeTruthy()
    expect(container.innerHTML).toContain("min-h-11")
  })
})
