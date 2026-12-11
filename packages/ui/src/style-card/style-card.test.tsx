import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StyleCard } from "./style-card"

const PROMPT =
  "cinematic lighting, teal-and-orange grade, shallow depth of field, fine film grain"

describe("StyleCard", () => {
  it("renders name, descriptor, badge, swatches and the truncated prompt", () => {
    const { container } = render(
      <StyleCard
        name="Cinematic"
        descriptor="Moody shadows and a teal grade."
        badge="Popular"
        swatches={["sky", { token: "amber", label: "Gold" }]}
        prompt={PROMPT}
        meta="16:9"
      />,
    )

    expect(screen.getByText("Cinematic")).toBeTruthy()
    expect(screen.getByText("Moody shadows and a teal grade.")).toBeTruthy()
    expect(screen.getByText("Popular")).toBeTruthy()
    expect(screen.getByText("16:9")).toBeTruthy()

    const swatches = container.querySelectorAll('[data-slot="style-card-swatch"]')
    expect(swatches).toHaveLength(2)
    expect(swatches[0]?.getAttribute("data-swatch")).toBe("sky")
    expect(swatches[1]?.getAttribute("data-swatch")).toBe("amber")
    expect(screen.getByRole("img", { name: /Cinematic palette: Sky, Gold/ })).toBeTruthy()

    const prompt = container.querySelector('[data-slot="style-card-prompt"]')
    expect(prompt?.textContent).toBe(PROMPT)
    expect(prompt?.className).toContain("font-dotmatrix")
    expect(prompt?.className).toContain("truncate")
  })

  it("toggles selection uncontrolled and flips the apply label", async () => {
    const onSelectedChange = vi.fn()
    const { container } = render(
      <StyleCard name="Editorial" prompt={PROMPT} onSelectedChange={onSelectedChange} />,
    )

    const apply = screen.getByRole("button", { name: "Apply" })
    expect(apply.getAttribute("aria-pressed")).toBe("false")
    expect(container.querySelector('[data-slot="style-card"]')?.getAttribute("data-selected")).toBeNull()

    fireEvent.click(apply)

    expect(onSelectedChange).toHaveBeenCalledWith(true)
    const applied = await screen.findByRole("button", { name: "Applied" })
    expect(applied.getAttribute("aria-pressed")).toBe("true")
    const root = container.querySelector('[data-slot="style-card"]')
    expect(root?.getAttribute("data-selected")).toBe("true")
    expect(root?.className).toContain("ring-brand")
  })

  it("exposes idle and selected data-state as it toggles", () => {
    const { container } = render(<StyleCard name="Editorial" prompt={PROMPT} />)
    const root = () => container.querySelector('[data-slot="style-card"]')
    expect(root()?.getAttribute("data-state")).toBe("idle")
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(root()?.getAttribute("data-state")).toBe("selected")
  })

  it("respects controlled selected state", () => {
    render(<StyleCard name="Vivid Pop" prompt={PROMPT} selected />)
    const applied = screen.getByRole("button", { name: "Applied" })
    expect(applied.getAttribute("aria-pressed")).toBe("true")
  })

  it("copies the full prompt and flips the copy label to Copied", async () => {
    const writeText = vi.fn(async () => undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    const onCopyPrompt = vi.fn()

    render(<StyleCard name="Cinematic" prompt={PROMPT} onCopyPrompt={onCopyPrompt} />)

    fireEvent.click(screen.getByRole("button", { name: /Copy prompt for Cinematic/ }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(PROMPT))
    expect(onCopyPrompt).toHaveBeenCalledWith(PROMPT)
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("disables apply and copy when disabled", () => {
    render(<StyleCard name="Locked" prompt={PROMPT} disabled />)
    expect(screen.getByRole("button", { name: "Apply" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /Copy prompt for Locked/ })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("uses the quiet variant and sm size without selection ring", () => {
    const { container } = render(
      <StyleCard name="Quiet" prompt={PROMPT} variant="quiet" size="sm" />,
    )
    const root = container.querySelector('[data-slot="style-card"]')
    expect(root?.className).toContain("bg-muted/35")
    expect(root?.className).not.toContain("ring-brand")
  })
})
