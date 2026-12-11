import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TextField } from "./text-field"
import Example from "./examples/text-field"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("text-field", () => {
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

describe("TextField interactions", () => {
  it("pops the clear button in on a 44px target and clears the value", () => {
    render(<TextField label="Slug" defaultValue="abc" />)
    const clear = screen.getByRole("button", { name: "Clear field" })
    expect(clear.className).toContain("s02-pop-in")
    expect(clear.className).toContain("min-h-11")
    fireEvent.click(clear)
    expect((screen.getByLabelText("Slug") as HTMLInputElement).value).toBe("")
  })

  it("toggles password visibility with aria-pressed", () => {
    render(<TextField label="Secret" password defaultValue="hunter2" />)
    const input = screen.getByLabelText("Secret") as HTMLInputElement
    expect(input.type).toBe("password")
    const toggle = screen.getByRole("button", { name: "Show value" })
    expect(toggle.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(toggle)
    expect(input.type).toBe("text")
    expect(screen.getByRole("button", { name: "Hide value" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Hide value" }).getAttribute("data-revealed")).toBe("true")
  })

  it("announces a copy with a printed status, then settles", () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const { container } = render(<TextField label="Slug" defaultValue="abc" copyable />)
    fireEvent.click(screen.getByRole("button", { name: "Copy value" }))
    expect(writeText).toHaveBeenCalledWith("abc")
    expect(screen.getByRole("button", { name: "Copy value" }).getAttribute("data-copied")).toBe("true")
    expect(screen.getByRole("status").textContent).toContain("Copied to clipboard")
    act(() => {
      vi.advanceTimersByTime(1600)
    })
    expect(container.querySelector('[data-slot="text-field"]')?.getAttribute("data-copied")).toBeNull()
  })

  it("stages the error message and wires aria-describedby to it", () => {
    const { container } = render(<TextField label="Slug" defaultValue="taken" error="Slug is taken." hint="Pick another." />)
    const root = container.querySelector('[data-slot="text-field"]')
    expect(root?.getAttribute("data-state")).toBe("error")
    const message = container.querySelector('[data-slot="text-field-message"]')
    expect(message?.getAttribute("data-state")).toBe("error")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("1fr")
    expect(screen.getByRole("alert").textContent).toContain("Slug is taken.")
    const input = screen.getByLabelText("Slug")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    const describedBy = input.getAttribute("aria-describedby")
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy ?? "")?.textContent).toContain("Slug is taken.")
  })

  it("marks the count near the limit", () => {
    const { container } = render(<TextField label="Slug" defaultValue="123456789" maxLength={10} />)
    const count = container.querySelector('[data-slot="text-field-count"]')
    expect(count?.getAttribute("data-count")).toBe("9")
    expect(count?.getAttribute("data-near-limit")).toBe("true")
    expect(count?.className).toContain("text-rx-amber")
  })
})
