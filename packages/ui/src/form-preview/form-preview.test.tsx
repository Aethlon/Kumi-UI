import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FormPreview } from "./form-preview"
import type { FormPreviewField } from "./form-preview.types"
import Example from "./examples/form-preview"

const FIELDS: FormPreviewField[] = [
  {
    id: "name",
    label: "Full name",
    type: "text",
    required: true,
    placeholder: "Ada Lovelace",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "ada@example.com",
  },
  {
    id: "plan",
    label: "Plan",
    type: "select",
    options: [
      { value: "starter", label: "Starter" },
      { value: "team", label: "Team" },
    ],
  },
  { id: "notes", label: "Notes", type: "textarea" },
  { id: "updates", label: "Email updates", type: "toggle" },
]

function submitForm(container: HTMLElement) {
  const form = container.querySelector("form")
  if (!form) throw new Error("form not rendered")
  fireEvent.submit(form)
}

describe("FormPreview", () => {
  it("renders labeled controls for every field type", () => {
    const { container } = render(<FormPreview fields={FIELDS} />)

    expect(container.querySelector('[data-slot="form-preview"]')).toBeTruthy()
    expect(screen.getByLabelText(/Full name/)).toBeTruthy()
    expect(screen.getByPlaceholderText("ada@example.com")).toBeTruthy()
    expect(screen.getByRole("combobox", { name: /Plan/ })).toBeTruthy()
    expect(screen.getByLabelText(/Notes/)).toBeTruthy()
    expect(screen.getByRole("switch", { name: /Email updates/ })).toBeTruthy()
    expect(screen.getByText(/05 FIELDS/)).toBeTruthy()
  })

  it("flags required fields with aria-invalid and described error text", () => {
    const { container } = render(<FormPreview fields={FIELDS} />)
    submitForm(container)

    const email = screen.getByPlaceholderText("ada@example.com")
    expect(email.getAttribute("aria-invalid")).toBe("true")

    const error = screen.getByText("Email is required.")
    expect(error.getAttribute("role")).toBe("alert")
    expect(email.getAttribute("aria-describedby")).toBe(error.id)
    expect(screen.getByText("Full name is required.")).toBeTruthy()
    expect(screen.queryByText("Submitted")).toBeNull()
  })

  it("shows a success panel with the submitted values after a valid submit", () => {
    const onSubmit = vi.fn()
    const { container } = render(
      <FormPreview fields={FIELDS} onSubmit={onSubmit} />,
    )

    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: "Ada Lovelace" },
    })
    fireEvent.change(screen.getByPlaceholderText("ada@example.com"), {
      target: { value: "ada@example.com" },
    })
    fireEvent.click(screen.getByRole("switch", { name: /Email updates/ }))
    submitForm(container)

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Ada Lovelace",
        email: "ada@example.com",
        updates: true,
      }),
    )
    expect(screen.getByText("Submitted")).toBeTruthy()
    expect(screen.getByText("ada@example.com")).toBeTruthy()
    expect(
      screen
        .getByText("ada@example.com")
        .className.includes("font-dotmatrix"),
    ).toBe(true)

    const nameInput = screen.getByLabelText(/Full name/)
    expect(nameInput.getAttribute("aria-invalid")).not.toBe("true")
  })

  it("resets values and errors via the reset action", () => {
    const onReset = vi.fn()
    const { container } = render(
      <FormPreview fields={FIELDS} onReset={onReset} />,
    )

    fireEvent.change(screen.getByLabelText(/Full name/), {
      target: { value: "Ada" },
    })
    submitForm(container)
    expect(screen.getByText("Email is required.")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Reset/ }))
    expect(onReset).toHaveBeenCalledTimes(1)
    expect(
      (screen.getByLabelText(/Full name/) as HTMLInputElement).value,
    ).toBe("")
    expect(screen.queryByText("Email is required.")).toBeNull()
  })

  it("resolves the selected option label in the submitted summary", () => {
    const { container } = render(
      <FormPreview
        fields={FIELDS}
        initialValues={{ name: "Ada", email: "ada@example.com", plan: "team" }}
      />,
    )

    submitForm(container)
    expect(screen.getByText("Submitted")).toBeTruthy()
    expect(screen.getByText("Team")).toBeTruthy()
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

describe("Form Preview living example", () => {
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

describe("FormPreview interaction upgrade", () => {
  it("gives submit a 44px touch height and stages the field list", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: /Submit form/ }).className).toContain("min-h-11")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })
})
