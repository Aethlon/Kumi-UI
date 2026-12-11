/* Generated smoke test plus interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OtpInput } from "./otp-input"
import Example from "./examples/otp-input"

const Story = () => <Example />

afterEach(cleanup)

describe("otp-input", () => {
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

  it("completes a pasted code with a verified printed word and 44px boxes", () => {
    const onComplete = vi.fn()
    const onChange = vi.fn()
    const { container } = render(<OtpInput length={6} onChange={onChange} onComplete={onComplete} />)
    const boxes = [...container.querySelectorAll<HTMLInputElement>('input[type="text"]')]
    expect(boxes).toHaveLength(6)
    expect(boxes[0]?.className).toContain("size-11")
    fireEvent.paste(boxes[0] as HTMLInputElement, { clipboardData: { getData: () => "482913" } })
    expect(onChange).toHaveBeenCalledWith("482913")
    expect(onComplete).toHaveBeenCalledWith("482913")
    expect(screen.getByText("Code verified")).toBeTruthy()
    expect(screen.getByText("Code verified").className).toContain("s02-pop-in")
    const root = container.querySelector('[data-slot="otp-input"]') as HTMLElement
    expect(root.getAttribute("data-complete")).toBe("true")
    expect(boxes[0]?.getAttribute("data-filled")).toBe("true")
  })

  it("shows controlled values and the destructive error word", () => {
    const { container } = render(<OtpInput length={4} value="48" error />)
    const boxes = [...container.querySelectorAll<HTMLInputElement>('input[type="text"]')]
    expect((boxes[0] as HTMLInputElement).value).toBe("4")
    expect(boxes[0]?.className).toContain("ring-destructive/40")
    expect(screen.getByText(/Code mismatch/)).toBeTruthy()
    expect(boxes[0]?.getAttribute("aria-invalid")).toBe("true")
  })
})
