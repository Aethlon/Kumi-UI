/* Generated smoke test plus interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PasswordInput } from "./password-input"
import Example from "./examples/password-input"

const Story = () => <Example />

afterEach(cleanup)

describe("password-input", () => {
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

  it("toggles visibility with a 44px pressable toggle and a popping icon", () => {
    const onVisibleChange = vi.fn()
    render(<PasswordInput aria-label="Access key" defaultValue="secret-1" onVisibleChange={onVisibleChange} />)
    const input = screen.getByLabelText("Access key") as HTMLInputElement
    expect(input.type).toBe("password")
    const toggle = screen.getByRole("button", { name: "Show password" })
    expect(toggle.className).toContain("size-11")
    expect(toggle.className).toContain("active:scale-[0.94]")
    expect(toggle.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(toggle)
    expect(input.type).toBe("text")
    expect(onVisibleChange).toHaveBeenCalledWith(true)
    const shown = screen.getByRole("button", { name: "Hide password" })
    expect(shown.getAttribute("aria-pressed")).toBe("true")
    expect(shown.getAttribute("data-visible")).toBe("true")
    expect(shown.querySelector(".s02-pop-in")).toBeTruthy()
  })

  it("honours a controlled visible prop", () => {
    const { rerender } = render(<PasswordInput aria-label="Access key" visible={false} />)
    const input = screen.getByLabelText("Access key") as HTMLInputElement
    expect(input.type).toBe("password")
    rerender(<PasswordInput aria-label="Access key" visible />)
    expect(input.type).toBe("text")
  })
})
