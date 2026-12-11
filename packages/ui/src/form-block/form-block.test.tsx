import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FormBlock } from "./form-block"
import Example from "./examples/form-block"

function submitForm(container: HTMLElement) {
  const form = container.querySelector('[data-slot="form-block-form"]')
  fireEvent.submit(form as Element)
}

describe("FormBlock", () => {
  it("renders heading, badge, description, labelled email field, submit, hint and meta", () => {
    const { container } = render(
      <FormBlock
        title="Get the weekly briefing"
        description="One short email a week on agent tooling."
        hint="We never share your address."
        meta="NO SPAM · UNSUBSCRIBE ANYTIME"
      />,
    )

    expect(
      screen.getByRole("heading", { name: "Get the weekly briefing" }),
    ).toBeTruthy()
    expect(screen.getByText("Newsletter")).toBeTruthy()
    expect(screen.getByText("One short email a week on agent tooling.")).toBeTruthy()
    expect(screen.getByText("We never share your address.")).toBeTruthy()
    expect(screen.getByText("NO SPAM · UNSUBSCRIBE ANYTIME")).toBeTruthy()

    const email = screen.getByLabelText("Email address")
    expect(email.getAttribute("type")).toBe("email")
    expect(email.getAttribute("aria-invalid")).toBeNull()
    expect(screen.queryByLabelText("Name")).toBeNull()

    const submit = screen.getByRole("button", { name: /subscribe/i })
    expect(submit.getAttribute("type")).toBe("submit")
    expect(submit.className).toContain("w-full")
    expect(submit.className).toContain("sm:w-auto")

    const section = container.querySelector('[data-slot="form-block"]')
    const headingId = section?.getAttribute("aria-labelledby")
    expect(headingId).toBeTruthy()
    expect(document.getElementById(headingId ?? "")?.textContent).toBe(
      "Get the weekly briefing",
    )
  })

  it("defaults to the card surface with a hairline border", () => {
    const { container } = render(<FormBlock title="Card" />)
    const section = container.querySelector('[data-slot="form-block"]')
    expect(section?.getAttribute("data-surface")).toBe("card")
    expect(section?.className).toContain("border-border/35")
    expect(section?.className).toContain("bg-card")
    expect(section?.className).toContain("rounded-2xl")
  })

  it("flags an empty submit with aria-invalid and error text", () => {
    const onSubmitSuccess = vi.fn()
    const { container } = render(
      <FormBlock title="Join" onSubmitSuccess={onSubmitSuccess} />,
    )
    const email = screen.getByLabelText("Email address")

    submitForm(container)

    expect(email.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByText("Enter your email address.")).toBeTruthy()
    expect(screen.getByRole("alert").textContent).toBe("Enter your email address.")
    expect(email.getAttribute("aria-describedby")).toBe(
      document.querySelector('[data-slot="form-block-error"]')?.id,
    )
    expect(onSubmitSuccess).not.toHaveBeenCalled()
    expect(screen.queryByRole("button", { name: /subscribe/i })).toBeTruthy()
  })

  it("flags a malformed email and clears the error once the field is edited", () => {
    const { container } = render(<FormBlock title="Join" />)
    const email = screen.getByLabelText("Email address")

    fireEvent.change(email, { target: { value: "not-an-email" } })
    submitForm(container)

    expect(email.getAttribute("aria-invalid")).toBe("true")
    expect(
      screen.getByText("Enter a valid email address, like you@example.com."),
    ).toBeTruthy()

    fireEvent.change(email, { target: { value: "jane@example.com" } })
    expect(email.getAttribute("aria-invalid")).toBeNull()
    expect(screen.queryByText("Enter a valid email address, like you@example.com.")).toBeNull()
  })

  it("shows the success state with check, badge and readout on a valid submit", () => {
    const onSubmitSuccess = vi.fn()
    const { container } = render(
      <FormBlock title="Join" onSubmitSuccess={onSubmitSuccess} />,
    )

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "  jane@example.com  " },
    })
    submitForm(container)

    expect(onSubmitSuccess).toHaveBeenCalledWith({ email: "jane@example.com" })
    expect(container.querySelector('[data-slot="form-block-success"]')).toBeTruthy()
    expect(screen.getByText(/You're on the list/)).toBeTruthy()
    expect(screen.getByText("Subscribed")).toBeTruthy()
    expect(screen.getByText("SUBSCRIBED · jane@example.com")).toBeTruthy()
    expect(screen.queryByLabelText("Email address")).toBeNull()
  })

  it("resets back to an empty form from the success state", () => {
    const { container } = render(<FormBlock title="Join" />)

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "jane@example.com" },
    })
    submitForm(container)
    expect(screen.queryByLabelText("Email address")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /use a different email/i }))

    const email = screen.getByLabelText("Email address") as HTMLInputElement
    expect(email.value).toBe("")
    expect(email.getAttribute("aria-invalid")).toBeNull()
    expect(container.querySelector('[data-slot="form-block-success"]')).toBeNull()
  })

  it("renders the optional name field and passes the trimmed name on success", () => {
    const onSubmitSuccess = vi.fn()
    const { container } = render(
      <FormBlock title="Join" showNameField onSubmitSuccess={onSubmitSuccess} />,
    )

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "  Jane Doe  " },
    })
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "jane@example.com" },
    })
    submitForm(container)

    expect(onSubmitSuccess).toHaveBeenCalledWith({
      email: "jane@example.com",
      name: "Jane Doe",
    })
  })

  it("uses a custom validator message when one is provided", () => {
    const { container } = render(
      <FormBlock
        title="Join"
        validateEmail={(value) =>
          value.endsWith("@example.com") ? null : "Use a work email address."
        }
      />,
    )

    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "jane@personal.dev" },
    })
    submitForm(container)

    expect(screen.getByText("Use a work email address.")).toBeTruthy()
    expect(screen.getByLabelText("Email address").getAttribute("aria-invalid")).toBe(
      "true",
    )
  })

  it("disables the inputs and submit button when disabled", () => {
    render(<FormBlock title="Join" disabled showNameField />)

    expect(screen.getByLabelText("Email address")).toHaveProperty("disabled", true)
    expect(screen.getByLabelText("Name")).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /subscribe/i })).toHaveProperty(
      "disabled",
      true,
    )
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

describe("Form Block living example", () => {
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

describe("FormBlock interaction upgrade", () => {
  it("gives the submit button a 44px touch height", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /Subscribe/ }).className).toContain("min-h-11")
  })
})
