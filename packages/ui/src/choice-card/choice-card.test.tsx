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

  it("stays unchecked while disabled even when clicked via its label", () => {
    const onCheckedChange = vi.fn()
    render(
      <ChoiceCard name="size" value="small" title="Small" disabled onCheckedChange={onCheckedChange} />,
    )
    fireEvent.click(screen.getByLabelText(/Small/))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
