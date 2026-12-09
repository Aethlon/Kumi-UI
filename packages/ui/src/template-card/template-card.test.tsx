import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TemplateCard } from "./template-card"
import Example from "./examples/template-card"

describe("TemplateCard", () => {
  it("renders title, category badge and brand-highlighted placeholder tokens", () => {
    const { container } = render(
      <TemplateCard
        title="Incident explainer"
        category="Support"
        template="Write a {tone} explainer about {topic}."
        useCount={12}
      />,
    )

    expect(screen.getByText("Incident explainer")).toBeTruthy()
    expect(screen.getByText("Support")).toBeTruthy()

    const token = container.querySelector('[data-slot="template-card-token"][data-token="topic"]')
    expect(token?.textContent).toBe("{topic}")
    expect(token?.className).toContain("text-brand")

    const preview = container.querySelector('[data-slot="template-card-preview"]')
    expect(preview?.textContent).toContain("Write a")
    expect(preview?.textContent).toContain("explainer about")

    expect(
      container.querySelector('[data-slot="template-card-use-count"]')?.textContent,
    ).toContain("12 USES")
  })

  it("substitutes filled values into the preview tokens", () => {
    const { container } = render(
      <TemplateCard
        title="Incident explainer"
        template="Write about {topic}."
        values={{ topic: "signup webhooks" }}
      />,
    )

    const token = container.querySelector('[data-slot="template-card-token"][data-token="topic"]')
    expect(token?.textContent).toBe("signup webhooks")
    expect(token?.getAttribute("data-filled")).toBe("true")
  })

  it("Use increments the count, flips to the applied state, and fires onUse once", () => {
    const onUse = vi.fn()
    const { container } = render(
      <TemplateCard
        title="Incident explainer"
        template="Write about {topic}."
        useCount={12}
        onUse={onUse}
      />,
    )

    const button = screen.getByRole("button", { name: "Use template: Incident explainer" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(button)

    const applied = screen.getByRole("button", { name: "Applied: Incident explainer" })
    expect(applied.textContent).toContain("Applied")
    expect(applied.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-slot="template-card"]')?.getAttribute("data-applied")).toBe(
      "true",
    )
    expect(
      container.querySelector('[data-slot="template-card-use-count"]')?.textContent,
    ).toContain("13 USES")
    expect(onUse).toHaveBeenCalledTimes(1)
    expect(onUse).toHaveBeenCalledWith(
      expect.objectContaining({ title: "Incident explainer", useCount: 13 }),
    )

    fireEvent.click(applied)
    expect(screen.getByRole("button", { name: "Use template: Incident explainer" })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="template-card-use-count"]')?.textContent,
    ).toContain("13 USES")
    expect(onUse).toHaveBeenCalledTimes(1)
  })

  it("disables Use for an empty template", () => {
    render(<TemplateCard title="Empty draft" template="" useCount={0} />)

    expect(screen.getByText("No template text yet.")).toBeTruthy()
    expect(
      (screen.getByRole("button", { name: "Use template: Empty draft" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true)
  })

  it("example cycles variables and increments the use count on apply", () => {
    const { container } = render(<Example />)

    expect(screen.getByText("signup webhooks")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Cycle variables/ }))
    expect(screen.getByText("invoice retries")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Use template: Incident explainer" }))
    const counts = [...container.querySelectorAll('[data-slot="template-card-use-count"]')].map(
      (node) => node.textContent,
    )
    expect(counts).toContain("1,285 USES")
  })
})
