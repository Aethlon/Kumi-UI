import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChoiceCard } from "./choice-card"

afterEach(cleanup)

function Group({ onCheckedChange }: { onCheckedChange?: (checked: boolean, value: string) => void }) {
  const [selected, setSelected] = React.useState("small")
  return (
    <>
      <ChoiceCard
        name="size"
        value="small"
        title="Small"
        description="Up to 5 seats"
        checked={selected === "small"}
        onCheckedChange={(_, value) => {
          setSelected(value)
          onCheckedChange?.(true, value)
        }}
      />
      <ChoiceCard
        name="size"
        value="large"
        title="Large"
        description="21 seats and up"
        checked={selected === "large"}
        onCheckedChange={(_, value) => {
          setSelected(value)
          onCheckedChange?.(true, value)
        }}
      />
    </>
  )
}

describe("ChoiceCard", () => {
  it("renders a native radio per card with its label text", () => {
    render(<Group />)
    const small = screen.getByLabelText(/Small/) as HTMLInputElement
    expect(small.type).toBe("radio")
    expect(small.name).toBe("size")
    expect(small.checked).toBe(true)
  })

  it("moves selection when another card in the group is clicked", () => {
    const onCheckedChange = vi.fn()
    render(<Group onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByLabelText(/Large/))
    expect(onCheckedChange).toHaveBeenCalledWith(true, "large")
    expect((screen.getByLabelText(/Large/) as HTMLInputElement).checked).toBe(true)
    expect((screen.getByLabelText(/Small/) as HTMLInputElement).checked).toBe(false)
  })

  it("presses at 0.98 with a 44px label and tweens the dot scale on select", () => {
    render(<Group />)
    const smallInput = screen.getByLabelText(/Small/) as HTMLInputElement
    const smallLabel = smallInput.nextElementSibling as HTMLElement
    expect(smallLabel.className).toContain("min-h-11")
    expect(smallLabel.className).toContain("active:scale-[0.98]")
    expect(smallLabel.className).toContain("duration-[120ms]")
    const smallCard = smallInput.closest('[data-slot="choice-card"]') as HTMLElement
    expect(smallCard.getAttribute("data-selected")).toBe("true")
    const smallDot = smallLabel.querySelector(".bg-brand") as HTMLElement
    expect(smallDot.className).toContain("scale-100")
    expect(smallDot.className).toContain("transition-[opacity,transform]")

    const largeInput = screen.getByLabelText(/Large/) as HTMLInputElement
    const largeDot = (largeInput.nextElementSibling as HTMLElement).querySelector(
      ".bg-brand",
    ) as HTMLElement
    expect(largeDot.className).toContain("scale-50")
    expect(largeDot.className).toContain("opacity-0")

    fireEvent.click(screen.getByLabelText(/Large/))
    expect((largeInput.closest('[data-slot="choice-card"]') as HTMLElement).getAttribute("data-selected")).toBe("true")
  })

  it("stays unchecked while disabled even when clicked via its label", () => {
    const onCheckedChange = vi.fn()
    render(
      <ChoiceCard name="size" value="small" title="Small" disabled onCheckedChange={onCheckedChange} />,
    )
    fireEvent.click(screen.getByLabelText(/Small/))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
