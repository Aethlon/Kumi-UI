import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FieldBuilder } from "./field-builder"
import Example from "./examples/field-builder"

function previewControl() {
  return screen.getByLabelText(/Full name/) as HTMLInputElement
}

describe("FieldBuilder", () => {
  it("renders the configurator with a text preview", () => {
    const { container } = render(
      <FieldBuilder
        defaultValue={{
          label: "Full name",
          type: "text",
          placeholder: "Ada Lovelace",
          required: false,
          disabled: false,
          options: ["Option 1"],
        }}
      />,
    )
    expect(container.querySelector('[data-slot="field-builder"]')).toBeTruthy()
    expect((screen.getByLabelText("Label") as HTMLInputElement).value).toBe("Full name")
    expect((screen.getByLabelText("Placeholder") as HTMLInputElement).value).toBe("Ada Lovelace")
    expect(previewControl().type).toBe("text")
    expect(previewControl().placeholder).toBe("Ada Lovelace")
    expect(screen.getByRole("button", { name: "text" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "email" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText("Preview")).toBeTruthy()
  })

  it("changes the preview control when the type chip changes", () => {
    render(<FieldBuilder defaultValue={{ label: "Full name", type: "text" }} />)
    expect(previewControl().type).toBe("text")

    fireEvent.click(screen.getByRole("button", { name: "email" }))
    expect(screen.getByRole("button", { name: "email" }).getAttribute("aria-pressed")).toBe("true")
    expect(previewControl().type).toBe("email")

    fireEvent.click(screen.getByRole("button", { name: "number" }))
    expect(previewControl().type).toBe("number")

    fireEvent.click(screen.getByRole("button", { name: "toggle" }))
    expect(screen.getByRole("switch", { name: /Full name/ })).toBeTruthy()
  })

  it("edits label and placeholder into the preview", () => {
    render(<FieldBuilder defaultValue={{ label: "Full name", placeholder: "Ada" }} />)
    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "Company" } })
    expect((screen.getByLabelText(/Company/) as HTMLInputElement).placeholder).toBe("Ada")
    fireEvent.change(screen.getByLabelText("Placeholder"), { target: { value: "Acme Inc" } })
    expect((screen.getByLabelText(/Company/) as HTMLInputElement).placeholder).toBe("Acme Inc")
  })

  it("shows the required mark in the preview when required is toggled", () => {
    const { container } = render(<FieldBuilder defaultValue={{ label: "Full name", required: false }} />)
    expect(container.querySelector('[data-slot="field-builder-required-mark"]')).toBeNull()

    fireEvent.click(screen.getByRole("switch", { name: "Required" }))
    expect(container.querySelector('[data-slot="field-builder-required-mark"]')).toBeTruthy()
    expect(previewControl().getAttribute("aria-required")).toBe("true")
  })

  it("disables only the preview when the field disabled switch is on", () => {
    render(<FieldBuilder defaultValue={{ label: "Full name", disabled: false }} />)
    expect(previewControl().disabled).toBe(false)

    fireEvent.click(screen.getByRole("switch", { name: "Disabled" }))
    expect(previewControl().disabled).toBe(true)
    expect((screen.getByLabelText("Label") as HTMLInputElement).disabled).toBe(false)
  })

  it("adds, edits and removes select options in the editor and preview", () => {
    render(
      <FieldBuilder defaultValue={{ label: "Colour", type: "select", placeholder: "Pick a colour", options: ["Red", "Blue"] }} />,
    )
    const preview = () => screen.getByLabelText(/Colour/) as unknown as HTMLSelectElement
    expect(Array.from(preview().options).map((option) => option.text)).toEqual(["Pick a colour", "Red", "Blue"])
    expect((screen.getByLabelText("Option 1") as HTMLInputElement).value).toBe("Red")

    fireEvent.click(screen.getByRole("button", { name: "Add option" }))
    expect((screen.getByLabelText("Option 3") as HTMLInputElement).value).toBe("Option 3")
    expect(Array.from(preview().options).map((option) => option.text)).toContain("Option 3")

    fireEvent.change(screen.getByLabelText("Option 1"), { target: { value: "Green" } })
    expect(Array.from(preview().options).map((option) => option.text)).toContain("Green")

    fireEvent.click(screen.getByRole("button", { name: "Remove option 1" }))
    expect(screen.queryByLabelText("Option 3")).toBeNull()
    expect(Array.from(preview().options).map((option) => option.text)).not.toContain("Green")
    expect(screen.getByText(/2 OPTIONS/)).toBeTruthy()
  })

  it("only shows the options editor for the select type", () => {
    render(<FieldBuilder defaultValue={{ label: "Full name", type: "text" }} />)
    expect(screen.queryByRole("button", { name: "Add option" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "select" }))
    expect(screen.getByRole("button", { name: "Add option" })).toBeTruthy()
  })

  it("reports the full next config through onChange", () => {
    const onChange = vi.fn()
    render(<FieldBuilder defaultValue={{ label: "Full name", type: "text" }} onChange={onChange} />)
    fireEvent.click(screen.getByRole("button", { name: "email" }))
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ label: "Full name", type: "email" }))
  })

  it("example is interactive: chips switch the preview control", () => {
    render(<Example />)
    const preview = () => screen.getByLabelText(/Email address/) as HTMLInputElement
    expect(preview().type).toBe("email")
    expect(screen.getByText(/REQUIRED/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "select" }))
    expect(screen.getByRole("button", { name: "Add option" })).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "toggle" }))
    // Required adds "(required)" to the preview label, hence the regex name.
    expect(screen.getByRole("switch", { name: /Email address/ })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Add option" })).toBeNull()
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("Field Builder living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})

describe("FieldBuilder interaction upgrade", () => {
  it("gives type chips and option-remove buttons 44px touch targets", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "email" }).className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "select" }))
    expect(screen.getByRole("button", { name: "Remove option 1" }).className).toContain("min-w-11")
  })
})
